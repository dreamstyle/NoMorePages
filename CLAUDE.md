# CLAUDE.md - NoMorePages

## Project Overview

NoMorePages is a Google Chrome extension that combines split/paginated web pages into a single continuous article. It detects pagination elements on a page, extracts the URLs for each page, and merges them.

**License:** MIT (Copyright 2014 dreamstyle)

## Repository Structure

```
NoMorePages/
├── manifest.json          # Chrome extension manifest (v2)
├── no_more_pages.js       # Core extension logic — pagination detection & URL extraction
├── index.html             # Extension popup HTML
├── icon.png               # Browser action icon (19x19)
├── config.rb              # Compass/Sass build configuration
├── sass/
│   └── main.scss          # Stylesheet source (currently empty)
├── LICENSE
├── README.md
└── .gitignore
```

## Tech Stack

- **Runtime:** Vanilla JavaScript with jQuery (no bundler or module system)
- **Browser API:** Chrome Extensions API (Manifest V2, `activeTab` permission)
- **CSS Build:** Compass/Sass (Ruby) — `main.scss` compiles to `main.css` (gitignored)
- **No npm/Node.js** — no package.json, no node_modules

## How the Extension Works

1. `no_more_pages.js` runs as a content script
2. It finds all `<a>` tags nested inside `<ul><li>` structures
3. It searches for a link with text `"2"` to identify a pagination element
4. Once pagination is found, it extracts query-string URLs from sibling links
5. It builds absolute URLs and stores them in `pagination.list`

## Key Code Conventions

- **Code principles** (stated in source header): "Make it works. Make it amazing. Make it perfect."
- jQuery is used for all DOM queries and traversal
- Module-like pattern: `pagination` object with `search()` and `save()` methods
- Tabs for indentation in JS files
- No linter, formatter, or type-checking configured

## Build & Development

### Prerequisites
- Google Chrome
- Ruby + Compass gem (for SCSS compilation, if editing styles)

### Loading the Extension
1. Open `chrome://extensions/` in Chrome
2. Enable "Developer mode"
3. Click "Load unpacked" and select this repository's root directory

### Compiling CSS
```sh
compass compile    # uses config.rb (css_dir = "/")
```

### No Test Suite
There are no automated tests, test runner, or CI/CD pipeline configured.

## Known Issues / Technical Debt

- **Manifest V2** is deprecated by Chrome; migration to Manifest V3 is needed for continued Chrome Web Store support
- **background.js** is referenced in `manifest.json` but does not exist in the repo
- **content_scripts** section in `manifest.json` is commented out — the script is loaded via `index.html` popup instead
- **jQuery dependency** is used in `no_more_pages.js` but not bundled or declared; it must be available in the page context
- **Pagination detection** relies on finding a link with exact text `"2"`, which is a fragile heuristic
- `main.scss` is empty — no custom styles are compiled yet

## Git Workflow

- **Main branch:** `master`
- Commit messages are short, lowercase descriptions
- No branch protection, PR requirements, or CI checks configured
