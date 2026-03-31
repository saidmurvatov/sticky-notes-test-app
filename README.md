# Sticky Notes

A single-page web application for creating, editing, moving, resizing, and deleting sticky notes on a virtual board.

## Features

- **Create notes** — click "New Note" to add a note with a selected color
- **Move notes** — drag a note by its header to reposition it
- **Resize notes** — drag the bottom-right corner handle to resize
- **Delete notes** — drag a note to the trash zone at the bottom of the screen
- **Edit text** — double-click a note body to enter/edit text
- **Bring to front** — clicking or dragging a note brings it above others

## Getting Started

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run preview
```

## Styling

All styles live in a single `src/index.css` file using plain CSS — no preprocessors or CSS-in-JS.

### CSS Custom Properties

Every color is defined as a CSS variable in `:root` so the palette can be changed in one place. Variables are grouped by role:

| Group | Examples | Purpose |
|-------|----------|---------|
| Text | `--color-text`, `--color-text-muted` | Body text and subdued labels |
| Surface | `--color-surface`, `--color-surface-translucent` | Backgrounds and panels |
| Border | `--color-border`, `--color-border-muted` | Dividers and outlines |
| Primary | `--color-primary`, `--color-primary-hover` | Interactive accent (buttons) |
| Danger | `--color-danger`, `--color-danger-vivid` | Destructive actions (trash zone) |
| Shadow | `--color-shadow`, `--color-shadow-strong` | Elevation and depth |

### BEM Naming

Class names follow the [BEM](https://getbem.com/) convention: `block__element--modifier`.

- **Block** — standalone component (`note`, `toolbar`, `trash-zone`)
- **Element** — part of a block, separated by `__` (`note__header`, `toolbar__add-btn`)
- **Modifier** — variant or state, separated by `--` (`trash-zone--active`, `toolbar__color-swatch--active`)

## Tech Stack

- React 19 (no component libraries)
- TypeScript (strict mode)
- Vite

See [ARCHITECTURE.md](./ARCHITECTURE.md) for design details.
