Agent Notes for jinspire.dev

Scope
- This file documents working conventions for the entire repo.

Layouts & UI
- Home page uses layout `home`; post pages use layout `post`.
- All pages share the slim `.site-bar` header in `default.html`: left slot, centered site title linking Home, language tabs on the right.
- Home has a short intro, a collapsed About section, Latest Activities and four recent articles,
  followed by the full archive. Show each title above its smaller, muted date at all widths.
- Keep the video card and email form separate. The card and header YouTube icon open the
  featured video in the selected language. The Videos page links to the corresponding channel.
- Center the red YouTube icon to the left of the title and date together. The date stands alone
  below the video title. Keep the full-video link free of chapter timestamps.
- Colors come from the `:root` CSS variables; dark mode swaps them under `prefers-color-scheme: dark`.
- LinkedIn, X and YouTube appear only in the Home header. Preserve the optical spacing around X.
- On posts with headings, the Catalog button sits beside the date. Keep it off the home page.

Bilingual consistency
- The English homepage lives at `/` and the Chinese homepage at `/cn/`. Keep both shareable.
  Each URL sets the language on first load and refresh. Link back to the matching homepage.
- Update English and Chinese together. Match the meaning of intros, bios, navigation, form
  messages and calls to action. Use natural phrasing in each language.
- Use `_config.yml` for channels and keep `_data/videos.yml` newest first. Pin one video per
  language with `featured: true` for Home and its header. Check cover, URL, date and duration.
- Keep videos in one Artifacts card. Use up to four recent covers from that language and
  link the collage to the full list. Give the GEMM slides a separate link inside the card.
- Keep language-specific collections accurate. Only list videos available in that language.
  Check counts against the visible list. Verify article dates, reciprocal links and list order.
- Before publishing, switch languages on desktop and mobile. Check Home, Artifacts, Videos and
  a paired post, including the browser title, return links, wrapping and subscription language.
  Test forms with mocked requests and keep subscriber data out of the public repo.

Do / Don’t
- Do not commit generated output: `_site/` is excluded. Keep PRs focused on source files.
- Keep changes minimal and consistent with existing styles; prefer small, focused patches.
- Prefer `rg` for searches and read files in small chunks.
- Avoid introducing long helper files; refactor if a file grows too large.

Local Dev
- Serve locally with `bundle exec jekyll serve`.
- RubyGems 3.2.3+ and Bundler `~> 2.4` recommended for Ruby 2.6; modern Ruby via `rbenv` encouraged.

Content Workflow
- Originals live in `_raw/` and use `YYYY-MM-DD-slug.en.md` or `.zh.md`.
- `_posts/` contains the tracked English and Chinese serving versions.
- Do not edit `_posts/` directly. Edit the original in `_raw/`, then run `python scripts/translate.py` to generate missing versions.
- If a person has written or edited `_posts/` directly, prompt them to refactor: move the original into `_raw/` and regenerate `_posts/`.
- The translator does not overwrite existing output; remove stale generated versions before rerunning it.
- Keep `pair`, `excerpt`, and `translated_by: Gemini` metadata in sync.
- Verify content changes with `bundle exec jekyll build`.

Regression checks
- Run `npm --prefix _tests ci --ignore-scripts` after checkout or dependency updates.
- Run `bundle exec jekyll build` then `npm --prefix _tests test` before publishing.
  Use Node 22 and Chrome. The tests share one tab and intercept all outgoing requests.
- Cover stable layout and language rules in `_tests/site.test.mjs`. Compare changeable content
  with site data. Review translation quality and typography visually in both languages.

Commit Hygiene
- Use imperative, concise commit messages describing the user‑visible change.

