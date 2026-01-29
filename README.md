# Dashboard UI

A responsive multi-page dashboard UI built with plain **HTML**, **CSS**, and **JavaScript**.

## Figma

Design link: **(to be added)**

## Features

- Sidebar navigation across pages
- Dropdown UI
- Call logs filtering + details panel
- Appointments booking link copy + pagination UI
- Settings tabs + edit profile toggle

## Project structure

- `index.html` (entry)
- `dashboard.html`
- `call-logs.html`
- `appointments.html`
- `settings.html`

Styles:
- `styles.css` (shared styles)
- `dashboard.css`
- `call-logs.css`
- `appointments.css`
- `settings.css`

Scripts:
- `script.js` (shared behavior)

## Run locally

No build step required.

### Option 1: Open directly

Open `index.html` in your browser.

### Option 2 (recommended): Local server

Running via a local server avoids browser limitations with `file://`.

- **VS Code**: Live Server extension, then open `index.html`

Or with Python:

```bash
python -m http.server 5500
```

Then open:

- http://localhost:5500/index.html
