# Fixes and testing status

## Updated in this source package

1. **Shop opening status:** the current day is checked first. If the shop opens later today, the message says `opens today` before looking at the next open day.
2. **Saturday 8:00 a.m. test:** added to `src/tests/hours.test.js`.
3. **1280px header CTA:** `Design your frame` is kept on one line on wide desktop layouts.
4. **Mobile designer preview:** preview is placed before the controls and remains sticky while scrolling the controls.
5. **Undo/redo:** restored state is also copied back into the visible form controls.
6. **Frame widths:** the eight frame styles now range from 0.75 to 2.5 inches with distinct values.
7. **What We Frame:** added individual cards for car axles, helicopter props, baby clothes, medals and sports memorabilia.
8. **Button arrows:** replaced the old up/down arrow glyph with the upper-right arrow glyph.
9. **Home hero caption:** removed the `WHAT MATTERS` overlay from the framed image.

## Checks run in this workspace

- `node --check` passed for the changed JavaScript modules.
- Four shop-status cases were manually executed with Node.js, including Saturday at 8:00 a.m.; all returned the expected messages.
- Confirmed all eight frame widths are unique and range from 0.75 to 2.5 inches.

## Still needs real browser / hosted verification

- `npm test` and `npm run build` were not completed because dependencies could not be installed in this workspace (npm install timed out).
- Mobile sticky-preview behavior and Undo/redo after an actual photo upload still need browser interaction testing.
- Fresh Lighthouse reports, current Home/Frame Designer screenshots, red/green GitHub Actions evidence, and a 3–4 minute feature walkthrough must be captured from the real running site. Old screenshots and the old short recording were removed so they are not mistaken for new evidence.
- The current nine stock image files in the project did not contain embedded photographer/source metadata. Do not invent credits; their exact source pages must be identified or those assets replaced with locally downloaded, credited alternatives before final publication.
