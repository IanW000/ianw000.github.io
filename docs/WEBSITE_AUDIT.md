# Website audit

## Milestone 2.1 browser audit

Chromium reached all five primary routes with HTTP 200. The shared header is sticky and transitions from transparent to opaque navy. CONTACT animates to the About page's contact section without a URL fragment. See the [visual audit](VISUAL_AUDIT.md) for measured values, responsive behavior, screenshots and evidence limits.

## Direct observations from text extraction

On 2026-11-30, read-only text inspection returned the following. Text extraction establishes visible text and extracted links at inspection time. Layout, event handling, timing, and computed styles require a browser audit.

- [Home](https://www.ianwang.info/) showed Ian Wang, the introduction, RESUME, Recommended DreadArmilla | 2022, Latest Work Tigercat Simulator | 2025, and Game Development content. ABOUT and CONTACT resolved to the same extracted link target.
- [Game](https://www.ianwang.info/game) showed professional and side project sections and a listing labeled Other. The extracted text did not establish every project link.
- [DreadArmilla](https://www.ianwang.info/dreadarmilla) returned its project heading, role, description, and an external project link. An earlier inspection failure remains historical context.

## Owner-confirmed requirements

The source for design fidelity is the Wix site and owner references. The owner confirmed fonts and core navigation, hero, justified gallery, and lightbox requirements. See [requirements](FUNCTIONAL_REQUIREMENTS.md) and [design system](DESIGN_SYSTEM.md).

## Proposed improvements and provisional choices

Keyboard and touch controls, reduced motion, responsive layouts, a hamburger menu, and the About contact anchor are migration proposals or requirements as labeled in the linked documents. Desktop fidelity takes priority. Mobile design requires owner review.

## Open audit work

Inventory the complete project routes, page order, visual layouts, footer, external links, and per-gallery metadata. Extend the browser audit to hero media cropping, featured link hit areas, gallery spacing and last rows, and lightbox edges and focus behavior. Record access limitations and obtain clearance before committing public references.

## Milestone 4 Home audit evidence

Saved Chromium captures and raw measurements from December 1, 2026 are under `%TEMP%/ianwang-wix-home-4/`. Start with `HOME-AUDIT.md`, the four desktop viewport and detail JSON pairs, `gallery-meta.json`, `wix-media-metadata.json`, and `dim-dense.json`. The local publication review package under `asset-library/home-asset-review/` consolidates the asset findings. The audits remain outside Git.

### Reconstructed Home comparison

The local 4.6 evidence is under the ignored `asset-library/home-validation/` directory. It includes four full reconstructed pages, individual section captures, comparison montages with Wix on the left, and the first two Home lightbox states. The saved Wix evidence contains section and viewport screenshots. Its late-gallery screenshots sometimes show an intermediate reveal state. The local comparison uses the approved video poster and settled artwork, with playback verified separately in Chromium.

At 1920 × 1080, 1440 × 900, 1280 × 720 and 1024 × 768, the hero, game heading, each game preview and detail section, and the View All Games section match the audited top positions and section heights. Home gallery artwork dimensions and positions are within about 1px of the measured boxes. The gallery bottom and View All Graphic Works start differ by up to 2px. The four layouts retain the 20px gaps, 20px radii and desktop side insets. The saved narrow captures show Wix featured-tile overflow. The local tiles fit the viewport.

The original hero frame composition is retained. Video snapshots can differ in exact phase. The Traffic Jam private source retains a small orange edge that is absent from the Wix preview, and the game arrows and footer text show minor stroke and typography differences. Footer text uses the approved Montserrat fallback. The accepted Foundation header retains its local logo treatment. The original lower-artwork motion and lightbox are represented by the shared accepted gallery behavior. The owner completed final visual and functional review and accepted the reconstructed Home, including the final Hero refinement below.

### Owner-approved Hero departure from Wix

The fixed-height crop and original featured placement above describe the reconstruction before final refinement. The refined desktop Hero uses the full-width 16:9 source and matching poster. The navy fade ends at the media boundary, with the featured group in normal flow. At 1024px the original introduction and RESUME position limit overlap to the thumbnail edge. Wider robustness captures show the taller uncropped media and the same featured relationship. Local before-and-after captures use the same approved poster and are under `asset-library/hero-refinement/`.

## Milestone 5 main page audit

Fresh 1920 × 1080, 1440 × 900, 1280 × 720 and 1024 × 768 captures of Game, Graphic, UI/UX and About are stored locally under `asset-library/milestone-5-review/`. The report distinguishes measured geometry and widget metadata from visual estimates and pending decisions. The audit verified ten Game cards, four Graphic groups with distinct interactions, two UI/UX mixed-media collections, and an About Contact section with no form. Review the local report before promoting asset candidates or beginning route implementation.

### Milestone 5 local comparison

The Git-ignored `asset-library/milestone-5-validation/` directory holds Wix and local side-by-side captures for each route at the four desktop reference sizes. Some Wix full-page captures omit virtualized items. The original row-specific captures and browser box measurements supplement those images. The Graphic Side Projects DOM contained four more photographs than the initial widget metadata. All 29 items are now integrated in the original DOM order. The refreshed Graphic captures include close-ups of the final seven photographs. Final visual acceptance remains open.

The approved set is now integrated. The full-page Wix references sometimes reflow or omit lazy-rendered imagery. Use the original viewport and Game row captures to interpret those differences. Four distinct Graphic Side Projects images are present in the original DOM but absent from the initial approval inventory. Their measured slots and URLs are recorded privately for owner review. They have not been acquired or published.
