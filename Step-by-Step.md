# Step-by-Step — Reusable Footer Component

> Temporary planning file. It is not part of the final project and will be deleted at the end.
> Each step is designed to become one atomic commit, but commits are created only when you ask me to execute that step.

---

## 1. Goal and key decisions

**Challenge:** freeCodeCamp — "Build a Reusable Footer Component".

**New project name (English):** `reusable-footer-component`

**Where:** repo root, sibling of `reusable-mega-navbar/`

**Branch:** `feat/reusable-footer-component` (created from `main`)

**Stack:** latest React + Vite via `npm create vite@latest`.

**Important decision — Vite vs. freeCodeCamp harness**

freeCodeCamp gives us three files:

- `index.html` (uses React 18 UMD + Babel Standalone)
- `index.jsx` (empty, must export `Footer`)
- `styles.css` (empty)

Vite needs its own `index.html` for local development, so we will keep two clearly separated things:

1. **Vite development app** at the project root (`index.html`, `src/main.jsx`, `src/App.jsx`).
2. **FCC submission package** inside `fcc/` (`fcc/index.html`, `fcc/index.jsx`, `fcc/styles.css`).

The component source of truth will be the root `index.jsx`, styled by the root `styles.css`. A small sync script will copy those two files into `fcc/` before submission. This keeps the FCC files compatible and avoids maintaining two versions of the component.

**Component file rule:** the root `index.jsx` must be self-contained (no imports) so it works both in Vite and in the FCC browser harness.

---

## 2. Final structure

```text
reusable-footer-component/
├── index.html                 # Vite dev entry
├── index.jsx                  # Footer component (single source of truth, FCC-compatible)
├── styles.css                 # Footer styles (single source of truth)
├── src/
│   ├── App.jsx                # imports and renders <Footer />
│   ├── main.jsx
│   └── index.css              # base reset only
├── fcc/
│   ├── index.html             # exact absent-provided FCC harness
│   ├── index.jsx              # synced copy for submission
│   └── styles.css             # synced copy for submission
├── scripts/
│   └── sync-fcc.mjs           # copies root index.jsx + styles.css into fcc/
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

---

## 3. Requirements before starting

- Node.js 20.19+ or 22.12+ (required by current Vite).
- npm available.
- Clean working tree on the current branch.
- Internet access for `npm create vite` and `npm install`.

---

## 4. The 18 steps

### Step 1 — Create the branch

From the repo root:

```bash
git switch main
git pull origin main
git switch -c feat/reusable-footer-component
```

**Commit:** none (branch creation only).

---

### Step 2 — Scaffold the latest React + Vite app

From the repo root:

```bash
npm create vite@latest reusable-footer-component -- --template react
cd reusable-footer-component
npm install
```

If the interactive prompt appears, choose:

- Framework: **React**
- Variant: **JavaScript**

**Commit:** `chore: scaffold reusable-footer-component with latest React and Vite`

---

### Step 3 — Configure project metadata

Edit:

- `package.json` → `name`, `private`, `version`, short `description`.
- `index.html` → `<title>Reusable Footer Component</title>` and `lang="en"`.

**Commit:** `chore: configure project metadata`

---

### Step 4 — Remove Vite boilerplate

Delete:

- `src/App.css`
- `src/assets/` (all demo images and logos)
- `public/vite.svg` (optional, keep `public/` clean)

Replace:

- `src/index.css` → minimal reset only (`box-sizing`, `body`, `#root`).
- `src/App.jsx` → empty placeholder component.

**Commit:** `chore: remove Vite boilerplate and reset base styles`

---

### Step 5 — Create the Footer component skeleton

Create root `index.jsx`:

```jsx
export const Footer = () => {
  return (
    <footer className="site-footer">
      {/* three lists will be added in the next steps */}
    </footer>
  );
};
```

Keep it as a **single root `<footer>`** with no sibling elements. This satisfies the "unique footer" and "no siblings" tests.

**Commit:** `feat: add reusable Footer component skeleton`

---

### Step 6 — Add the copyright paragraph

Inside the footer, add:

```jsx
<p className="footer-copy">© 2026 Reusable Footer. All rights reserved.</p>
```

**Commit:** `feat: add copyright paragraph to Footer`

---

### Step 7 — Add the first unordered list (Studio)

Add the first `<ul>` with at least two `<li>` items and working `href="#"` links:

```jsx
<ul>
  <li><a href="#">Work</a></li>
  <li><a href="#">About</a></li>
</ul>
```

**Commit:** `feat: add Studio list to Footer`

---

### Step 8 — Add the second unordered list (Services)

Add a second `<ul>` with at least two `<li>` items and non-empty links:

```jsx
<ul>
  <li><a href="#">Design</a></li>
  <li><a href="#">Development</a></li>
</ul>
```

**Commit:** `feat: add Services list to Footer`

---

### Step 9 — Add the third unordered list (Connect)

Add a third `<ul>` with at least two `<li>` items and non-empty links:

```jsx
<ul>
  <li><a href="#">Instagram</a></li>
  <li><a href="#">GitHub</a></li>
</ul>
```

At this point the footer has 3 lists × 2 items and 6 links, all with `href="#"`.

**Commit:** `feat: add Connect list to Footer`

---

### Step 10 — Render the Footer in the Vite app

Update `src/App.jsx`:

```jsx
import { Footer } from '../index.jsx';
import '../styles.css';

function App() {
  return <Footer />;
}

export default App;
```

Check `src/main.jsx` still renders `<App />` inside `#root`.

**Commit:** `feat: render Footer component in the Vite app`

---

### Step 11 — Add design tokens and base styles

Create `styles.css` with CSS custom properties for a personal visual identity, for example:

- warm background,
- deep green text,
- accent color,
- font stacks,
- spacing scale.

**Commit:** `style: add Footer design tokens`

---

### Step 12 — Style the footer layout

Add the main layout:

- footer padding and full-width background,
- CSS Grid with three columns,
- column headings,
- spacing between lists,
- copyright separated from the link columns.

**Commit:** `style: add Footer grid layout`

---

### Step 13 — Style links, hover and focus states

Add:

- link color and decoration rules,
- `:hover` feedback,
- visible `:focus-visible` outline,
- copyright typography.

**Commit:** `style: add link hover and focus states`

---

### Step 14 — Make the footer responsive

Add a media query for small screens:

- stack the three columns,
- reduce padding and font sizes,
- keep links easy to tap.

**Commit:** `style: make Footer responsive`

---

### Step 15 — Accessibility pass

Review and improve:

- every link has understandable text,
- decorative elements are not focusable,
- color contrast is readable,
- headings inside columns are consistent,
- no nested `<footer>` elements.

**Commit:** `a11y: improve Footer semantics and readability`

---

### Step 16 — Create the freeCodeCamp submission package

1. Create `fcc/index.html` using **exactly** the HTML provided by freeCodeCamp.
2. Create `scripts/sync-fcc.mjs` that copies:

   - root `index.jsx` → `fcc/index.jsx`
   - root `styles.css` → `fcc/styles.css`

3. Add an npm script:

   ```json
   "sync:fcc": "node scripts/sync-fcc.mjs"
   ```

4. Run:

   ```bash
   npm run sync:fcc
   ```

Now `fcc/` contains the three files the FCC editor expects.

**Commit:** `chore: add freeCodeCamp submission package and sync script`

---

### Step 17 — Lint, build and fix issues

Run:

```bash
npm run lint
npm run build
```

Fix any lint errors or build warnings. Verify the production build succeeds.

**Commit:** `chore: fix lint issues and verify production build`

---

### Step 18 — Write README and final QA

Update `README.md` with:

- project description,
- how to run locally,
- how to generate the FCC submission files,
- FCC user stories checklist.

Final manual QA:

```bash
npm run dev
```

Open the local URL and check:

- single footer,
- 3 lists with 2+ items each,
- paragraph with ©,
- 3+ links with `href="#"`,
- no empty links,
- responsive layout,
- keyboard focus visible.

**Commit:** `docs: add project README and FCC checklist`

---

## 5. FCC test map

| # | FCC test | Covered in |
|---|----------|------------|
| 1 | Export a `Footer` component | Step 5 |
| 2 | Return a `footer` element | Step 5 |
| 3 | Only one `footer` element | Step 5 |
| 4 | Footer has no siblings | Step 5 |
| 5 | At least 3 unordered lists | Steps 7–9 |
| 6 | Each list has at least 2 items | Steps 7–9 |
| 7 | At least one paragraph | Step 6 |
| 8 | Copyright symbol © inside a paragraph | Step 6 |
| 9 | At least 3 links with `href="#"` | Steps 7–9 |
| 10 | Links are not empty | Steps 7–9, verified in Step 15 |

---

## 6. How to run

From `reusable-footer-component/`:

```bash
npm install
npm run dev
```

Production check:

```bash
npm run build
npm run preview
```

---

## 7. How to submit to freeCodeCamp

After `npm run sync:fcc`:

1. Open `reusable-footer-component/fcc/index.html`.
2. Copy its content into the FCC `index.html` editor.
3. Copy `reusable-footer-component/fcc/index.jsx` into the FCC `index.jsx` editor.
4. Copy `reusable-footer-component/fcc/styles.css` into the FCC `styles.css` editor.
5. Run the FCC tests.

---

## 8. Current status

- Plan created.
- No project files created yet.
- No branch created yet.
- No commits created yet.
- This file remains untracked and temporary.
