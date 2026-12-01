# Website audit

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

Inventory the complete site, project routes, page order, visual layouts, footer, external links, and per-gallery metadata. Use an interactive browser to inspect logo behavior, non-home navigation, scroll thresholds and timing, the exact contact destination, hero media cropping, featured link hit areas, gallery spacing and last rows, lightbox edges and focus behavior. Capture representative screenshots and computed styles at desktop, tablet, and mobile sizes where possible. Record access limitations and obtain clearance before committing public references.
