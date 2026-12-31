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

- `npm test` — runs 13 unit tests.
- `npm run build` — builds all six HTML entry points.
- GitHub Actions runs tests and the production build on each push and pull request.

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
- **GitHub Actions:** runs the test and build commands after pushes and pull requests. This makes regressions visible before a release.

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
12. Generic SEO → unique titles and descriptions, Open Graph metadata, LocalBusiness structured data, sitemap and robots files are included. The final canonical URLs and sitemap host must be set after the real deployment URL is confirmed.

## Photography and client-confirmation items

Nine local WebP photographs already present in the supplied ZIP have been renamed descriptively and assigned once each to the Home and What We Frame pages. Every file is under 200 KB. Captions and alt text identify them as illustrative inspiration, not Franklin's shop, owners, staff or customer projects. The About & Visit owner-photo placeholder and finished-work placeholders remain in place.

See `CREDITS.md`: the supplied ZIP did not include the photographers' names or exact Unsplash/Pexels source-page URLs for these nine files. Those credits are explicitly marked for confirmation rather than invented. Verify the original source pages before final public hand-in, as required by the brief.

## Deployment and evidence still requiring the real live URL

The provided project brief does not specify the GitHub repository name or live deployment URL. Replace `[LIVE_SITE_URL]` in `public/robots.txt`, `public/sitemap.xml` and each HTML canonical link after the deployment address is known. Then capture the four before and four after screenshots, desktop/mobile Lighthouse reports, W3C validator screenshot, GitHub Actions red/green evidence and the 3–4 minute feature recording on the live site. Do not claim these checks passed until the published site has actually been tested.

## Accessibility and responsive behavior

The site includes skip navigation, one page H1, labelled controls, keyboard-visible focus, Escape-to-close mobile navigation, keyboard photo repositioning, reduced-motion support and responsive layouts intended for 375px, 768px and 1280px+ widths. Run the final live accessibility and Lighthouse audits before hand-in.
