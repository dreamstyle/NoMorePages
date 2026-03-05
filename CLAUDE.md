# CLAUDE.md - NoMorePages

## Project Overview

NoMorePages is a Google Chrome extension that combines split/paginated web pages into a single continuous article. It detects pagination elements on a page, extracts the URLs for each page, and merges them.

**License:** MIT (Copyright 2014 dreamstyle)

## Repository Structure

```
NoMorePages/
├── manifest.json          # Chrome extension manifest (v3)
├── background.js          # Service worker — handles script injection
├── popup.js               # Popup script — triggers content script via message
├── no_more_pages.js       # Content script — pagination detection & URL extraction
├── index.html             # Extension popup HTML
├── icon.png               # Action icon (19x19)
├── config.rb              # Compass/Sass build configuration
├── sass/
│   └── main.scss          # Stylesheet source (currently empty)
├── LICENSE
├── README.md
└── .gitignore
```

## Tech Stack

- **Runtime:** Vanilla JavaScript (no external dependencies)
- **Browser API:** Chrome Extensions API (Manifest V3, `activeTab` + `scripting` permissions)
- **CSS Build:** Compass/Sass (Ruby) — `main.scss` compiles to `main.css` (gitignored)
- **No npm/Node.js** — no package.json, no node_modules

## How the Extension Works

1. User clicks the extension icon — popup (`index.html`) opens
2. `popup.js` sends a `merge_pages` message to the service worker
3. `background.js` (service worker) receives the message and injects `no_more_pages.js` into the active tab via `chrome.scripting.executeScript`
4. `no_more_pages.js` runs in the page context:
   - Finds all `<a>` tags nested inside `<ul><li>` structures
   - Searches for a link with text `"2"` to identify a pagination element
   - Extracts query-string URLs from sibling links
   - Builds absolute URLs and stores them in `pagination.list`

## Key Code Conventions

- **Code principles** (stated in source header): "Make it works. Make it amazing. Make it perfect."
- Vanilla JS only — no external libraries (jQuery was removed during MV3 migration)
- IIFE pattern in content script to avoid polluting global scope
- Module-like pattern: `pagination` object with `search()` and `save()` methods
- 2-space indentation in JS files
- No linter, formatter, or type-checking configured

## Build & Development

### Prerequisites
- Google Chrome (88+)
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

- **Pagination detection** relies on finding a link with exact text `"2"`, which is a fragile heuristic
- `main.scss` is empty — no custom styles are compiled yet
- No actual page-merging logic yet — the extension detects pagination URLs but doesn't fetch/combine content

## Git Workflow

- **Main branch:** `master`
- Commit messages are short, lowercase descriptions
- No branch protection, PR requirements, or CI checks configured
