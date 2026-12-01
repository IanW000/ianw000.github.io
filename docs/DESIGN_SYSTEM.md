# Design system

## Owner-confirmed typography

| Font | Usage |
|---|---|
| Kelly Slab | Large pink Ian Wang title, with a subtle gray shadow and original slanted appearance. |
| Mitr | HOME, GAME, GRAPHIC, UI/UX, ABOUT, CONTACT. Preserve uppercase styling, separators, spacing, and active state. |
| Montserrat | Body, project prose, headings, buttons, galleries, and lightbox metadata. Major headings such as GAME DEVELOPMENT and GRAPHIC DESIGN generally use bold italic. |

Prefer self-hosted WOFF2, include applicable license notices, and retain confirmed families. Measure weights, sizes, letter spacing, line heights, italics, and shadow offsets.

The temporary typography preview at `/foundation-check/` exercises local Kelly Slab regular, a synthetic bold italic specimen, Mitr regular, and Montserrat 400, 700 and 700 italic. The real Kelly Slab declaration remains 400 normal. The specimen opts into weight and style synthesis. Review the [font manifest](ASSET_MANIFEST.md#self-hosted-fonts) for subset coverage and provenance.

## Palette and layout

Dark navy, bright pink, near-white, gray shadows, overlays, and gradients characterize the original. The browser audit measured background `#010127`, active accent `#FA4ED0`, warm text and rules `#F6F3ED`, and idle navigation text `#FFFFFF`. The earlier values were estimates. `#A0A0A0` is one layer in the measured Home title shadow. See the [visual audit](VISUAL_AUDIT.md) for detailed typography, layer roles, responsive findings, and token candidates pending review.

Centralize color, type families and scales, weights, spacing, radii, nav height, transitions, and stacking levels in CSS custom properties. Maintain named breakpoint values together, with compatible CSS media-query literals where custom properties cannot be evaluated. Preserve distinct project compositions. Mobile adaptations require owner review.

## Visual references

Use original Wix pages and owner screenshots, capture computed styles and interactive states, and record any access limits. Proposed viewports are 1920 × 1080, 1440 × 900, 1280 × 720, 1024 × 768, 768 × 1024, 390 × 844, and 360 × 800. Stabilize the looping video for comparisons, and verify live playback separately. Record owner sign-off for visual fidelity.
