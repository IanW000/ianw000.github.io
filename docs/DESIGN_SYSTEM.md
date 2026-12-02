# Design system

## Shared CSS and document layout

`BaseLayout.astro` imports `fonts.css`, `tokens.css`, then `global.css`. Pages use the layout with a required title and optional description and language. The layout supplies document structure and a default slot. Each page owns its main landmark and visual composition. Shared font declarations have one import path. Extract additional shared typography only when production pages establish reuse.

| Approved browser-measured values | Tokens |
|---|---|
| Navy `#010127`, pink `#FA4ED0`, warm text and rules `#F6F3ED`, idle navigation white `#FFFFFF` | `--color-surface`, `--color-accent`, `--color-text`, `--color-divider`, `--color-nav-text` |
| Kelly Slab, Mitr, Montserrat | `--font-display`, `--font-nav`, `--font-body` |
| 40 px desktop gutter, 109 px header, 79 px logo, 10 px logo radius | `--desktop-gutter`, `--header-height`, `--logo-size`, `--logo-radius` |
| 16 px label size, 37 px label line height, 1 px separator | `--nav-font-size`, `--nav-line-height`, `--nav-rule-width` |
| 300 ms ease header and 400 ms ease navigation color | `--header-transition`, `--nav-color-transition` |

Header geometry and motion are reference tokens for later work. The foundation reserves no header space. The measured Home and About title treatments, heading sizes, gradients and local spacing belong in the relevant page or component.

Approved implementation defaults are inherited border-box sizing, zero body margin, Montserrat at `1rem` with a unitless `1.5` line height, inherited control typography, flexible images and video, and underlined links that inherit the local text color. Keyboard focus uses a 2 px outline with 3 px offset. Override `--focus-color` for surfaces that need a different contrast treatment. Respect reduced motion within the component declaring motion. Native zoom, document font preferences and selection remain available.

Apply `.inline-gutter` where desired. It uses `clamp(1rem, 4vw, var(--desktop-gutter))`. Full-width sections can contain their own reading measure or media layout. Use scoped selectors to redeclare surface and text tokens on a page section and apply those tokens on that section. This keeps ancestor and sibling colors intact regardless of whether the root declaration appears before or after the scoped rule. Resolve local overflow through wrapping and sizing. Contact hash behavior and the mobile menu and breakpoint remain pending.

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

## Desktop header

`SiteHeader.astro` renders a header landmark, named primary navigation, native links, and CSS separators. A typed destination record supplies all six URLs. The optional active item sets one `aria-current="page"`; Contact is excluded from the page-active type. BaseLayout offers an optional header slot outside main. Only the foundation preview mounts it in Milestone 2.4.

The 109 px header is sticky and reserves its normal document flow space. The preview supplies a separate decorative backdrop behind the header. The derived desktop inset `clamp(0px, (100% - 980px) / 2, var(--desktop-gutter))` gives the measured 40 px insets at 1920, 1440 and 1280 and 22 px at 1024. It models measured geometry and does not reproduce a Wix declaration or define a mobile breakpoint. A local stacking level keeps it above ordinary content. Future modal and lightbox layers must appear above it.

The header remains transparent at scrollY 0 and 1 and becomes opaque navy at 2. The native script synchronizes on initialization, passive scroll and `pageshow`, and updates the state attribute only when it changes. The initial sync runs without transitions. The static no-JavaScript surface is solid navy. Reduced motion suppresses only the header and item transitions. Global offset keyboard focus remains visible above adjacent items.

The verification preview retains its independent 1024 px visibility rule. The five production shells use the same header through PortfolioLayout. Preserve the accepted desktop baseline at 1920, 1440, 1280 and 1024 px. Below the verified desktop range the shells use one wrapping, in-flow, navy navigation list for the initial release. The 1024 px boundary is interim. Preserve flexible media, keyboard access and practical overflow prevention. Exact Home video compositing will be verified during Home reconstruction.

### Deferred hamburger reference

The hamburger is a future design concept. Milestone 2.6 is optional for initial release, and the implemented narrow navigation remains the wrapping list. Preserve any owner-approved mobile geometry, palette, typography, breakpoint and opening and closing direction when the source specification is available. The repository records the desktop measurements, shared palette and fonts, and interim wrapping boundary. It does not contain a separately approved hamburger specification for those fields. The interim 1024 px boundary and desktop dimensions do not establish future hamburger measurements.

## Visual references

Use original Wix pages and owner screenshots, capture computed styles and interactive states, and record any access limits. Proposed viewports are 1920 × 1080, 1440 × 900, 1280 × 720, 1024 × 768, 768 × 1024, 390 × 844, and 360 × 800. Stabilize the looping video for comparisons, and verify live playback separately. Record owner sign-off for visual fidelity.

## Gallery motion defaults

The owner approved dedicated lightbox gutters, stationary opacity transitions, and per-image viewport-entry reveals. The PoC uses provisional 72px desktop gutters, 52px button bounds and 26px thin chevrons. The 70/30 split remains. Use the shared 300ms lightbox crossfade, 500ms reveal duration and ease-in-out tokens, with CSS overrides where justified. Prefer static visibility for already-visible SSR content, reduced motion and JavaScript-disabled rendering. Keyboard focus makes the focused image fully visible. Portfolio preview dimming will be measured and implemented separately in Milestone 4.

## Milestone 5 About refinement

The About experience grid uses one shared upright Montserrat 700 heading row, a continuous divider and two column rules. Titles and professional skills use the primary text color. Dates and project skills use `#A5A5BD`, programs and the unlinked Taoyou company name use `#CCCCCC`, and external links retain 16px type at `#0096E6` with 6.29:1 contrast against `#010127`. The 187px Skills pills use `#D1A451` and `#E7D5B4`, a 2px `#F6F4EE` outline and a 6px gap. Montserrat 700 is the local fallback for the Wix Proxima Nova legend.

Contact cards use `#F6F3ED`, `#F7BEAD` and `#D9F0FF`. The existing vectors render at their own aspect ratios with a `#4F4F4F` fill. The phone icon is raised 8px within its card. All three labels use `#4F4F4F` and the owner-approved 16px Arial Italic with a 25.6px line height and 1.6px tracking.

### Gallery metadata and animated artwork

All user-facing image, animation, and video titles must omit media file extensions. Preserve actual filenames and asset paths. Use the shared media title normalization utility when preparing gallery metadata.

Gallery poster geometry and the shared image-style lightbox are the visual baseline for animated artwork. A GIF, animated WebP or optimized MP4 can serve an explicitly classified animation. Loops follow viewport and page visibility, play muted without controls, and use static posters when reduced motion is requested. Manually activated videos use the shared icon controls and retain their media-specific native player features.

### Project introduction text hierarchy

Project introduction subsection headings retain the shared bold cream-white `#F6F3ED`. Ordinary introduction paragraphs, metadata values and list items use `#CCCCCC`. The shared introduction stylesheet applies this to future project pages and to the opening prose on Other. Direct links retain the existing link styling. Mini-project bodies and headings, project title bands, Done Lists, galleries and navigation sit outside the rule.

Below 768px, project H1s use a size-adjusted local Arial Bold Italic or
Liberation Sans Bold Italic fallback while Montserrat loads. The
106.47% adjustment matches DREADARMILLA's measured title advance and
stabilizes wrapping without reserving extra document height. Preserve the
explicit title line height and font order. See
[Milestone 8.3 verification](MILESTONE_8_3_VERIFICATION.md).

### Genuine video playback

The shared playback component shows a poster and a compact, titled Play button
until explicit activation. It then hands focus and playback control to the
native YouTube iframe or HTML5 video. There are no site-owned play, pause, stop,
or link overlays during playback. A loading message does not intercept pointer
events. On a detected load error, Retry receives focus and a YouTube direct-view
link is available for embeds. Gallery arrows, thumbnails, and Close remain
separate and still release playback on media changes or dismissal. Automatically
looping artwork and the Home background video retain their existing behavior.
The owner accepted YouTube-provided controls and overlays as part of the final
design.

### Captioned media showcases

The UI/UX Mobile App UI showcase uses equal desktop columns, a 40px gutter,
and the full available width inside the responsive page insets. The approved
poster crop is kept in equal frames, with native aspect ratios in the lightbox.
The showcase ends 48px before the next full-width heading and stacks below
768px. Game UI fills the same insets. At wide sizes it uses the existing
mixed-layout sizing algorithm to retain its three groups and 20px gutters
while the artwork scales with the viewport.

Graphic and Neon Flash use the same inline video gallery, thumbnail rail,
overlay navigation, and native playback handoff. Each placement keeps its
existing source and cue. The shared footer supplies the updated LinkedIn
destination for About and the other pages.

### Vertical spacing ownership

| Token | Desktop | Below 768px | Owner |
| --- | --- | --- | --- |
| `--space-section` | 80px | 48px | The next independent section |
| `--space-heading-content` | 48px | 36px | The section's content wrapper |
| `--space-content-footer` | 80px | 48px | The shared footer's leading margin |
| `--space-content-project-navigation` | 80px | 48px | The project navigation's leading margin |

Use these tokens for new pages and sections. A single component owns each
gap. End page content at its last visible item and let the shared footer
supply the spacing before its divider. Project navigation uses its own
leading gap and the footer supplies the trailing gap. The navigation
links retain their existing hit areas and graphics.

Keep the Home hero and editorial rhythm, joined project introduction and
heading bands, About detail grid and Contact's connected divider, and
internal media and card spacing. The Mobile App UI transition to GAME UI
keeps the accepted 48px. Contact prefers a 90px gap below the desktop header
and a 1rem top offset on narrow screens. When the page ends first, Contact
stops at the natural scroll boundary. Targeting the fragment leaves the
document height and visible footer gap unchanged.

### Intentional navigation scrolling

The shared navigation script uses an 800ms ease-in-out cubic animation for
same-document Home and logo, Contact, and footer Back to Top. It transfers
focus where appropriate without scrolling the focused element. The Contact
heading retains programmatic focus with a scoped outline exception. Interactive
controls keep their keyboard focus styles.

Honor reduced motion with immediate positioning. Wheel, touch, pointer and
scroll keys interrupt a pending animation. A new request cancels the previous
one. Native anchors remain in the markup for modified clicks and no-script
navigation. There is no global smooth-scroll or history restoration override.
