# Franklin Custom Frames — website redesign

A multi-page, browser-first concept website for Franklin Custom Frames in Louisville, Kentucky. The project uses Vite, vanilla JavaScript, CSS, Canvas, Pointer Events, IndexedDB, URLSearchParams, a service worker and Vitest. No backend, payment flow, third-party API or AI feature is used.

## Run locally

**Windows quick start:** install Node.js 20 or newer once, then double-click `Open Website.bat`. It installs dependencies on the first run, starts Vite and opens the site in your browser. Keep the command window open while using the site; close it to stop the local server.

Manual start:
- Node.js 20 or newer
- `npm install`
- `npm run dev`
- Open the local Vite URL. Use `localhost` or `127.0.0.1`; service workers and IndexedDB do not work from `file://`.

The project intentionally runs through Vite rather than opening `index.html` directly, because the required ES modules, IndexedDB and service worker need a local web origin. The batch file is a one-click launcher; it does not change the required Vite stack.

## Build and tests

- `npm test` — runs 20 unit tests (3 test files).
- `npm run build` — builds all six HTML entry points.
- GitHub Actions runs tests and the production build on pushes to the main branch and supports manual workflow dispatch.

## Pages

- `index.html` — home, three-step process, family business story and live opening status.
- `designer.html` — Canvas frame preview, sample choices, private image upload, dimensions, eight frame examples, mat/wall choices, undo/redo, size calculations, save, share, PNG export and print sheet.
- `designs.html` — IndexedDB design library, open, rename, delete with six-second undo and two-design comparison.
- `services.html` — services and unusual project categories. Reviews and finished-work imagery remain explicitly labelled for client confirmation.
- `visit.html` — business story, address, phone, weekly hours, map directions and browser-only contact validation.
- `404.html` — empty-frame message and navigation to Home and Designer.

## Browser privacy and storage

Uploaded pictures are resized so their longest side is at most 2,000 pixels and remain on the visitor's device. Saved design records and photo Blobs are stored in IndexedDB. `localStorage` is not used for photos because it stores strings and has comparatively small per-origin quotas; IndexedDB is designed for larger structured data and binary Blobs. Share URLs contain design choices only, never the visitor's uploaded photo. A shared URL therefore opens with the built-in sample artwork.

## Size calculator

`src/calculations/frameCalculations.js` is separate from the drawing code. The three required examples are covered by tests:

1. 16 × 20, single mat 2.5, frame 1.25 → glass 21 × 25 in, outside 23 1/2 × 27 1/2 in, frame wood 102 in.
2. 8 × 10, no mat, frame 0.75 → glass 8 × 10 in, outside 9 1/2 × 11 1/2 in, frame wood 42 in.
3. 16 × 20, double mat 2.5, frame 1.25 → glass 21 1/2 × 25 1/2 in, outside 24 × 28 in, frame wood 104 in.

## Opening hours

Hours are stored in `src/hours/shopHours.js` and evaluated with `Intl.DateTimeFormat` using `America/Kentucky/Louisville`. Holiday hours remain `[Confirm with client]`.

## Seven skills learned

- **Canvas:** draws the mat, frame, picture crop and shadow into one bitmap. A useful surprise is that a canvas needs a device-pixel-ratio-aware backing size to stay sharp on high-density screens.
- **Pointer Events:** one event model handles mouse, touch and pen. Pointer capture keeps a drag active when the pointer moves beyond the canvas edge.
- **IndexedDB:** stores design records and photo Blobs in the browser. Unlike localStorage, it supports structured records and larger binary data.
- **URLSearchParams:** encodes design choices in a shareable URL. Invalid values must be validated before they reach controls or calculations.
- **Service worker:** caches the app shell and same-origin requests so key pages can reopen offline after a first online visit. A cache version is important so old files can be replaced.
- **Vitest:** runs small repeatable checks against calculation, time and URL logic. Pure functions are easier to test than logic embedded in event handlers.
- **GitHub Actions:** runs the test and build commands on pushes to main and can also be started manually. This makes regressions visible before deployment.

A difficult issue addressed in this implementation was the mismatch between a browser's local clock and Louisville shop time. The status function now formats the supplied date in the shop's IANA time zone rather than manually adding or subtracting hours.

## Section 5 — 12 current-site problems and solutions

1. One-page site → split into five content pages plus a 404 page.
2. No personal frame preview → added an interactive Canvas Frame Designer.
3. More than 1,000 samples hidden → added eight clearly labelled example frame styles and the required in-shop disclaimer.
4. No finished-work imagery → added labelled client-photo placeholders; no stock photo is falsely represented as client work.
5. Unusual project stories buried → separated shadow boxes, medals, sports memorabilia, car axles and helicopter props into visible service cards.
6. Services hard to scan → added a structured service grid and additional-services list.
7. Facebook dead end → no empty `#` or fabricated Facebook URL; external social link remains withheld pending client confirmation.
8. “memorabillia” typo → use “memorabilia” in the rebuilt content.
9. No live opening status → added a Louisville-time open/closed status.
10. Empty area/no map → added address-led directions and a Google Maps link; parking remains `[Confirm with client]`.
11. Stale footer year → year is generated from the current browser date.
12. Generic SEO → unique titles and descriptions, Open Graph metadata, LocalBusiness structured data, canonical URLs, sitemap and robots files are configured for the published GitHub Pages address.

## Photography and client-confirmation items

Nine local WebP photographs already present in the supplied ZIP have been renamed descriptively and assigned once each to the Home and What We Frame pages. Every file is under 200 KB. Captions and alt text identify them as illustrative inspiration, not Franklin's shop, owners, staff or customer projects. The About & Visit owner-photo placeholder and finished-work placeholders remain in place.

See `CREDITS.md`: the supplied ZIP did not include the photographers' names or exact Unsplash/Pexels source-page URLs for these nine files. Those credits are explicitly marked for confirmation rather than invented. Verify the original source pages before final public hand-in, as required by the brief.

## HTML validation

The W3C validation website was unavailable, so the free `html-validate` tool was used as an alternative for checking and fixing HTML validation issues.

The following commands were used:

- `npx html-validate "*.html"` — checks HTML files and reports validation errors.
- `npx html-validate --fix "*.html"` — automatically fixes supported validation issues.
- `npx html-validate "*.html"` — runs validation again after the fixes.

The initial validation reported seven errors across the six HTML files. The automatic fix command was then executed, and the final validation completed without reporting any errors.

Before-and-after validation screenshots are stored in the `W3C` folder.

## Deployment and evidence

The configured GitHub Pages website is:

https://saharrezahi34-lab.github.io/franklin-custom-frames/

The robots file and sitemap use this GitHub Pages address. The sitemap lists the five main content pages, and their canonical and Open Graph URLs use the corresponding published addresses. GitHub Actions installs dependencies, runs tests, builds the production site and deploys the `dist` output after a push to `main`. The Netlify configuration is present, but its Git connection has not yet been verified.

The local test suite and production build have passed: 20 tests across 3 test files.

Final hand-in evidence still needs verification against the published website: four before and four after screenshots, desktop and mobile Lighthouse results, HTML validation screenshots, GitHub Actions success evidence and a 3–4 minute recording demonstrating the required features. Do not treat these remaining evidence items as completed until they have been captured and checked.

The HTML validation screenshots document the initial seven errors and the final validation result after automatic fixes.

## Accessibility and responsive behavior

The site includes skip navigation, one page H1, labelled controls, keyboard-visible focus, Escape-to-close mobile navigation, keyboard photo repositioning, reduced-motion support and responsive layouts intended for 375px, 768px and 1280px+ widths. Run the final live accessibility and Lighthouse audits before hand-in.