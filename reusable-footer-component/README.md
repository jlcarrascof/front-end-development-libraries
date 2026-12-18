# Reusable Footer Component

A reusable footer built with React and Vite for the freeCodeCamp challenge **"Build a Reusable Footer Component"**.

## Features

- Single semantic `<footer>` root with no siblings.
- Three unordered lists with at least two links each.
- Paragraph with a copyright symbol (`©`).
- Six non-empty links with `href="#"`.
- Responsive CSS layout with warm and deep green custom styling.
- Accessible focus states and reduced-motion support.
- Local test suite that mirrors the 10 freeCodeCamp assertions.

## Tech stack

- React 19
- Vite 8
- Vitest + jsdom + Testing Library
- ESLint

## Run the project

```bash
npm install
npm run dev
```

## Run the tests

```bash
npm run test:fcc
```

Watch mode (red/green while editing):

```bash
npm run test:fcc:watch
```

## Run app, FCC preview and tests in parallel

```bash
npm run dev:all
```

- Vite app: local URL printed by Vite.
- FCC harness preview: `http://localhost:4174`
- FCC tests: watch mode.

## Generate the freeCodeCamp submission files

```bash
npm run sync:fcc
```

This copies the root `index.jsx` and `styles.css` into `fcc/`.

## Submit to freeCodeCamp

1. Copy `fcc/index.html` into the FCC `index.html` editor.
2. Copy `fcc/index.jsx` into the FCC `index.jsx` editor.
3. Copy `fcc/styles.css` into the FCC `styles.css` editor.
4. Run the tests in freeCodeCamp.

## Verification

```bash
npm run check
```

Runs lint, the 10 FCC-mirrored tests and the production build.

## FCC user stories checklist

- [x] Export a `Footer` component.
- [x] Return a `footer` element containing all other elements.
- [x] At least three unordered lists, each with at least two list items.
- [x] At least one paragraph containing the copyright symbol `©`.
- [x] At least three non-empty links with `href="#"`.
