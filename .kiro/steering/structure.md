# Project Structure

```
Revou/
├── index.html        # Single HTML page — all markup and widget structure
├── css/
│   └── style.css     # All styles — design tokens, layout, components
├── js/
│   └── main.js       # All JavaScript — feature logic organised by section
└── README.md
```

## Conventions

### HTML (`index.html`)
- One file, no templating engine
- Widgets are `<section class="card ...">` elements inside `<main class="dashboard">`
- IDs are used to target elements from JS (e.g. `id="timer-display"`)
- BEM-style class names: `block__element--modifier` (e.g. `todo-item__text`, `btn--primary`)

### CSS (`css/style.css`)
- Design tokens are CSS custom properties defined on `:root` (light theme) and overridden under `[data-theme="dark"]`
- Token names: `--bg`, `--surface`, `--surface-alt`, `--border`, `--text`, `--text-muted`, `--primary`, `--primary-h`, `--secondary`, `--secondary-h`, `--danger`, `--danger-h`, `--success`, `--radius`, `--radius-sm`, `--shadow`, `--transition`
- Always use token variables for colors, radii, shadows, and transitions — never hardcode values except for `#fff` on colored button text
- File is organized into labelled sections with `/* ═══ SECTION ═══ */` banners

### JavaScript (`js/main.js`)
- One file, organized into numbered sections with `/* ═══ N. FEATURE ═══ */` banners
- Each feature is self-contained: its state variables, render function, and event listeners are grouped together
- State arrays (`todos`, `links`) are treated as immutable: use `.map()` and `.filter()` to produce new arrays rather than mutating in place
- Always call the corresponding `save*()` function then `render*()` after any state change
- No global namespace pollution beyond the section-level variables and the `$` shorthand
