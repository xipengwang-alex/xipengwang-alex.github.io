# Xipeng Wang — Portfolio

Personal portfolio website for **Xipeng Wang**, built with [Jekyll 4](https://jekyllrb.com/), [Bootstrap 5.3](https://getbootstrap.com/), and hosted on GitHub Pages at [xipengwang-alex.github.io](https://xipengwang-alex.github.io).

## Features

- **Responsive Light & Dark Mode**: Automatic system preference detection (`prefers-color-scheme`) with persistent user toggle (`localStorage`) and WCAG AA/AAA contrast tokens.
- **Filterable Project Showcase**: Chronologically sorted project directory (`/projects/`) with progressive-enhancement technology tag filtering and deep-linkable `?tag=` URLs.
- **Structured Resume & PDF Download**: Accessible HTML resume (`/resume.html`) driven by `_data/bio.json`, paired with direct download/view actions for `Xipeng_Wang_Resume.pdf` and print-optimized CSS.
- **Automated CI/CD & Quality Checks**: GitHub Actions validates `_data/bio.json`, builds the production Jekyll site on Ruby 3.2, verifies links/images/alt text with `html-proofer`, and deploys `main` to the `gh-pages` branch.

## Local Development

### Prerequisites

- Ruby 3.2+ and Bundler

### Setup & Serve

```bash
bundle config set --local path 'vendor/bundle'
bundle install --jobs=4
bundle exec jekyll serve --livereload
```

Visit `http://localhost:4000` in your browser.

### Build & Validate

```bash
# Validate _data/bio.json syntax
ruby -rjson -e 'JSON.parse(File.read("_data/bio.json")); puts "bio.json valid"'

# Production build
JEKYLL_ENV=production bundle exec jekyll build --trace

# Link, image, alt-text, and HTTPS validation
bundle exec htmlproofer ./_site --disable-external
```

## Updating Content

- **Bio & Resume Data**: Edit `_data/bio.json` (JSON Resume structure) and replace `Xipeng_Wang_Resume.pdf` when updating the printable resume.
- **Projects**: Add or edit Markdown files in `projects/` with `layout: project`, `type: project`, `image:`, `title:`, `date:`, quoted ISO `sort_date: "YYYY-MM-DD"`, `published: true`, `labels:`, and `summary:` front matter.
- **Theme & Interactivity**: Styles live in `css/techfolio-theme/default.css` and client-side behavior (theme toggle + project tag filtering) lives in `js/main.js`.
