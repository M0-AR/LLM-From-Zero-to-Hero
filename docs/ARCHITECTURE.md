# Architecture notes

This document explains how the static showcase and the ten labs are built, why they are built that way, and how to add another lab without breaking the contract.

## Goals

1. **Runs anywhere.** A static file server is the only requirement. No build step, no package manager, no API key.
2. **Computes in the open.** Each lab performs the real operation it teaches and states what it simplified.
3. **Fast on a laptop.** One iframe at a time, lazy loading, capped device pixel ratio, no blocking third-party requests.
4. **Accessible by default.** Real headings, real buttons, keyboard navigation, reduced-motion support, and a text path for every visual.
5. **Private.** No analytics, no accounts, no network calls with user text.

## Site layout

```
preview.html            Showcase: hero, tab console, curriculum, quiz sampler, honesty table, FAQ
index.html              Meta-refresh and script redirect to preview.html
assets/css/hub.css      Showcase design system
assets/js/hub.js        Tabs, lazy iframes, keyboard navigation, quiz sampler, reveal effects
assets/img/             Posters, GIFs, social preview, favicon
demo/index.html         Gallery of all labs
demo/<lab>.html         Ten self-contained labs
demo/assets/lab.css     Shared lab design system
demo/assets/lab.js      Shared helpers: DOM, math, canvas, toasts, reveal, reduced motion
demo/assets/quiz-data.js 30-question bank used by the quiz lab and the sampler
demo/vendor/            Vendored Three.js module, loaded only where needed
```

There is no bundler. Shared code is loaded with ordinary `<script>` tags; Three.js is an ES module imported only by the hero and the game.

## The lazy-iframe console

The showcase does not render ten pages at once. `hub.js` creates the iframe for a tab the first time that tab is selected, then keeps it for the session. Consequences:

- Initial load stays small; only the hero and the tab labels are needed.
- A lab cannot slow down another lab.
- Screen readers see one `tabpanel` at a time, with `hidden` on the rest.
- If iframes are blocked (some embedded viewers), the poster and "Open full screen" link remain usable.

The tab bar follows the WAI-ARIA tabs pattern: `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, roving focus, and `Left`/`Right`/`Home`/`End` handling. The URL keeps the selected lab in `?lab=`, so a shared link opens the right tab.

## Lab design

Each lab is one HTML file with inline JavaScript and a shared CSS/JS foundation. The pattern is deliberate:

- **State is explicit.** A single `state` object holds inputs and derived values.
- **Render is separate.** Event handlers update state, then call a render function.
- **Math is local.** Softmax, dot products, attention, gradients, BM25, and sampling are implemented in the page, not hidden behind a library.
- **Numbers are shown.** Charts and matrices display the values that were computed, not decorative approximations.
- **The boundary is visible.** Every lab ends with a "What is real here" note.

`lab.js` provides only boring utilities: `$`/`$$`, `esc`, `softmax`, `dot`, `cosine`, a DPR-capped canvas setup, seeded randomness, debounce, reveal observers, a toast, and a screen-reader announcer. It deliberately does not provide a framework.

## Performance choices

- Device pixel ratio is capped at 2 so large canvases do not render at 3× or 4×.
- Animations pause when the page is hidden and respect `prefers-reduced-motion`.
- The 3D scene uses a bounded number of nodes and edges; there is no per-frame allocation in hot paths.
- Three.js is vendored, so there is no CDN dependency and no third-party request.
- Poster images are local PNGs; GIFs are short, hand-captured, and palette-optimized.

## Adding a lab

1. Copy an existing lab that is closest in shape (a canvas lab for visual math, a form lab for pipelines).
2. Give it a unique `h1`, a one-line subtitle, and a `Lab NN` label that matches its position.
3. Implement the operation in plain JavaScript. Prefer showing intermediate values over hiding them.
4. Add the "What is real here" note. If you cannot name the simplification, the lab is not ready.
5. Add a poster at `assets/img/labs/<name>.png` (1280×800) and a tab entry in `preview.html` and `hub.js`.
6. Add a card to `demo/index.html`.
7. Test: no console errors, keyboard-only use, reduced motion, narrow viewport, and a shared `?lab=` URL.

## Testing checklist

Run the site locally:

```bash
python3 -m http.server 8000
```

Then verify:

- Every page returns 200, including posters and vendor files.
- No console errors or unhandled promise rejections.
- Tab bar: click, `Left`, `Right`, `Home`, `End`; focus stays visible.
- Only one iframe exists after visiting several tabs.
- A blocked-iframe simulation still offers the full-screen link.
- The quiz sampler advances, scores, and explains.
- The 3D scene renders and the build panel works with a keyboard.
- At 375 px width, no horizontal scroll on the showcase or any lab.
- With reduced motion enabled, no essential information depends on animation.

## Deployment

GitHub Pages serves the repository root from `main`. `.nojekyll` disables Jekyll processing so files are served exactly as committed. The container image copies only the site files (`preview.html`, `index.html`, `assets/`, `demo/`) into nginx; notebooks and repository metadata stay out of the image.

## Why no backend

A backend would add accounts, cost, and a privacy surface for no teaching benefit. Every lab operation is small enough to run in a browser: a toy transformer, a hand-written corpus, a 1→8→1 network. The moment a lab needs a real model, it belongs in a notebook, not in the static showcase. That line keeps the site instant and the claims honest.
