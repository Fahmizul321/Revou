# Tech Stack

## Stack

- **HTML5** — single page (`index.html`), semantic markup
- **CSS3** — custom properties (design tokens), CSS Grid, Flexbox, media queries; no preprocessor
- **Vanilla JavaScript (ES6+)** — no frameworks, no bundler, no npm

## No Build System

This project has no package manager, build tool, or compilation step. Open `index.html` directly in a browser or serve it with any static file server.

```bash
# Simple local server options
npx serve .
python -m http.server 8080
```

## Browser APIs Used

- `localStorage` — all persistence
- `setInterval` — clock and countdown timer
- `Date` — clock, date display, greeting logic
- DOM APIs — `getElementById`, `createElement`, `addEventListener`, `classList`, `dataset`

## Code Style

- `const $ = (id) => document.getElementById(id)` — shorthand used throughout `main.js`
- Prefer `const`/`let`; no `var`
- Arrow functions for callbacks
- Spread (`{ ...obj }`) for immutable state updates on arrays of objects
- IDs generated with `Date.now()`
- No external libraries or CDN dependencies
