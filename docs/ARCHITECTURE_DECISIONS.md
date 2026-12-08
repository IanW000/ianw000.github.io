# Architecture decisions

The owner approved [tiered browser support for the initial release](ACCEPTANCE_CRITERIA.md#initial-release-browser-acceptance).
Desktop Chrome and Edge are the full-functionality targets. Firefox and Brave
are core-functionality targets. Native macOS Safari is best effort. iOS Safari
and other mobile browsers are deferred.

The [local Home hero integration](MILESTONE_9_2_HERO_INTEGRATION_PLAN.md)
uses the private R2 gateway for the existing 1080p60 video and the local
static poster as a terminal fallback. It keeps application-driven retries
and alternate media requests out of the failure path. The owner accepted it
locally. Publication approval and hosted verification remain pending.

The [Home title-only font](MILESTONE_9_2_INLINE_FONT.md) is an inline WOFF2
subset under the internal name Portfolio Display. The component owns the
inline face and keeps the existing typography and global full Kelly Slab
font. The owner accepted the local preview. Image scheduling is separate.

| Decision | Status and trade-off |
|---|---|
| Static Astro and file-based routes | Owner approved. Produces independent HTML documents for direct public URLs with no production server. The SPA alternative would require fallback routing and more client JavaScript. |
| React and strict TypeScript with native CSS | Owner approved. Astro handles ordinary content. Use hydration where interactive state benefits. Strict typing helps verify metadata and component contracts. Native CSS offers visual control while requiring deliberate token and responsive conventions. |
| In-place manual setup | Owner approved. Keeps existing Git history, remote, README description, and ignore rules. The small foundation has no template assets or production content. |
| Runtime baseline | Owner approved a machine-readable baseline and unchanged system Node. Pin the locally validated patch in .node-version and document npm. Future CI can consume this file through setup-node. |
| Root base and directory-format HTML | Foundation choice within the approved plan. Both expected origins serve at root. Directory indexes offer normal multipage links, with slash normalization to verify on Pages. |
| Composable project modules | Owner approved. Reuse common fields and sections while retaining individually designed pages. |
| Gallery libraries | React Photo Album and Yet Another React Lightbox are provisional. Evaluate justified reflow, dimensions, custom desktop layout, keyboard, focus, touch, and bundle cost. Compare a custom React lightbox if customization fails the requirements. |
| Gallery PoC | React Photo Album 3.6.2 and Yet Another React Lightbox 3.33.1 passed synthetic and real-artwork validation. Keep configurable spacing, corner radius and target height. The sampled Wix gallery uses 20px spacing and square corners. Later mixed Wix groups remain page-specific reconstruction work. Keep the public portal keyboard handler, uncropped image bounds and stationary metadata. The owner retired the native dialog fallback. |
| Gallery SSR | React Photo Album's optional multi-layout SSR uses per-container width hints to select a static layout. After hydration Rows measures its live width, retaining continuous reflow. The PoC adopts this after the single-width and space-reservation trials. The trade-off is more route HTML and occasional extra thumbnail requests. Evaluate width hints and transfer cost on real pages. |
| Gallery motion | Keep Yet Another React Lightbox for modal and navigation state. Use its public render callbacks for a stationary image area. Crossfade the complete incoming navy-backed stage over the opaque outgoing stage after decode or failure. Metadata switches at crossfade start. Finish the active crossfade before presenting the latest queued request, and remove old stages on completion. A single shared IntersectionObserver drives opt-out gallery entry fades with DOM attributes and CSS. The Home dimming requirement will use continuous viewport-position mapping in Milestone 4. |
| Media and hosting | Approved direction. Use Astro and Sharp for suitable build-processed images, direct public assets for stable URLs, FFmpeg for the hero, and YouTube for gameplay. GitHub Actions artifact deployment is planned for the separately authorized publishing milestone. |
| Foundation proof | Owner approved static React and hydrated counter verification. The counter and technical route are temporary and should be removed or replaced during reconstruction. |
| Private source library | Owner approved. Keep originals and the inventory under ignored `asset-library/`, backed up independently. Only selected publication inputs belong in version control and build output. A fresh checkout builds without the library and needs a separate restore to recover discovery access. |
| Font distribution | Self-host official Google Fonts WOFF2 subsets with OFL notices. One Montserrat normal variable face per subset serves both normal weights and shares a browser request when both are used. Bold italic uses a single-weight face per subset because no other italic weight is required. Kelly Slab has one real regular face, with synthesis evaluated only for the title treatment. |
| Global design system | Owner approved implementation. BaseLayout owns the static document shell and imports font declarations, tokens, and low-specificity defaults in that order. Pages keep landmarks and composition and may change inherited tokens locally. Keep typography extraction and production navigation for their respective follow-up work. |
| Desktop header | Owner approved static Astro and a passive native scroll listener. Sticky preserves in-flow height while pages can paint a backdrop behind the bar. BaseLayout exposes an optional header slot, with fixture data owned by the preview. A solid static surface preserves no-JavaScript contrast. Routing and responsive behavior remain separate milestones. |
| Portfolio navigation | Owner approved directory-format routes and trailing-slash internal links. A typed navigation module owns the destinations and item definitions. PortfolioLayout uses the existing header slot as a direct body child. Pages set exact active IDs at build time. Future category highlighting is separate from current-page semantics. Home enhances only ordinary activation of its own Home links. Contact uses a native fragment with native focus and history. Narrow shells temporarily wrap the same links without hiding desktop destinations. |
| Desktop-first release | Owner approved. Prioritize desktop fidelity and deployment. Preserve existing narrow wrapping navigation, flexible media, accessibility and regression coverage. Milestone 2.7 depends on the accepted desktop foundation through 2.5. Dedicated mobile navigation (2.6) and page adaptations (7) are optional follow-up work. Gallery reflow remains based on container width. |

## Milestone 4 owner decisions

The owner approved the Home reconstruction technical direction on December 1, 2026. Each newly proposed asset requires explicit Home publication approval at the end of Milestone 4.1.

1. Prefer a confirmed private original. Acquire the exact existing Wix media after publication rights are confirmed when the private original is unavailable or its identity remains uncertain.
2. Reuse the existing Wix résumé PDF unchanged after explicit approval. Serve it from a stable local URL and open it in a new tab.
3. Reproduce the measured scroll-linked opacity fade over navy using `cubic-bezier(0.39, 0.575, 0.565, 1)`. The Traffic Jam preview samples at viewport top positions 0, −80, −240, −360, −480, −600 and −660 px are 1.000, 0.817, 0.445, 0.214, 0.068, 0.007 and 0.000. This decision supersedes the earlier gradient specification.
4. Preserve the mixed Home gallery composition at the four desktop widths. Keep the accepted shared gallery interaction and lightbox.
5. Use the six audited Wix project URLs on the preview until their local detail routes are implemented in Milestone 6. Replace each external destination before domain cutover.
6. Preserve the original featured tile arrangement where practical. Fit or wrap at narrower desktop widths and retain access to every thumbnail, link and arrow.
7. Defer legacy Wix `?pgid=` URLs. Use the accepted in-page lightbox behavior.
8. Use the existing local Montserrat for the footer and calibrate the typography against the Wix captures.

### Home implementation

At the audited widths, uniform Rows could produce justified first rows but could not represent the split and stacked lower Wix groups as one collection. The Home-only renderer uses four measured mixed arrangements. Each recursively composed row or stack solves its artwork dimensions as a function of the container width with constant 20px gaps. CSS container queries select those layouts from one server-rendered sequence of 15 links. The shared React lightbox and reveal observer still own gallery interaction. Both existing gallery fixtures retain their Rows rendering and independent collections.

The Home has one visible-on-intersection gallery island. Native scripts control hero playback, shared scroll-linked game artwork opacity and same-document return links. The former proof counter and its navigation state check moved to `/foundation-state-check/`. Existing Foundation and Gallery verification routes remain available during development.

### Final Hero layout refinement

The owner accepted the full-width uncropped desktop video and poster and the higher featured group as intentional improvements over the Wix design. Final acceptance includes the 1024px layout exception and increased Hero height at wider viewports. From 1024px, the 16:9 backdrop and the introduction share the first Hero grid row. The backdrop extends behind the sticky header. Its negative bottom margin advances the featured row by 112–136px, and the introduction provides a 20px minimum gap after RESUME. The responsive poster shares the video geometry, and the approved navy transition ends at the media boundary. The featured row stays in flow with 32px before Game Development.

At 1024px the 576px frame ends about 21px after RESUME. The featured row clears RESUME and begins at the media boundary, with its text below the frame. This preserves the full frame and the accepted introduction position at that width. At the other five checked widths the project titles end above the media boundary and the actions start below it. Narrower viewports retain the existing tile fit or wrap.

### Milestone 5 implementation decisions

- Keep Game as a static Astro listing with separate professional and side-project groups. Each card has its own audited title, role and Wix destination. The listing uses a local hover zoom and responsive preview crops. Home scroll-linked dimming remains scoped to Home.
- The shared Gallery viewer accepts optional typed MP4 and YouTube playback. The stationary image frame, crossfade, keyboard controls, and focus restoration serve both image-only and mixed-media collections. Opening a video slot shows its poster. Explicit Play mounts the player, and navigation, Stop or Close unmounts it. Native links provide direct playback access with JavaScript disabled. YouTube embed behavior inside the cross-origin iframe remains platform-controlled.
- Graphic and UI/UX use independent audited geometry maps and stable edition order. The 3D collection uses a dedicated horizontal carousel with navigation buttons and a thumbnail rail. All cleared slots use their approved artwork or poster. Home retains its separately calibrated mixed layout.
- Reuse PortfolioLayout, the accepted fonts, and PortfolioFooter. Harden the existing narrow header rule specificity so bundling route CSS cannot displace the wrapping layout. Keep Contact's instant native anchor and focus behavior. The earlier click-scoped smoothing trial failed to animate reliably in Chromium. A delay or synthetic navigation controller would risk the accepted fragment, focus, and history semantics. A scoped history handler reapplies the anchor after same-document traversal when the browser restores scroll from a later focused control.
- The owner accepted the final shared About experience grid and Contact refinements. Contact uses system Arial Italic permanently. The original cause of the intermittent JavaScript-disabled Contact offset remains unconfirmed. Preserve the native behavior and existing regression assertion.

### Milestone 6 project video behavior

The Milestone 6 video selection fixture and representative pages reuse the shared playback and lightbox, with scoped single-active-player handling for inline project demos. Project videos use only the YouTube ID. The widget and direct link never add a start-time offset. The existing shared optional offset remains available to accepted Milestone 5 placements. Project navigation uses the shared registry, with verified Wix fallbacks while neighboring local pages are absent during the checkpoint.

### Milestone 6.2 representative refinements

Project section bands use full-width rules with inset content. The upper title boundary is supplied by the shared header. The accepted Neon Flash Done List column layout remains unchanged. Project navigation reuses the Home directional arrow stylesheet. The shared manual video player uses titled accessible icon controls and leaves YouTube native fullscreen and seeking intact. Neon Flash uses a bounded overlay and thumbnail rail. Other retains the demo headings and repository links. Native direct-view links are accessible with JavaScript disabled or on a detected load error.

The professional photo strip uses a measured 51px/s leftward pace from Scotty, an approximate 350ms manual transition, and accessible originals with visual loop copies excluded from the accessibility tree. It reuses the standard lightbox and pauses automatic motion offscreen, during hover and keyboard interaction, or while the viewer is open. Tigercat did not move during the focused Wix sample. Its looping treatment is the owner-requested shared approximation, ready for re-acceptance.

### Final representative gallery and motion decisions

The introduction and Done List share a midpoint and a calculated right content inset. CSS columns retain native numbering and balance. Neon Flash uses the same responsive row-and-stack composition engine as Home, with a separate nine-item layout. Wider placements can exceed the source detail available in the approved 600–800px animations. Retain the high-quality variants and CRF 16 loops without upscaling the files. The shared DirectionalArrow component preserves the accepted Home markup and styles and mirrors them for project Previous navigation.

Gallery metadata distinguishes automatically looping artwork from manually activated media. The shared artwork renderer watches intersection, page visibility and reduced motion. It suspends background animation while a viewer is active and releases MP4 sources on unmount. The current viewer slide plays as an image-sized loop, using the existing crossfade and focus path. Gallery labels and metadata use the shared filename-extension normalization utility while sources remain unchanged.

### Accepted representative architecture and Home featured crop

The owner accepted the representative shared layout, gallery and media lifecycle, carousel, navigation and legacy alias. The Home Tigercat card applies a local focal crop while retaining the shared cover sizing and existing geometry. The crop caps the left inset at the audited offset as the card narrows. Its source remains shared with Game. Only Home requests derivatives sized for its specific cover geometry.

### Scotty professional configuration

Scotty reuses the project page layout, centered introduction, section bands, registry navigation, and professional carousel. An optional photo height lets Scotty retain the audited 540px desktop strip and a narrow-width cap. Its square corners use the gallery's existing radius setting. Tigercat retains the accepted defaults. The actual official anchor points to `https://www.scotty.game/`. The adjacent detail-page links resolve locally. Home and Game retain their existing temporary destinations until 6.6.

### Milestone 6.4 side-project composition

The existing ordered list takes optional explicit item numbers for DreadArmilla's
repeated and skipped Wix markers. The original “Phrase” headings and task copy
are retained. Introduction fields can render numbered lists and labeled groups,
using the accepted introduction colors. DreadArmilla and Traffic Jam place two
existing video islands side by side with the audited labels above those stages.
Standalone gameplay uses the shared player centered within a 1200px maximum
width. The players retain native no-script links and an exclusive activation
lifecycle. All eight newly integrated YouTube placements use offset-free IDs.
The six screenshot collections reuse the measured gallery renderer with
four observed viewport compositions. Captured tile proportions are adapted to
the shared project inset. Eleven opaque animated artworks use control-free muted
MP4 loops with static reduced-motion posters.

### Milestones 6.5 and 6.6 implementation

Other was verified against the accepted representative implementation,
including all four ordered mini-projects, the corrected Ubisoft repository
and the existing static compatibility alias. Project entry points now use
the typed registry's canonical path helper at build time. Home and Game
continue to own their presentation and ordering. Detail pages derive both
neighbors from the unchanged circular sequence. Plain anchors provide same-tab
navigation and preserve the browser's modified-click and history behavior.

### Intentional Contact arrivals

A plain cross-page Contact click carries intent in a temporary About query
without a fragment. About initially renders at the top. After window load and
font readiness, it replaces that history entry with `/about/#contact` and scrolls
to the heading using the computed scroll margin. This keeps the initial native
fragment jump out of the animated path. Direct fragments, reloads, modified
clicks, reduced-motion cross-page clicks, and history traversal retain their
native or immediate paths. Same-page Contact adds one history entry and reuses
it on repeat clicks. The shared handler clamps the destination to the natural
document height. Native fragments use the browser's equivalent clamp.

### Release routing and metadata

The default Astro production build emits `dist/` with the public portfolio,
legacy Other alias and SEO outputs. Development and the explicit verification
configuration inject fixture pages and sample endpoints from
`src/verification/`. Verification builds emit a separate
`dist-verification/` tree, so fixture pages and their derived assets cannot
linger in a release artifact. Automated interaction tests target the
verification build, while release checks target the public output.

The owner approved the www origin. Use Astro's configured site URL for
canonicals, JSON-LD, sitemap and social images. The typed page metadata
inventory builds project entries from the existing registry and listing
artwork. The Other alias retains its canonical and native fallback. The
[8.4 report](MILESTONE_8_4_VERIFICATION.md) records the owner-accepted
metadata and social previews. Public pages expose a native, focus-revealed
skip link. Existing motion behavior and the documented accessibility
limitations are accepted for the current release.

### Hosting transition and domain ownership

Keep `ianwang.info` registered at Wix with Wix managing DNS. The canonical
origin stays `https://www.ianwang.info`. Milestone 9 will point DNS to
GitHub Pages after authorization. The Wix site and account are retained,
and the owner has disabled Core auto-renewal for the plan ending April 8,
2027. Wix independence applies to website hosting, paid plan requirements,
and unintended runtime dependencies. Registrar and DNS services remain
with Wix. See the [Stage A decision record](MILESTONE_8_5_VERIFICATION.md).
