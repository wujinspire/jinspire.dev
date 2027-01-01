import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright-core';
import { parse } from 'yaml';

const site = resolve(process.env.SITE_DIR || '../_site');
const config = parse(readFileSync('../_config.yml', 'utf8'));
const videos = parse(readFileSync('../_data/videos.yml', 'utf8'));
const languages = ['en', 'zh'];
const origin = 'https://jinspire.test';
let browser, page;
const submissions = [];

before(async () => {
    assert.ok(existsSync(join(site, 'index.html')), 'Run bundle exec jekyll build first');
    browser = await chromium.launch({ channel: 'chrome' });
    page = await browser.newPage({ serviceWorkers: 'block' });
    page.setDefaultTimeout(4000);
    // Only serve local build output. Mock signups and block all other network traffic.
    await page.route('**/*', route => {
        const request = route.request();
        const url = new URL(request.url());
        if (url.hostname.endsWith('.supabase.co')) {
            const headers = {
                'access-control-allow-origin': '*',
                'access-control-allow-headers': '*',
                'access-control-allow-methods': 'GET, POST, OPTIONS'
            };
            if (request.method() === 'POST' && url.pathname.endsWith('/rpc/subscribe')) {
                submissions.push(request.postDataJSON());
            }
            return route.fulfill({ headers, json: true });
        }
        if (url.origin !== origin || request.method() !== 'GET') return route.abort();
        const path = join(site, url.pathname, url.pathname.endsWith('/') ? 'index.html' : '');
        return route.fulfill({ path: existsSync(path) ? path : path + '.html' });
    });
});

after(async () => browser?.close());

async function open(path, lang) {
    const response = await page.goto(origin + path);
    assert.equal(response.status(), 200, path);
    if (lang) await page.locator('.lang-tab[data-lang=' + lang + ']').click();
}

async function writing(section) {
    return page.locator(section + ' .post-card:visible').evaluateAll(cards => cards.map(card => ({
        path: card.pathname,
        title: card.querySelector('h3').innerText,
        date: card.querySelector('time').dateTime
    })));
}

test('Home URLs override a previous language and survive reloads', async () => {
    for (const [path, lang, other] of [['/cn/', 'zh', 'en'], ['/', 'en', 'zh']]) {
        await open(path);
        assert.equal(await page.locator('html').getAttribute('lang'), lang);
        const intro = page.locator('.home-tagline:visible');
        assert.equal(await intro.getAttribute('data-lang'), lang);
        const description = await page.locator('meta[name=description]').getAttribute('content');
        assert.equal(description, (await intro.textContent()).trim());
        assert.equal(await page.locator('.site-bar h1 a:visible').getAttribute('href'), path);
        await page.locator('.lang-tab[data-lang=' + other + ']').click();
        await page.reload();
        assert.equal(new URL(page.url()).pathname, other === 'zh' ? '/cn/' : '/');
        assert.equal(await page.locator('html').getAttribute('lang'), other);
    }
});

test('Every published article has dated, reciprocal translations and working local links', async () => {
    const files = readdirSync(site, { recursive: true })
        .filter(f => /^\d{4}\/.*\.(zh|en)\.html$/.test(f));
    const listed = [];
    for (const lang of languages) {
        await open('/', lang);
        const archive = await writing('#writing');
        assert.ok(archive.length >= 4);
        assert.deepEqual(await writing('.latest-writing'), archive.slice(0, 4));
        const dates = archive.map(entry => entry.date);
        assert.deepEqual(dates, [...dates].sort().reverse());
        const other = lang === 'en' ? 'zh' : 'en';
        for (const { path, title, date } of archive) {
            listed.push(path.slice(1));
            assert.ok(path.endsWith('.' + lang + '.html'), path);
            assert.equal(date.slice(0, 10).replaceAll('-', '/'), path.slice(1, 11), path);
            await open(path);
            assert.equal(await page.locator('html').getAttribute('lang'), lang, path);
            const home = await page.locator('.site-bar .nav-link:visible').getAttribute('href');
            assert.equal(home, lang === 'zh' ? '/cn/' : '/', path);
            assert.equal(await page.locator('article > h1').innerText(), title, path);
            const pair = path.replace('.' + lang + '.html', '.' + other + '.html');
            const otherTab = page.locator('.lang-tab:not(.active)');
            assert.equal(await otherTab.getAttribute('href'), pair, path);
            const links = await page.locator('.post-content a')
                .evaluateAll(as => as.map(a => a.href));
            for (const href of links) {
                const url = new URL(href);
                if (![origin, config.url].includes(url.origin)) continue;
                if (!/^\/\d{4}\//.test(url.pathname)) continue;
                assert.ok(files.includes(url.pathname.slice(1)), path + ' → ' + href);
            }
        }
    }
    assert.deepEqual(listed.sort(), files.sort());
});

for (const lang of languages) {
    const episodes = videos.filter(v => v.lang === lang);
    const video = episodes.find(v => v.featured);
    const channel = config.youtube_channels.find(c => c.lang === lang);

    test(lang + ' homepage keeps titles above dates, video and signup separate', async () => {
        assert.equal(episodes.filter(v => v.featured).length, 1);
        await open('/', lang);
        const card = page.locator('.home-feed .artifact-feature:visible');
        assert.equal(await card.getAttribute('href'), video.url);
        const youtube = page.locator('.social-link--youtube:visible');
        assert.equal(await youtube.getAttribute('href'), video.url);
        assert.equal(await card.locator('h3').textContent(), video.title);
        assert.equal(await card.locator('.video-meta').innerText(), video.date_label);
        assert.equal(await card.locator('.video-duration').innerText(), video.duration);
        const badge = card.locator('.artifact-feature__body svg');
        assert.equal(await badge.count(), 1);
        const fill = await badge.locator('rect').evaluate(rect => getComputedStyle(rect).fill);
        assert.equal(fill, 'rgb(255, 0, 51)');
        assert.equal(await card.locator('.artifact-feature__body img').count(), 0);
        assert.equal(await page.locator('.home-toggle').getAttribute('aria-expanded'), 'false');
        for (const width of [1024, 673, 390, 320]) {
            await page.setViewportSize({ width, height: 840 });
            await page.emulateMedia({ colorScheme: width === 390 ? 'dark' : 'light' });
            const layout = await card.evaluate(card => {
                const rect = el => el.getBoundingClientRect();
                const signup = document.querySelector('#subscribe');
                const title = card.querySelector('h3');
                const icon = card.querySelector('svg');
                const date = card.querySelector('.video-meta');
                const iconCenter = (rect(icon).top + rect(icon).bottom) / 2;
                const textCenter = (rect(title).top + rect(date).bottom) / 2;
                const bg = el => getComputedStyle(el).backgroundColor;
                const posts = [...document.querySelectorAll('.post-card')].filter(a => a.offsetWidth);
                const edges = [...document.querySelectorAll('.social-link svg')].filter(s => s.clientWidth)
                    .map(svg => [...svg.children].map(rect));
                const left = i => Math.min(...edges[i].map(r => r.left));
                const right = i => Math.max(...edges[i].map(r => r.right));
                const gaps = [left(1) - right(0), left(2) - right(1)];
                return {
                    fits: document.documentElement.scrollWidth <= innerWidth,
                    aligned: Math.abs(gaps[0] - gaps[1]) < 0.5,
                    spacing: gaps.every(gap => Math.abs(gap - (innerWidth > 672 ? 14.6 : 10.3)) < 0.5),
                    icon: rect(icon).right < rect(title).left && rect(icon).height >= 22 &&
                        Math.abs(iconCenter - textCenter) < 1,
                    video: rect(title).bottom <= rect(date).top && !date.childElementCount,
                    color: bg(card) === bg(signup) && bg(card) !== 'rgba(0, 0, 0, 0)',
                    email: rect(card).bottom < rect(signup).top && !signup.closest('a'),
                    writing: posts.every(a => {
                        const h = a.querySelector('h3'), t = a.querySelector('time');
                        const heading = getComputedStyle(h), stamp = getComputedStyle(t);
                        return rect(h).bottom <= rect(t).top && heading.color !== stamp.color &&
                            stamp.color === getComputedStyle(date).color &&
                            parseFloat(heading.fontSize) > parseFloat(stamp.fontSize);
                    })
                };
            });
            for (const [check, ok] of Object.entries(layout)) assert.ok(ok, width + 'px ' + check);
        }
        const email = 'site-check@example.invalid';
        await page.locator('#subscribe-email').fill(email);
        await page.locator('#subscribe button').click();
        await page.locator('.subscribe-success span[lang=' + lang + ']').waitFor();
        assert.deepEqual(submissions.splice(0), [{ email, language: lang }]);
    });

    test(lang + ' Artifacts keeps video covers and slides in one project card', async () => {
        await open('/artifacts', lang);
        const card = page.locator('.projects-grid .project-card--videos:visible');
        assert.equal(await card.getAttribute('data-lang'), lang);
        const collection = card.locator('a[href="/videos"]');
        assert.equal(await collection.locator('h2 .youtube-icon').count(), 1);
        const label = lang === 'zh' ? '全部 ' + episodes.length + ' 期' : 'All videos';
        assert.equal((await collection.locator('p').innerText()).trim(), label + ' →');
        const deck = card.locator('a[href*="deck=gemm"]');
        assert.equal(await deck.getAttribute('href'),
            '/slides/?deck=' + (lang === 'en' ? 'gemm-en' : 'gemm'));
        const images = collection.locator('img');
        const covers = episodes.slice(0, episodes.length >= 4 ? 4 : 2);
        assert.deepEqual(await images.evaluateAll(imgs => imgs.map(i => i.getAttribute('src'))),
            covers.map(v => v.cover));
        await images.evaluateAll(imgs => Promise.all(imgs.map(i => i.decode())));

        for (const width of [1024, 390, 320]) {
            await page.setViewportSize({ width, height: 840 });
            const first = await card.boundingBox();
            const next = await page.locator('.projects-grid > a:visible').first().boundingBox();
            assert.ok(Math.abs(first.width - next.width) < 1);
            if (width === 1024) assert.equal(first.y, next.y);
            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
            await deck.click({ trial: true });
            const boxes = await images.evaluateAll(imgs => imgs.map(i => ({
                x: i.offsetLeft, y: i.offsetTop
            })));
            assert.equal(new Set(boxes.map(b => b.x)).size, covers.length === 4 ? 2 : 1);
            assert.equal(new Set(boxes.map(b => b.y)).size, Math.min(2, covers.length));
        }
    });

    test(lang + ' video archive matches Artifacts and the selected channel', async () => {
        await open('/artifacts', lang);
        await page.locator('.video-collection:visible img').first().click();
        await page.waitForURL('**/videos');
        assert.equal(await page.locator('html').getAttribute('lang'), lang);
        assert.equal(await page.title(), await page.locator('.videos-page h1:visible').innerText()
            + ' · ' + config.title);
        const channelLink = page.locator('.videos-page > .artifact-links:visible a');
        assert.equal(await channelLink.getAttribute('href'), channel.url);
        const cards = page.locator('.video-list .artifact-feature:visible');
        const links = await cards.locator('h2 a').evaluateAll(as => as.map(a => a.href));
        assert.deepEqual(links, episodes.map(v => v.url));
        assert.equal(new Set(links).size, links.length);
        const visible = await cards.evaluateAll(as => [...new Set(as.map(a => a.dataset.lang))]);
        assert.deepEqual(visible, [lang]);
        const featured = cards.filter({ hasText: video.title });
        assert.equal(await featured.locator('.artifact-links a').getAttribute('href'), video.url);
        assert.equal(await cards.locator('a[href*="&t="]').count(), 0);
    });
}

test('X diagonals remain straight across the intersection', async () => {
    await open('/', 'en');
    const rows = await page.locator('a[href*="x.com/"] svg path').evaluate(path => {
        // Sample each edge above and below the crossing in the 24-unit SVG viewBox.
        return [5, 8, 16, 19].map(y => {
            const edges = [];
            let filled = false;
            for (let i = 0; i <= 2400; i++) {
                const inside = path.isPointInFill(new DOMPoint(i / 100, y));
                if (inside !== filled) edges.push(i / 100);
                filled = inside;
            }
            return y < 12 ? edges : [...edges.slice(2), ...edges.slice(0, 2)];
        });
    });
    for (const row of rows) assert.equal(row.length, 6, 'Expected three strokes on each scanline');
    const [a, b, c, d] = rows;
    a.forEach((start, i) => {
        const slope = (d[i] - start) / 14;
        const angle = Math.atan2(1, Math.abs(slope)) * 180 / Math.PI;
        assert.ok(Math.abs(angle - (i < 4 ? 55.5 : 49.3)) < 0.15, 'edge angle ' + angle);
        assert.ok(Math.abs(b[i] - start - 3 * slope) < 0.03, 'upper edge ' + i);
        assert.ok(Math.abs(c[i] - start - 11 * slope) < 0.03, 'lower edge ' + i);
    });
});
