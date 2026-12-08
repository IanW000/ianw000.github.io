# Milestone 9.2 inline Home title font

**Owner accepted in the local release preview.** Cold-start Home title
appearance, visual fidelity, the blocked external Kelly Slab check, and
About typography after restoring font access all passed. The owner also
passed the R2 hero and poster transition, reduced motion, and Home
navigation checks and observed no regressions. The R2 integration was
accepted separately. Hosted release verification remains pending after a
separately authorized publication.

## Implementation and maintenance

- [HomeHero.astro](../src/components/HomeHero.astro) inlines one WOFF2 face
  before the hero section. Only the `Ian Wang` heading uses the custom
  family. The existing full Kelly Slab family remains available as a
  fallback and continues to style About.
- [portfolio-display-kerned.woff2](../src/assets/home/portfolio-display-kerned.woff2)
  is the exact validated 840-byte artifact from the earlier experiment.
  SHA-256 is
  `bae0fb7980683b4c0b853c5ea65d6efd6560ac5a36653e60d7e5d87877f0912c`.
  Its internal family is **Portfolio Display**, with PostScript name
  `PortfolioDisplay-Regular`. Coverage is space and `I W a g n`
  (U+0020, U+0049, U+0057, U+0061, U+0067, U+006E). It preserves the
  original eight kerning pairs across the retained glyphs. The face is
  regular so the existing CSS still synthesizes bold and italic. The
  type size, position, pink color and layered shadow use the existing styles.
- Source is [Kelly Slab Latin](../public/fonts/kelly-slab-regular-latin.woff2).
  The subset retains its embedded copyright, and the distributed
  [SIL Open Font License and copyright notice](../public/fonts/kellyslab-OFL.txt)
  covers the derivative. The renamed subset avoids the Reserved Font Names
  in the license. The shipped font files and license for the full family
  remain unchanged.
- For regeneration, use the original Latin WOFF2 and the exact heading
  text. The preserved offline procedure is `font-kerned.cjs` under
  `asset-library/milestone-9-review/hero-experiments/`. From the repo root,
  run a copy of that experiment script in a new scratch directory with
  `fonts/` and its `font-tools/node_modules/` dependencies. Use
  `subset-font@2.5.0`, `fontverter@2.1.0` and
  `fonteditor-core@2.6.3` in the scratch tooling only. It subsets the
  source to SFNT, preserves name IDs 0, 13 and 14 if present, remaps the
  original legacy `kern` pairs from source glyph IDs to retained IDs,
  renames the family and related internal records, updates SFNT checksums,
  and encodes the result as WOFF2. Keep the approved artifact as the
  baseline. If the title changes, update its coverage and `unicode-range`
  together and repeat the pixel and blocked-font checks before replacing
  the artifact. Subsetting tools are independent from the production build.

## Payload and visual verification

The 840-byte WOFF2 encodes to **1,120 bytes** of base64. The full inline
`@font-face` rule is 1,311 bytes. The release Home HTML grew from 91,185 to
92,511 bytes (**+1,326**), including the inline style. For identical local
compression settings this is **+1,124 gzip bytes** or **+992 Brotli bytes**.
These are compression estimates from the two local artifacts, not measured
hosted transfer. Home no longer requests the separate 15,804-byte Latin font
for the title. About HTML size and full font use were unchanged. There is
no new font request or client-side script.

The comparison used fresh Playwright Chromium 159.0.8154.6 contexts
against a local release snapshot of the accepted R2 baseline and the new
release artifact. Reduced motion held the hero at its poster in both
versions. The settled title geometry and cropped PNGs matched
pixel-for-pixel at **1024 × 768, 1280 × 720, 1440 × 900 and 1920 × 1080**.
About's title also matched its baseline PNG at 1440 × 900.

| Home at 1440 × 900 | Baseline title width around first paint | Inline title width around first paint | Inline external Kelly Slab requests |
| --- | ---: | ---: | ---: |
| Normal cold load | 642.33 px | 642.33 px | 0 |
| External Kelly Slab delayed 2.5 s | 803.02 px | 642.33 px | 0 |
| External Kelly Slab blocked | 803.02 px | 642.33 px | 0 |

Width and font state were sampled on the first animation frame at or after
the browser's first contentful paint. In every inline condition that
sample reported Portfolio Display loaded. No title-related layout-shift
entry appeared in the inline runs, and the delayed and blocked screenshots
matched the normal inline screenshot. This is sampled local
Chromium evidence rather than a field timing benchmark. No additional
Safari compatibility test was performed.

## Checks and local acceptance

- Strict Astro and TypeScript passed. The production release contains
  838 files and 342,377,033 bytes. An isolated build from Git archive plus
  the changed component and font, using the workspace's installed toolchain
  and no private library, produced 838 files and 342,377,031 bytes with
  the same inline font included.
- All 17 focused Chromium Home and navigation checks passed, including
  hero playback, the local poster fallback, reduced motion, visibility and
  same-document Home navigation. All six release artifact checks passed,
  including the new check for the inline Home face and About's continued
  external Kelly Slab request. The accepted R2 code and hosted evidence
  were reused. No new gateway benchmark was run.
- Raw screenshots, frame samples, payload calculations and build logs
  are in the ignored `asset-library/milestone-9-review/hero-inline-font/`
  review directory.

At the [local release preview](http://127.0.0.1:4340/):

1. Cold-reload Home and confirm the pink title looks correct as it
   appears. Check the Home title at the usual desktop sizes.
2. Block `/fonts/kelly-slab-regular-latin.woff2` in DevTools and reload
   Home. The title should retain its shapes and spacing. Unblock the
   request before opening About and confirm About retains its typography.
3. Spot-check the existing hero transition, the reduced-motion poster
   and same-document Home navigation. Restore temporary test settings
   afterwards.

Below-the-fold image scheduling and publication remain separate. See the
[image scheduling investigation](MILESTONE_9_2_IMAGE_SCHEDULING.md).
