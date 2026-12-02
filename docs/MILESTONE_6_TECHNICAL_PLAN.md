# Milestone 6.1 technical plan

Status: 6.1 approved. The 6.2 representative implementation is ready for review. The original planning observations below are followed by the owner decisions and implementation record.

## Verified baseline and route inventory

The working tree started clean on `feature/website-foundation` at `261bd3f` (Reconstruct and validate all main portfolio pages). The accepted Milestone 5 evidence records strict Astro and TypeScript checks, 87 passing Chromium tests, and 463 production files totaling 265,816,062 bytes. The library-independent build was verified before the final Contact CSS-only adjustment. The acceptance suite and asset processing were not repeated.

Chromium verified the canonical URLs below and HTTP 200 for every route at all four reference viewport sizes. This table is the owner-confirmed circular order, independent of the current Home and Game presentation order.

| Order | Stable ID | Display name | Verified Wix path | Proposed canonical local route |
| ---: | --- | --- | --- | --- |
| 1 | other | Other | /copy-of-scotty | /other/ |
| 2 | tigercat-simulator | Tigercat Simulator | /tigercat-simulator | /tigercat-simulator/ |
| 3 | scotty | Scotty | /scotty | /scotty/ |
| 4 | neon-flash | Neon Flash | /neon-flash | /neon-flash/ |
| 5 | dreadarmilla | DreadArmilla | /dreadarmilla | /dreadarmilla/ |
| 6 | neon-break | Neon Break | /neon-break | /neon-break/ |
| 7 | dummy-insomnia | Dummy Insomnia | /dummy-insomnia | /dummy-insomnia/ |
| 8 | toy-mania | Toy Mania | /toy-mania | /toy-mania/ |
| 9 | traffic-jam | Traffic Jam | /traffic-jam | /traffic-jam/ |
| 10 | yell-out-for-survival | Yell Out For Survival | /yell-out-for-survival | /yell-out-for-survival/ |

Other's Wix Next points to Neon Flash. The owner-confirmed registry makes it Tigercat Simulator and wraps Yell Out For Survival to Other. The heading on the Tigercat detail page remains “Tigercat Forestry Simulator”. Preserve individual detail headings and listing labels separately.

## Visual and functional audit

The ignored `asset-library/milestone-6-review/PAGE-AUDIT.md` indexes 40 full-page screenshots and 40 geometry and exact-content JSON captures at 1920 × 1080, 1440 × 900, 1280 × 720 and 1024 × 768. It records complete visible copy in local evidence, section order, typography, component and media boxes, image object fit, link targets and navigation. Per-route media JSON supplements lazy slots and Wix widget metadata. The browser reported no document-wide horizontal overflow at those four widths, but individual Wix carousel slides extend past their clipping container and some Other elements have inconsistent alignment. The full-page images can omit lazy players still initializing. Focused observations are in `player-config.json`, `inline-player-checks.json` and `neon-flash-video-click.jpg`.

| Page | Ordered sections and implementation notes |
| --- | --- |
| Other | Intro and joystick artwork, C++ Bomberman-like, UE4 Local Multiplayer Pong-like, Unity VR Injecton Simulator, Unity 2D Open-ended Puzzle Game, navigation and footer. Preserve the original “Injecton” heading unless the owner requests a copy edit. Four demo embeds were verified in that order: oexk9rBuHZE, B54pHLkNOaY, c95t8LrHFD8 and JyuiuuWe2SE. Each mini-project pairs prose and GitHub with a demo. The first GitHub label and destination disagree. |
| Tigercat Simulator | Title, two-column professional overview with role, description, responsibilities and project metadata, screenshots carousel, navigation and footer. Five screenshot records. Preserve the portrait images and manufacturing simulator photography, and seek placement clearance for all unverified material. |
| Scotty | Role, VR game overview, responsibilities and metadata, screenshots carousel, navigation and footer. Three audited media records. The visible Scotty site label points to Traffic Jam on itch.io. |
| Neon Flash | Introduction and quote, role and technical metadata, 56-entry Done List, eight-video gallery, screenshots with animated GIFs and concept art, navigation and footer. The browser identified nine primary screenshot/gallery records. |
| DreadArmilla | Introduction, phase-organized Done List, paired TECH DEMO and GAMEPLAY video previews, animated and still screenshots, navigation and footer. Preserve the phase labels and lists. Gameplay URL has a nine-second cue. |
| Neon Break | Introduction and metadata, single gameplay region, mixed animated and still screenshots, navigation and footer. Preserve the separate gallery boundary. |
| Dummy Insomnia | Introduction and metadata, single gameplay region, opening/gameplay animated and still screenshots, navigation and footer. |
| Toy Mania | Introduction and metadata, single gameplay embed rDxqJJxJcxc, mixed screenshots with animated UI/gameplay, navigation and footer. |
| Traffic Jam | Introduction and quote, development/team metadata, paired TRAILER and GAMEPLAY previews, still gallery, navigation and footer. Videos are qYtz482rUQ4 and dRedzKVfGTg in that order. |
| Yell Out For Survival | Introduction and metadata, phase-organized Done List, single gameplay region, screenshot gallery, navigation and footer. Preserve phase structure and audit the visibly unusual itch.io slug before changing it. |

The project title blocks measured Montserrat 70px bold italic at the wide reference. Common section headings measured 50px bold italic. At 1920px, comparable section headings started around x=51–61 and several galleries around x=40 or x=61, with frequent 20px image gaps. Professional navigation bands measured 97px tall and most side projects 146px. Other's Pong heading box starts at x=−7 at 1920px. Treat those inconsistent left positions, manual gaps and nav-band differences as standardization opportunities. Preserve the project-specific media groupings, image ratios, semantic section order and two-column information hierarchy.

### Proposed shared layout values

| Token or rule | Proposed value |
| --- | --- |
| Desktop project inset | 56px at 1920 and 1440, scaling to about 40px at 1280 and 32px at 1024. Below desktop use the existing narrow-safe gutters. |
| Project title and section headings | Existing Montserrat bold italic, title up to 70px and section headings up to 50px. Wrap titles with intrinsic height and align all heading text and content to the same inset. |
| Divider and section rhythm | Shared existing divider color and 1px rule immediately below each heading row, 16px heading bottom padding, 40px divider-to-content gap, 64px between major sections. |
| Media | 20px default gallery gaps and 20px clip radius where appropriate. Keep project-specific crops and uncropped display images. Preserve professional carousel layouts as distinct. |
| Project navigation | 64px after last content, one link at each edge of a responsive grid, 44px minimum hit targets, group visually centered in a 120px desktop band. Use a 32px separation before the shared footer. |

These are proposed values for a representative preview. Use normal document flow, shared CSS and intrinsic heights. No fixed absolute vertical coordinates. Validate at all four widths and allow narrow layout fallbacks without beginning dedicated mobile design.

## Component design

- **ProjectPageLayout** composes the existing PortfolioLayout and PortfolioFooter, consistent navigation and scoped project tokens. Keep Astro pages declarative with explicit section order. Use project metadata for page title and description and verify the Game active state on project and legacy routes.
- **ProjectIntroduction** renders optional quotes, narrative, hero or inline artwork, role, tools and structured labels. Use ordinary slots for irregular copy and layout variants. **ProjectSection** owns headings, divider and insets and accepts children. Extract a separate SectionHeading only when a second use warrants it.
- **DoneListSection** renders one ordered list from one ordered array, shared heading, and CSS columns with `column-count: 2`, `column-fill: balance`, suitable gutter, and `break-inside: avoid` on each item. Read down the first column then down the second. Switch to one column below the readable-width threshold. Do not impose a height or break numbering when content wraps. The exact Neon Flash 56-task source is in `neon-flash-done-list.json`. For genuinely phased lists, permit individually labeled semantic lists and preserve observed numbering.
- **Screenshot sections** delegate to the existing Astro image preparation and Gallery for justified, mixed or carousel presentation. Configure collection boundaries, progressive loading, reduced motion and shared viewer behavior at the call sites. Avoid one-off measured maps for accidental layout differences.
- **MiniProjectSection** composes a heading, prose with lists and external repository anchor, and the shared single-video playback adapter. Keep Other on one route. Preserve the intro composition and four ordered mini-projects without introducing separate routes.
- **ProjectNavigation** renders a static accessible nav with two links. Each contains its label and arrow. Keep project names in accessible naming, visible focus and no JavaScript requirement.

### Neon Flash video gallery

Wix widget order is eighth through first in descending demo number. IDs in display order are `9lszSbRoZkc`, `25TtR5Rruyo`, `SFgXHdv3vm4`, `BA-5tbcLYWc` (1s URL cue), `GF64oGV88Js`, `Wn5V3RLolu0`, `W_xDH9f73EM` (107s URL cue), `dJekIXABMRE`. Exact titles, thumbnail choices and dimensions are in the inventory. The wide main preview measured 1696 × 954 and the right rail 136 × 954. Chromium verified Next advances the preview and captured fullscreen viewer activation with the first video title in the metadata area. The YouTube iframe did not complete reliably in that observation. The full thumbnail activation/playing-state matrix, platform start-cue behavior and edge wrapping were not established from the Wix session.

Propose a selectable right rail and large 16:9 poster with keyboard-operable Previous/Next, active state and explicit Play or Open in viewer. Keep selection and visible metadata synchronized. Reuse Gallery preparation, GalleryPlayback's typed source, GalleryPlaybackControls and GalleryLightbox. Extend the existing island with one preview mode if a representative fixture confirms that it can share selection and viewer state cleanly. Give non-active items thumbnail-sized assets only. Keep one player and unmount on item change, close, Stop or inline-to-modal switch. No initial YouTube player requests. Preserve the stable poster and loading/error states and provide a native direct-view link with JavaScript disabled. Gallery navigation remains bounded, distinct from circular project navigation. DreadArmilla and Traffic Jam can share playback and viewer behavior with a two-up presentation. Single-video sections and Other can share a lighter single-preview pattern.

## Registry, routing and independence

Use one typed, ordered readonly registry of IDs, display names, canonical routes and legacy paths. Derive neighbors using modulo indexing. Render links at build time and verify reciprocal edges and wrap using table-driven tests. About, header and footer retain established conventions. Preserve local direct entry, reload and browser history with plain anchors. In 6.6, replace all six Home placements and ten Game card destinations by project ID while preserving their display order, categories and copy. Verify other in-project internal references and remove temporary Wix project URLs after all canonical local routes exist.

Publish a static `/copy-of-scotty/index.html` alias with canonical metadata for `/other/`, immediate meta refresh and a visible native fallback link. GitHub Pages serves a document rather than an HTTP 301 in this arrangement. Test both slash forms on Pages, refresh, Back/Forward, no-script behavior and the ability to distinguish all three routes. Avoid routing the alias through Scotty or Tigercat Simulator. Query compatibility for Wix gallery `?pgid=` remains deferred.

## Asset review and size

The ignored `asset-library/milestone-6-review/ASSETS.md` and `asset-inventory.json` contain 108 observed placement records, including 17 confirmed YouTube embeds. They record original URLs, dimensions where available, exact titles and descriptions where present, candidate path/hash/size, proposed output and approval status. The ten project comparison sheets use already-captured Wix pixels and private original candidates. A matching filename is a shortlist. The Neon Flash third demo matches an approved UI/UX embed ID. The Dummy Insomnia opening still has a Home derivative reuse lead with a different Wix key and a crop check pending. Confirm equivalent approved Home and Game artwork where the source identities and crops support reuse. Keep existing production placements independent of private originals. No raw Wix publication media was acquired. HEAD metadata was collected for 79 distinct discovered Wix media URLs. Rows whose original dimensions are unavailable keep that field open.

The 79 unique Wix files total about 199 MB as reported by the source. The largest known source is a 23.6 MB GIF. Prioritize testing large GIFs as efficient muted video loops with still posters, preserving timing, visible content, interaction, reduced-motion and transparency where applicable. Reuse identical files across placements, use Astro Image/Sharp for responsive derivatives, cap derivative widths by useful display size and avoid rehosting YouTube. No audited source approaches 100 MB. Recheck per-file repository limits and published directory size after approval and before importing any new binaries.

Budget estimate, pending asset clearance and actual encodes: roughly 35–95 MB incremental (25–65 MB still derivatives and posters, 10–30 MB optimized animation), for roughly 301–361 MB total. The 300 MB preferred target leaves about 34.2 MB headroom. Treat 300–500 MB as acceptable, 500–750 MB as a review gate, 750 MB and up as requiring an optimization plan, and 1 GB as the published-site ceiling. If animation cannot be optimized at acceptable quality, keeping every discovered source at its original size alone would take total output near 465 MB before derivative overhead. These figures omit unresolved players and are planning estimates.

## Implementation and acceptance

1. **6.1** Owner reviews the plan and clears specific media separately. Resolve the holds below.
2. **6.2** Build shared primitives and validate them with representative Neon Flash, Tigercat and Other compositions and an isolated video fixture.
3. **6.3–6.5** Implement professional pages, standard side projects and Other in one coordinated cycle after representative review. Reuse the gallery/player components and application-specific options.
4. **6.6** Finish central navigation, the legacy alias, and the Home/Game internal link switch once all destinations resolve.
5. **6.7** Run full validation and owner review. Keep all 87 accepted behaviors. Require strict checks, clean library-independent build, route checks, zero overflow at the established width set, four-width visual review, and per-route CLS and startup/deferred media measurement. Use 0.1 startup CLS as an upper reference. Require no startup playback requests and record HTML/JS/CSS, transferred images, opt-in playback, production total and largest files.

Add focused automated checks for unique registry IDs and routes, valid static destinations, both wraps, reciprocal links and a reordered fixture. Check direct, legacy, refresh and Back/Forward behavior, retained Home/Game listing order, exact Done List count and order, balanced multi-columns and single-column fallback, long unbroken items containing their marker, gallery boundaries, explicit player activation, selection, rapid navigation, teardown, error recovery, keyboard and reduced-motion behavior, focus restoration and no-JavaScript direct links. Manual review covers exact source and project copy, crops, typography and spacing, gallery and mini-project flow, actual YouTube playback and cue timing, and empty or optional sections.

### Decisions and unresolved evidence

- Approve the proposed spacing system, representative-page checkpoint, video controls and legacy static alias. Confirm any desired difference from bounded gallery navigation.
- Clear individual asset IDs and placements. Confirm private identity or authorize the exact Wix export when a filename match remains uncertain. In particular review professional simulator photos, borrowed artwork or posters, and the Wix-supplied Other joystick image.
- The standalone gameplay player sources for Neon Break, Dummy Insomnia and Yell Out For Survival did not resolve in the captured Chromium sessions. Those regions have visible headings and empty or lazy media containers. Provide verified video IDs, authorized equivalents or an explicit omission decision before publishing those modules. No replacement is inferred.
- The visible Scotty site label targets the Traffic Jam itch.io page, and Other's first visible UbisoftNEXT2023 link targets the UnityOpenEndedKidGame repository. Approve using the visible URLs as corrections. The Yell Out For Survival itch.io slug looks unusual and remains a verification item. Keep wider link reliability and safety auditing in Milestone 8.
- Original full player playback and thumbnail activation behavior require a focused comparison during fixture review. Dedicated phone and tablet redesign remains deferred. The original intermittent JavaScript-disabled Contact offset cause remains unconfirmed, with the accepted assertion preserved.

## Owner approval and Milestone 6.2 representative implementation

The owner approved the initial architecture, shared spacing, circular order, representative checkpoint and static legacy alias. The owner cleared verified media for the audited placements, including the professional project media. This clearance covers equivalent verified sources and exact Wix exports for those placements. Additional placements, uncertain matches and new rights concerns still require review.

### Corrected destinations and playback sources

- Scotty official website is [scotty.game](https://www.scotty.game/). The approved value is covered by a registry regression. The rendered anchor now uses the approved destination on /scotty/.
- Other's first repository label and actual target now agree. [UbisoftNEXT2023](https://github.com/IanW000/UbisoftNEXT2023)
- Restore the standalone gameplay sections with [Neon Break](https://www.youtube.com/watch?v=aTfgXNHmhX8), [Dummy Insomnia](https://www.youtube.com/watch?v=Q2oCWBzJa80) and [Yell Out For Survival](https://www.youtube.com/watch?v=fqcF2I2a-cc) when those pages enter scope.
- All 20 Milestone 6 YouTube placements activate from the beginning. Use bare video IDs for embeds and normalized watch URLs in native links. Remove previously audited Neon Flash and DreadArmilla cues from implementation data. The existing shared milestone-5 start capability remains available for accepted placements.
- DreadArmilla's duplicate or missing source numbering and “Phrase” labels are held for later owner copy review. Preserve the original task text and ordering.

### Representative scope and intentional differences

The local preview routes are Neon Flash, Tigercat Simulator and Other, along with the project video verification fixture and the static Other alias. Native project navigation is generated from the full registry. A neighbor whose local route is absent temporarily resolves to its verified Wix route. Home/Game destination switching remains in 6.6.

Neon Flash uses a stable poster, eight right-rail thumbnails, bounded navigation, explicit inline Play, and the existing fullscreen viewer and metadata. The fullscreen trigger clears inline playback. The shared playback control omits the offset when none is specified and retains prior offsets elsewhere. Other's independent demo sections stop a previously active inline player before mounting the next one. The professional photo strip shows side-by-side screenshots of differing widths and reuses the shared lightbox. The static alias renders an HTML page with canonical metadata, meta refresh and a native link.

The review ledger now holds 99 records after consolidating 12 duplicate image/poster audit records and adding the three confirmed videos. Alternate poster observations remain marked as video-only. The three pages use 23 exact Wix originals staged outside Git. Five screenshot GIFs publish a static preview and an explicit muted loop in the viewer. Local comparison retained frame counts and duration to within 0.001s, with SSIM 0.976–0.994 after equivalent colorspace conversion. GIF sources totaled 31,287,580 bytes, and the MP4 loops total 6,018,009 bytes. Individual measurements are in the ignored `animation-comparison.json` and the publication derivative ledger in `representative-integration.json`.

Bulk reconstruction remains gated on representative acceptance.

The owner accepted the Milestone 6.2 representative pages and shared refinements, including the documented resolution limits and narrower gallery approximations. Milestone 6.2 closure and starting Milestone 6.3 remain separate. The owner subsequently approved the Home Tigercat thumbnail and committed 6.2 as d4abeee.

### Milestones 6.5 and 6.6 closure

Other required verification rather than reconstruction. Home and Game now
generate their canonical project links from the registry, and the temporary
Wix fallback has been removed. The static Other compatibility page still uses
an HTML refresh and a native fallback anchor. See [route inventory](SITE_MAP.md)
and [acceptance criteria](ACCEPTANCE_CRITERIA.md) for verification.

The owner accepted the combined implementation and all refinements, including
shared playback and spacing, fluid UI/UX, and the natural Contact scroll
boundary. Milestone 6.7 awaits separate authorization.
