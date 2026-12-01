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
