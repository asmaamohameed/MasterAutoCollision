# Union Auto Body — Website Assets

One-page Framer site (Framer project: "Communicative Guest"). This repo holds the assets built outside Framer.

Shop: 1660 Almaden Expy, San Jose, CA 95125 · (408) 386-4369

## Files

| Path | What it is |
|---|---|
| `brand/logo-on-dark.svg` | Main logo (red wordmark, wheel as the "O", white subtitle) |
| `brand/logo-on-light.svg` | Same logo with dark subtitle |
| `brand/logo-mark.svg` | Wheel icon only — favicon / social |
| `blueprint/car-side-blueprint.svg` | Hero car with callouts + dimension lines |
| `blueprint/car-side-lines.svg` | Same car, lines only (no labels) |
| `blueprint/car-side-painted.svg` | Same car filled red — for the scroll "paint" effect |
| `blueprint/car-top-parts.svg` | Top view split into 15 parts (reference for the selector) |
| `blueprint/grid-tile.svg` | 80×80 blueprint grid, use as repeating background |
| `framer/DamageSelector.tsx` | Framer code component (click parts + estimate form) |
| `content/copy.md` | All site text, section by section |

## Using in Framer

**SVGs:** drag into the canvas. Grid: set as page/section background image, fill = Tile.

**Paint effect:** stack `car-side-lines.svg` over `car-side-painted.svg` (same size/position) and fade or clip the painted one in with a scroll transform.

**DamageSelector:**
1. Assets → Code → New Component → name it `DamageSelector` → paste the file.
2. Drop it on the canvas, width Fill.
3. Set **Form Endpoint** in the properties panel (e.g. a free Formspree form URL `https://formspree.io/f/xxxx`). Submissions arrive by email with a `damaged_parts` field.

Runs fully in the browser — no server needed.
