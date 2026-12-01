# Wix visual and functional audit

## Milestone 3 gallery observations

**Browser-measured.** On Graphic Design, the Commercial Artworks collection was 1840, 1360, 1200 and 944 px wide at the four desktop references. The first group contained three posters at each width, at about 806, 593, 522 and 408 px tall respectively. Its horizontal gaps were 20 px and inspected image and item corner radii were 0 px. At 1920 the next full group had five items. At 1024 the second group had two. Later groups include stacked tiles and items occupying part of the container. For example, later brochure items measured 626 px wide within the 1360 px gallery. A single universal final-row rule was not established. The synthetic PoC uses ordered justified Rows throughout, with 20 px spacing, square corners and a provisional 260 px target height. These choices do not reproduce the mixed later groups.

**Browser-measured at 1920 × 1080.** The lightbox title wrapper began at x=1348, y=130. It retained those coordinates across the sampled transitions. Previous and next control boxes were 50 × 50 px at x=20 and x=1274, y=515. The previous control was absent on the first image. The close control was at x=1852, y=30, with a 38 × 44 px box. The sampled frame showed a navy surface and white bold italic title. Exact title font metrics, image fit for that frame, and last-item behavior remain unverified. The original did not reliably load its opened image during the capture. Local evidence is in `%TEMP%/ianwang-wix-gallery-3/`.

## 1. Scope and methodology

Milestone 2.1, 2026-11-30. Read-only inspection of public Home, Game, Graphic, UI/UX and About pages. Individual game pages, full gallery behavior and production implementation are outside this audit.

Playwright drove the installed Chromium in clean contexts. Initial captures waited for document content, header attachment, and `document.fonts.ready` with a timeout, followed by a short settling interval. Follow-up measurements awaited fonts without the short timeout. Styles use `getComputedStyle` on the painted layer or actual text element. Geometry uses `getBoundingClientRect` in CSS pixels, formatted below as x, y, width, height. Scroll values use `window.scrollY`. Network findings use browser response and request-failure events.

Evidence labels are **OWNER-CONFIRMED** for stated references or requirements, **BROWSER-MEASURED** for observed browser data, **VISUALLY-ESTIMATED** for screenshot judgments, **INFERRED** for interpretations of measurements, **PROPOSED** for migration choices, and **UNVERIFIED** for open findings.

## 2. Browser capability and limitations

**BROWSER-MEASURED.** Playwright 1.65.1 launched Chromium 159.0.8154.6. Navigation, DOM and computed styles, element bounds, font readiness, resize, touch emulation, scroll, hover, clicks, Back and Forward, screenshots, and network observation all worked. Network-enabled execution required sandbox permission. Each initial route returned HTTP 200 and retained the requested path.

| Page | Final public URL | Active route label |
|---|---|---|
| Home | https://www.ianwang.info/ | HOME |
| Game | https://www.ianwang.info/game | GAME |
| Graphic | https://www.ianwang.info/graphic | GRAPHIC |
| UI/UX | https://www.ianwang.info/ui-ux | UI/UX |
| About | https://www.ianwang.info/about | ABOUT |

**BROWSER-MEASURED.** Wix WOFF2 responses returned 200 and the Home MP4 returned a 206 partial response. Home video had ready state 4, was playing muted and looping, and reported a 1920 × 1080 intrinsic frame. Some image, media and telemetry requests emitted `net::ERR_ABORTED` during the run. Page and key resource checks succeeded. Lazy gallery content changed below-fold positions between samples, so this audit does not set gallery spacing from those positions.

**UNVERIFIED.** Measurements cover Chromium on Windows. Phone sizes include touch emulation with the same desktop browser engine and default user agent. Real-device or browser-specific variants and performance remain open.

## 3. Global color palette

**BROWSER-MEASURED.** Samples are settled computed styles unless noted. Home, Game, Graphic, UI/UX and About were inspected at 1440 × 900 for page layers. Navigation interaction colors were confirmed on Home at 1920 × 1080.

| Role and element | Computed | Normalized |
|---|---|---|
| Page background layer on all five routes and footer | `rgb(1, 1, 39)` | `#010127` |
| Header background layer at page top | `rgba(1, 1, 39, 0)` | `#01012700` |
| Header background layer after scrolling, selected and hovered nav item fill | `rgb(1, 1, 39)` | `#010127` |
| Page headings, Home intro, About prose, bottom rule and nav separators | `rgb(246, 243, 237)` | `#F6F3ED` |
| Idle nav labels and RESUME label | `rgb(255, 255, 255)` | `#FFFFFF` |
| Active and settled hovered nav label, Home title, RESUME fill | `rgb(250, 78, 208)` | `#FA4ED0` |
| Home View game label | `rgb(246, 244, 238)` | `#F6F4EE` |
| About name, page-specific | `rgb(208, 165, 76)` | `#D0A54C` |
| Home hero overlay | `rgba(1, 1, 39, 0.2)` | `#01012733` |

The page background is a solid CSS layer. The Home video supplies moving image colors beneath the 20% overlay. A gallery overlay pseudo-element declared a gradient from transparent navy to `rgba(112, 3, 255, 0.4)`, with opacity 0 in the sampled idle state. This is gallery-specific evidence. About also had an off-white education panel. The title shadow uses multiple gray and black layers, detailed below.

## 4. Typography measurements

**OWNER-CONFIRMED.** Preserve Kelly Slab, Mitr and Montserrat. **BROWSER-MEASURED.** Representative text elements at 1920 × 1080, settled at the top. All samples below use `text-transform: none` and `transform: none`. Uppercase labels are literal text. Alignment is start unless recorded and letter spacing is normal unless recorded.

| Route and text | Computed family | Size / weight / style | Line height and details |
|---|---|---|---|
| All routes, nav labels | `mitr, sans-serif` | 16 px / 400 / normal | 37 px, end aligned, no shadow |
| Home, Ian Wang inner span | `"kelly slab", fantasy` | 155 px / 700 / italic | 139.5 px, pink, layered shadow |
| Home, intro | `montserrat, sans-serif` | 18 px / 700 / normal | 25.2 px, first text run 1.08 px spacing |
| Home, RESUME label | `montserrat, sans-serif` | 16 px / 700 / normal | normal, 0.8 px spacing, centered, no shadow |
| Home, Game Development | Montserrat | 50 px / 700 / italic | normal |
| Game, professional and side project headings | Montserrat | 70 px / 700 / italic | 98 px |
| Game, representative project title | Montserrat | 30 px / 700 / italic | 42 px, left aligned |
| Graphic, Commercial Artworks / Side Projects | Montserrat | 70 / 50 px, both 700 italic | 98 / 70 px |
| UI/UX, Mobile App UI / Game UI | Montserrat | 70 px / 700 / italic | 98 px |
| UI/UX, explanatory note | Montserrat | 19 px / 700 / normal | 32.3 px, 0.19 px tracking on prose run |
| About, Ian Wang inner span | Kelly Slab | 110 px / 700 / italic | normal, gold, two shadows |
| About, About Me / representative prose | Montserrat | 45 px / 700 / normal and 23 px / 400 / normal | normal and 36.8 px |

Home title shadow, in computed order: `1px 1px 0 #C8C8C8`, `0 2px 0 #B4B4B4`, `0 3px 0 #A0A0A0`, `0 4px 0 rgba(140, 140, 140, 0.498)`, `0 0 0 #787878`, `0 5px 10px rgba(0, 0, 0, 0.498)`. About title shadow is `1px 1px 1px rgba(255, 255, 255, 0.6)` and `-1px -1px 1px rgba(0, 0, 0, 0.6)`. Sampled plain headings and body text had no visible shadow.

**BROWSER-MEASURED.** Loaded FontFace records across the sample include Mitr 400 normal, Kelly Slab 400 normal, Montserrat 400 normal, 700 normal and 700 italic. Wix also loaded Proxima on the sampled pages and Bree on About. Resource loading alone does not establish a role for either in the shared design. Outer title wrappers reported Montserrat while the name text spans reported Kelly Slab. **INFERRED.** The Kelly Slab 700 italic appearance is consistent with browser synthesis of the observed regular face. Exact rendered-face identity and synthesis should be compared with approved local font files.

## 5. Shared layout and spacing

**BROWSER-MEASURED.** Main and outer sections generally span the desktop viewport. Main begins at document y=109 on all five routes at 1920 × 1080. Game, Graphic and UI/UX leading titles start at x=40, y=130. A nested Game section is 1840 px wide at 1920 and 1360 px at 1440, both with 40 px side margins. Its two section-heading bands measure 113 and 123 px high at 1920. About starts its name at x=56 and prose at x=60, with an education panel inset 80 px. Home title starts at x=48, intro at x=61 with a 554 px block, and the 142 × 40 px RESUME button has a 2 px radius. The Home Game Development title block begins at x=53, y=1280 in the 1920 sample. These are local section and text bounds. **UNVERIFIED.** A global maximum content width above the tested desktop widths and a reusable vertical rhythm are undetermined.

## 6. Desktop navigation measurements

**BROWSER-MEASURED.** All five routes at 1920 × 1080 and 1440 × 900 showed the same basic structure. The header is sticky, with measured z-index 52 and a 1 px off-white bottom border painted on the overlay. It stays at viewport y=0 when scrolled.

| Element | 1920 × 1080 | 1440 × 900 |
|---|---|---|
| Header | 0, 0, 1920, 109 | 0, 0, 1440, 109 |
| Logo image/link | 40, 13, 79, 79 | 40, 13, 79, 79 |
| Nav container | 1249, 36, 631, 37 | 769, 36, 631, 37 |
| Visible link run | 1365, 36, 515, 37 | 885, 36, 515, 37 |

Link widths in order are 76, 75, 99, 76, 86 and 103 px. Links abut without an outer gap. Label padding is 0 vertical and 10 px horizontal, with additional space within the link boxes. The link's inner wrapper paints a 1 px `#F6F3ED` left border across the 37 px item height. A separator also precedes HOME. Logo link clipping radius is 10 px. The active route link reports `aria-current="page"`. Its item fill is opaque navy over the page, including the transparent Home state. An idle noncurrent item is transparent. GAME hover settles to pink on navy. Label color and item fill transitions are 400 ms ease. The screenshot at 350 ms samples the transition, so use computed settled values for tokens.

## 7. Navigation interactions and scroll

**BROWSER-MEASURED.** On Home at 1920 × 1080, y=0 and 1 remained transparent. Repeated moves to y=2 produced opaque navy. Samples at 5, 10, 20, 40, 60, 80, 100, 120, 160, 200, 300, 600 and 1000 were opaque after settling. Returning to y=1 or 0 restored transparency. The background layer declares a 300 ms ease transition. Game, Graphic, UI/UX and About also start with a transparent header layer over navy and paint opaque navy at y=400 in the 1440 × 900 sample.

**BROWSER-MEASURED.** Clicks on GAME, GRAPHIC, UI/UX, ABOUT and HOME reached their routes at y=0 and updated the active route. The logo from Game opened Home at y=0. From y=650 on Home it returned to y=0. At Home top it kept the same URL, history length and document instance, as verified with an in-page marker. Browser Back after leaving the Contact position for Home returned to About at y=0, and Forward reached Home at y=0.

**BROWSER-MEASURED.** ABOUT and CONTACT share a public link to `/about`. CONTACT from About and from Home animated toward **GET IN TOUCH WITH ME!** with an empty URL fragment. At 1920 × 1080 both runs settled at y=2700 with the heading top at viewport y=199, 90 px below the header. Intermediate positions differed. Same-page CONTACT did not create a separate history entry. ABOUT from the contact position settled back to y=0. ABOUT retained the route-current marker while CONTACT received pink treatment at the destination in the sampled runs. **PROPOSED.** A semantic `/about#contact` can provide a shareable deep link, subject to owner review of fragment, history and active-label behavior.

## 8. Responsive observations

**BROWSER-MEASURED.** Home and Game were sampled at all seven sizes with desktop viewport resize. All five routes were measured at 1920 × 1080 and 1440 × 900. Layout widths below match for Home and Game. The logo remains 79 × 79, header height 109, nav 631 × 37 and label size 16 throughout these desktop-resize samples.

| Viewport | Document width | Horizontal overflow | Logo x | Nav x |
|---|---:|---:|---:|---:|
| 1920 × 1080 | 1920 | 0 | 40 | 1249 |
| 1440 × 900 | 1440 | 0 | 40 | 769 |
| 1280 × 720 | 1280 | 0 | 40 | 609 |
| 1024 × 768 | 1024 | 0 | 22 | 371 |
| 768 × 1024 | 980 | 212 | 0 | 349 |
| 390 × 844 | 980 | 590 | 0 | 349 |
| 360 × 800 | 980 | 620 | 0 | 349 |

Home breakpoint probes at 1060, 1059, 1024, 981, 980 and 979 px showed the gutter shrinking symmetrically below 1060 to zero at 980. The measured 980 px document floor persists below that point. The desktop menu stays in the DOM and no hamburger appears. **VISUALLY-ESTIMATED.** A 390 px desktop-width screenshot crops the title and hides the link labels to the right of the visible viewport. **BROWSER-MEASURED.** Touch emulation at 390 and 360 preserved the 980 px document and desktop menu, with reported inner viewport widths of 980 and scaled captures. **OWNER-CONFIRMED.** Mobile is a new design requirement. **PROPOSED.** Choose the migration's responsive breakpoint from content fit and bring the mobile navigation design to owner review.

## 9. Asset and font requirements

**BROWSER-MEASURED.** The personal logo has a square 79 × 79 rendered box and 79 × 79 browser-reported intrinsic dimensions for the Wix derivative. Its resource path carries a JPG source name, and the sampled response returned HTTP 200 with `image/avif`. Original dimensions and format remain unverified. Rules and separators use CSS, so no extra desktop navigation asset was identified.

**OWNER-CONFIRMED.** Request the owner-approved original square logo and approval to integrate Kelly Slab, Mitr and Montserrat. **PROPOSED.** Verify a licensed WOFF2 source and relevant redistribution notices for each family. Start with Mitr regular, Montserrat regular, bold and bold italic, and Kelly Slab regular. Verify how the display title's weight and italic treatment compare before deciding whether a synthesized appearance is appropriate. No font or logo files were exported or added to Git.

## 10. Screenshot evidence index

**BROWSER-MEASURED.** Local evidence is under `%TEMP%/ianwang-wix-audit-2.1/`, outside Git. PNG dimensions were checked from the image headers. Home video frames vary. Raw measurements and capture states are in `measurements.json`, `details.json` and `backgrounds.json`. Keep this evidence local pending clearance.

| Filename(s) | Page and state | PNG dimensions |
|---|---|---|
| `home-1920-top.png`, `game-1920-top.png`, `graphic-1920-top.png`, `ui-ux-1920-top.png`, `about-1920-top.png` | Corresponding routes at y=0 | 1920 × 1080 |
| `home-1920-scroll-600.png` | Home y=600, opaque navigation | 1920 × 1080 |
| `home-1920-hover-game.png` | Home y=0, GAME hovered | 1920 × 1080 |
| `about-1920-contact.png`, `about-1920-contact-same-page.png`, `about-1920-contact-cross-page.png` | About y=2700, Contact destination | 1920 × 1080 |
| `home-1440-top.png`, `home-1280-top.png`, `home-1024-top.png`, `home-768-top.png` | Home y=0, desktop resize | 1440 × 900, 1280 × 720, 1024 × 768, 768 × 1024 |
| `home-390-top.png`, `home-360-top.png` | Home y=0, desktop resize | 390 × 844, 360 × 800 |
| `home-390-touch.png`, `home-360-touch.png` | Home y=0, touch emulation | 390 × 844, 360 × 800 |

## 11. Discrepancies and unresolved questions

- **BROWSER-MEASURED.** Earlier provisional navy, pink and off-white differ from computed values. The original header is sticky and starts transparent on all primary routes. The interior pages look navy because of the underlying page layer.
- **BROWSER-MEASURED.** Contact scrolls through Wix behavior without exposing a URL fragment. The proposed fragment and any history behavior it introduces need owner review.
- **BROWSER-MEASURED.** About also uses Kelly Slab for the name, with different color, size and shadows. Heading sizes and weights vary by role. Do not derive a single generic heading size from Wix wrappers.
- **UNVERIFIED.** Confirm licensed font binaries, precise local title rendering, original logo source, preferred mobile design, and whether Contact should retain the same semantic active treatment. Real-device behavior, gallery layout and the complete project-route inventory remain for later work.

## 12. Proposed design tokens

**PROPOSED.** Candidates derived from measured desktop references, pending review.

| Token | Candidate |
|---|---|
| `--color-surface`, `--color-header-scrolled` | `#010127` |
| `--color-header-top`, `--color-hero-overlay` | `rgb(1 1 39 / 0)`, `rgb(1 1 39 / 20%)` |
| `--color-accent`, `--color-text`, `--color-nav-text`, `--color-nav-rule` | `#FA4ED0`, `#F6F3ED`, `#FFFFFF`, `#F6F3ED` |
| `--font-display`, `--font-nav`, `--font-body` | Kelly Slab, Mitr, Montserrat with suitable fallback stacks |
| `--header-height`, `--nav-item-height`, `--nav-label-size`, `--nav-label-inline-padding` | 109 px, 37 px, 16 px, 10 px |
| `--desktop-gutter`, `--logo-size`, `--logo-radius`, `--nav-rule-width` | 40 px, 79 px, 10 px, 1 px |
| `--header-transition`, `--nav-transition` | 300 ms ease, 400 ms ease |

Use semantic stacking levels and reserve space for future overlays. Keep page-specific typography and spacing local until reuse is demonstrated. The 980 px Wix width floor is evidence of the existing behavior; the portfolio's mobile breakpoint remains an owner-reviewed choice.

## 13. Recommended Milestone 2 sequence

1. Review the audit and approve the original logo and font sources, contact URL and history behavior, and the approach to mobile navigation.
2. Add licensed fonts and shared CSS tokens, then compare sample text and header geometry at 1920 and 1440.
3. Build the desktop navigation with semantic links, route state, scroll treatment, and keyboard focus. Preserve the visible sticky behavior and verify logo and contact interactions.
4. Review the proposed mobile navigation at the reference widths. Then verify overflow, keyboard interaction, reduced motion and desktop screenshot parity before owner acceptance.

## Milestone 2.2 Kelly Slab comparison

**OWNER-CONFIRMED.** The owner visually accepted the technical logo and type specimens for Milestone 2.2. Exact Wix visual parity will be assessed during the relevant page reconstruction milestones.

**VISUALLY-ESTIMATED.** Compared the 155 px local synthetic bold italic specimen with the 1920 × 1080 Wix Home screenshot. The letterforms, slant, stroke treatment and layered gray shadow look close in the two crops. They use different backgrounds and placements. Exact parity remains unverified. Local comparison evidence is at `%TEMP%/ianwang-font-2.2/kelly-slab-comparison.png`. **BROWSER-MEASURED.** Chromium verified the local Kelly Slab face renders the glyphs in both specimens, with computed 400 normal and 700 italic respectively. The only declared Kelly Slab face is 400 normal.

### Gallery motion review

The saved 1920px Wix frame shows the title region at x=1348 and y=130, a bold italic title, and thin side chevrons. Its artwork did not load reliably, so the frame cannot establish exact artwork-to-control clearance or transition timing. The owner requested an overlapping crossfade after reviewing the sequential trial. The owner also confirmed repeated per-image entry reveal and continuous Home preview dimming. The 72px gutters, 52px hit targets, 26px chevrons, 300ms lightbox crossfade and 500ms reveal are PoC tuning values. The corrected preview keeps the title region position, uses Montserrat 700 italic with a 60px maximum and 1.35 line height, and suppresses focus outlines on the full-window shell while preserving visible outlines on keyboard targets. The recording and the two new comparison images were not available in the workspace during this correction. Wix motion timing and same-image title parity remain unverified.
