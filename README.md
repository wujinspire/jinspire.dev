# Jinspire

Writing about curiosity, insights, and reflection.

## About Jin Wu
Jin builds open models at Reflection AI, writes essays, and makes videos in English and Chinese.

## Site Quickstart
- Run `bundle exec jekyll serve` to preview locally.
- Edit originals in `_raw/`; `_posts/` is generated serving output — do not edit it directly. Run `python scripts/translate.py` to generate the serving versions. Layouts live in `_layouts/`, assets in `assets/`, and configuration in `_config.yml`.

## Terminology
- The English homepage at `/` and Chinese homepage at `/cn/` share the `home` layout.
- Post page: `http://127.0.0.1:4000/YYYY/MM/DD/slug.html` (layout `post`).

## UI Conventions
- The Home header contains LinkedIn, X and YouTube links.
- On posts with headings, the Catalog button sits beside the date.
- Follow the bilingual consistency checks in [AGENTS.md](AGENTS.md) before publishing.
- `_site/` is generated and not tracked.

## Site checks
With Node 22 and Chrome installed, run these commands from the project root.

```sh
npm --prefix _tests ci --ignore-scripts
bundle exec jekyll build
npm --prefix _tests test
```

The tests use local build output and mock subscriptions. GitHub Actions runs them on pushes
and pull requests. GitHub Pages deploys separately.

## Analytics
- GoatCounter records one form view per visible language per page and successful submissions
  as `subscribe-view-zh`, `subscribe-success-zh` and their `-en` counterparts. Repeat addresses
  also receive a success response. Use the private subscriber records to measure list growth.
- When updating the slide bundle, keep the front matter and analytics include in
  `slides/index.html`. Keep the public deck IDs in `_includes/analytics.html` in sync.

## Local Dev Environment
- Ruby: 2.6.x works; modern Ruby via `rbenv` recommended.
- RubyGems: 3.2.3+ recommended to silence Bundler warning.
- Bundler: `~> 2.4` with Ruby 2.6.

Upgrade commands (system Ruby):
```
sudo gem update --system 3.2.3
sudo gem install bundler -v '~> 2.4' --no-document
bundle install
```

Optional (recommended) with rbenv:
```
brew install rbenv ruby-build
rbenv install 3.2.2 && rbenv local 3.2.2
gem update --system && gem install bundler jekyll --no-document
bundle install
```

## Agent Notes
- Prefer `rg` for code or text searches; stay concise when responding.
- Keep the home header clean—surface socials via the icons, not text blocks.
- Share any notable insights or issues you encounter while working in the repo.
