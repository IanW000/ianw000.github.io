# Acceptance criteria

Record date, command or review method, result and evidence. Use the [requirements](FUNCTIONAL_REQUIREMENTS.md) for exact scope and [project status](PROJECT_STATUS.md) for current evidence.

## Initial release browser acceptance

| Priority | Browser | Initial release expectation |
|---|---|---|
| P0 | Desktop Chrome and Microsoft Edge | Full functionality. |
| P1 | Desktop Firefox and Brave | Core functionality, including access to content and navigation, core gallery and video interactions, and the Home hero and poster fallback. |
| P2 | macOS Safari | Best effort. Prefer readable content, basic navigation and a visible Home poster. Comprehensive Safari compatibility is not release-blocking. |
| P3 | iOS Safari and other mobile browsers | Deferred. |

Do not infer a passing browser verdict from related engine coverage. The
[Milestone 9.2 hero integration plan](MILESTONE_9_2_HERO_INTEGRATION_PLAN.md)
records the partial Safari evidence and the remaining verification gates.

## Milestone checks

### Milestones 9.3 and 9.4 closing acceptance

Owner acceptance and independent live checks are recorded in the
[domain and HTTPS verification report](MILESTONE_9_3_9_4_VERIFICATION.md).
Both milestones are complete at `https://www.ianwang.info/`, serving
`bc3a686`. The approved Safari and mobile scope remains in force.
### Milestone 9.5 owner acceptance

The owner accepted the [Owner Maintenance Guide](MAINTENANCE_GUIDE.md) and its final polish. Milestone 9.5 is complete. The guide covers routine edits, new projects, manual publishing, and recovery.

### Milestone 9.6 final acceptance

Review the [Project Closure record](PROJECT_CLOSURE.md) and confirm the deployed baseline, operational handoff, and accepted limitations. Milestone 7 remains intentionally deferred. Final owner acceptance of Milestone 9.6 and project closure is pending.

| Milestone | Acceptance check |
|---|---|
| 0 | Confirm goals, scope, technology, fonts and behavior with the owner. Track unresolved observations. |
| 1 | Verify the feature branch baseline, dependency install and clean lockfile install, Node baseline, dev server, type checking, static build, preview, two generated HTML documents and Chromium suite. Verify hydration, static React and Astro with JavaScript disabled, direct nested access, refresh and browser errors. Review docs, full traceability and Git changes. |
| 2 | Load approved font files and notices. Verify reusable CSS and shared layout. Pass NAV-001 through NAV-004 within the milestone scope. |
| 3 | Pass GAL-001 through GAL-003 with approved samples. Record library suitability, interaction, layout and cost evidence before adoption. |
| 4 | Pass HERO-001 through HERO-004 and HOME-001 against the audit and owner references. |
| 5 | Pass PAGE-001 through PAGE-004 and confirm anchor and related links. |
| 6 | Verify each inventoried route and pass PROJECT-001 per project against its own reference. |
| 7 | Deferred / Optional. Verify dedicated mobile and tablet layouts and receive owner approval if resumed. |
| 8 | Complete link, console, media, performance, SEO, accessibility, budget and visual checks. |
| 9 | Obtain deployment and domain approvals. Verify Actions artifact, hosted URLs, refresh and HTTPS. Obtain final acceptance and separate authorization before canceling Wix. |

## Milestone 1 owner verification

On 2026-11-30, the owner reported the following manual verification results and accepted Milestone 1 alongside the previously recorded automated validation.

| Check | Astro development server | Production preview |
|---|---|---|
| Foundation site loads | Passed | Passed |
| React counter increments | Passed | Passed |
| Navigation between foundation pages works | Passed | Passed |

## Milestone 2.2 asset and font checks

- Confirm an independent backup before relocation. Verify all 179 original paths, 670,927,574 source bytes and all SHA-256 hashes against the private CSV. Account for the CSV separately and verify Git ignores the entire library.
- Verify the approved 338 × 338 production PNG is byte-identical to the original. Inspect the logo and font specimens in Chromium. Check computed family, weight and style, actual rendered fonts, same-origin font responses and browser errors.
- Run type checks and existing and focused browser tests. Build without the private library present, check deployment output for raw source files and report its byte size separately.
- Review the synthetic display specimen against the Wix reference. Record remaining fidelity questions and leave production navigation, Contact and mobile navigation for later approval.

Milestone 2.2 passed. The owner confirmed an independent backup and accepted the logo and font specimens, including synthetic Kelly Slab. All 179 original hashes and 670,927,574 source bytes matched after relocation. The permanent logo matched its source, and the private inventory and originals are ignored. The default build, library-free snapshot build, type checks, and all four Chromium tests passed. The default output measured 486,718 bytes across 17 files and contained only the approved logo from the original collection. Exact Wix parity remains part of page reconstruction.

## Milestone 2.3 global design system checks

### Automated validation

- Both foundation routes render through BaseLayout with valid metadata and one main landmark each. The root route retains one hydrated island and the preview has zero. Each route exposes exactly eight font-face rules.
- The computed palette, desktop reference tokens, and local override passed. Adding root declarations later in the cascade leaves the section override intact. Keyboard focus is visible and the sample transition respects reduced motion.
- Chromium verified both routes at 1920 × 1080, 1440 × 900, 1280 × 720, 1024 × 768, 768 × 1024, 390 × 844 and 360 × 800. Document and body widths matched the viewport and the measured content remained within the horizontal bounds.
- Type checking, standard static build and all 14 Chromium tests passed. The default and library-free snapshot builds each produced 17 files totaling 494,075 bytes. The approved logo is the only default output matching an original source hash.

### Owner verification and acceptance

The owner accepted Milestone 2.3 after reviewing the desktop preview. The global surface and palette, approved logo, Kelly Slab regular and synthetic bold italic, Mitr and Montserrat samples, local token overrides, and full-width and constrained layouts were satisfactory. The light full-width section was accepted as an intentional demonstration of the local surface and text overrides.

Manual keyboard checks confirmed clearly distinguishable focus outlines on dark and light surfaces. The owner verified that the React counter increments and navigation works between both foundation routes. Technical responsive acceptance relies on the seven automated viewport checks above. Detailed manual mobile visual review remains deferred to the responsive navigation and page reconstruction milestones.

## Milestone 2.4 desktop header checks

### Automated validation and comparison evidence

- The standard build and type checks passed. All 23 Chromium tests passed, including all 14 existing tests and geometry at 1920 × 1080, 1440 × 900, 1280 × 720 and 1024 × 768. Verified the approved logo hash, link bounds, Mitr styles, rules, active and hover states, keyboard focus and reduced motion.
- Verified the header remains pinned through 800 px of scrolling while main retains its normal-flow offset. Backgrounds at scrollY 0, 1 and 2 and on return matched the requirements. Direct fragment loading, reload, Back and Forward were checked at nonzero scroll positions. With JavaScript disabled, keyboard links worked and the header remained navy.
- All seven previous viewport checks passed. At 768, 390 and 360 px the preview fixture contributes no space, overflow or keyboard stops. The root retained one React island and the preview retained zero.
- The library-free snapshot build passed. Default output contains 18 files and 498,268 bytes, with the approved logo as the sole original hash match.
- The local evidence in `%TEMP%/ianwang-desktop-header-2.4/` includes full screenshots, paired Wix comparisons and sampled initial frame states. Wix uses moving video behind the header and a gray-backed logo derivative. The preview uses a CSS backdrop and the approved black-backed logo PNG. Exact Home video compositing remains for reconstruction. Delayed JavaScript may briefly show the static navy fallback.

### Owner manual verification and acceptance

The owner accepted all 14 desktop checks.

| Desktop appearance | Desktop interaction |
|---|---|
| Logo size, position and corner radius | Transparent header at the top |
| Header height and bottom rule | Sticky positioning during scrolling |
| Navigation typography, size and spacing | Smooth transition to opaque navy |
| Vertical separators | Transparency restored at the top |
| Right alignment | GAME hover transitions to pink |
| Pink HOME active state | Idle white text restored after hover |
| Overall desktop proportions | Visible keyboard focus on logo and links |

The owner supplied three screenshots covering the transparent top state, opaque scrolled state and a narrower desktop width of about 1024 px. The accepted geometry, typography, colors, spacing, rules and transitions are the baseline for subsequent changes at supported desktop widths. Production route bindings, same-page Home, Contact anchor and history, and responsive navigation including the hamburger and its breakpoint remain pending.

## Milestone 2.5 navigation checks

### Automated validation

- Standard build and type checks passed. All 38 Chromium tests passed, including the 23 prior regressions. Verified five emitted HTML documents, direct access, refresh, matching destinations, active states, modifier-click and JavaScript-disabled behavior. The original Home counter remains the only hydrated island.
- Same-page Home preserved a document marker, URL, history length and counter state. Verified native Contact fragment focus, subsequent keyboard traversal, repeated activation, modified activation, reload and ABOUT at page top. Contact cleared the desktop header by 90 px and used 16 px viewport offset in the narrow fixture at the tested default font size.
- Native restoration recovered Home at 620 px and About at 440 px in cross-document tests. The fragment history test recovered the earlier 60 px About position and restored the nonzero Contact position. Native instant Contact behavior passed both motion modes.
- All five production shells passed bounds checks at all seven reference sizes. Scrolled Home header captures were pixel-identical to the accepted fixture at all four desktop reference widths on the test host. Local evidence is in `%TEMP%/ianwang-routing-2.5/`.
- The standard build produced 22 files and 508,495 bytes. The library-free snapshot build with linked installed dependencies produced 22 files and 508,496 bytes. GitHub Pages slash and fragment behavior still requires deployed verification.

### Owner manual verification and acceptance

The owner reported all 19 manual checks passed on the actual portfolio routes. The reported coverage included primary navigation and active labels, logo navigation, same-page HOME and logo activation with counter preservation, ABOUT and CONTACT navigation, Contact deep-link access and refresh, Back and Forward, and the temporary narrow wrapping navigation.

During review, the owner observed HOME remained highlighted on `/foundation-check/`. That preview intentionally passes a fixed HOME active value while its fixture links change query parameters. The owner then tested from `/`, confirmed the expected route-specific active states and navigation behavior, and accepted Milestone 2.5 without requesting changes.

Contact retains instant native fragment navigation. Smooth scrolling can be reconsidered during About reconstruction. The narrow wrapping layout remains temporary. Deployed GitHub Pages routing and cross-browser behavior remain to be verified.

## Milestone 2.7 final foundation verification

### Automated validation and evidence

- `npm.cmd run check` and `npm.cmd run build` passed. `npm.cmd run test:e2e` passed all 38 existing Chromium tests. The Home counter is the only hydrated React island.
- Current scrolled Home header captures matched the accepted 2.5 captures pixel-for-pixel at 1920 × 1080, 1440 × 900, 1280 × 720 and 1024 × 768. All five portfolio routes showed the correct current item, a transparent header at the top over the shared navy surface, and no horizontal overflow. Local fonts and logo loaded without request errors. The technical preview retains its fixed HOME fixture state. Local evidence is in `%TEMP%/ianwang-foundation-2.7/`.
- The existing narrow checks passed at 768 × 1024, 390 × 844 and 360 × 800, including keyboard traversal of the wrapping primary navigation. Routing regressions passed for direct access, refresh, logo and HOME activation, preserved counter state, native Contact focus and history, modified clicks and restoration of nonzero scroll.
- The standard build and the source snapshot without the private library each produced 22 files and 508,495 bytes. The snapshot reused the installed dependencies. The standard output matched the prior file count and byte total, and its sole match to a private original hash was the approved logo.
- No blocking defects were found in the tested environment. Dedicated mobile work, Contact animation, cross-browser and physical-device checks, deployed GitHub Pages and domain checks, and portfolio reconstruction remain outside this acceptance.

### Owner manual verification and accepted baseline

The owner passed all 17 manual checks. Reported coverage includes desktop header appearance at all four reference viewports, scroll-dependent transparency, primary links and route-specific active states, same-page HOME and logo activation with counter preservation, Contact fragment navigation and heading visibility, refresh and browser history, and narrow navigation and keyboard accessibility.

Milestone 2.7 and the desktop-first Foundation phase are complete and accepted. The baseline is 1920 × 1080, 1440 × 900, 1280 × 720 and 1024 × 768, with 38 passing Chromium regressions, 22 production output files totaling 508,495 bytes, a successful build without the private library, and no known blocking defects. Milestones 2.6 and 7 remain Deferred / Optional. Milestone 3 — Gallery Proof of Concept is next and has not started.

## Milestone 3 gallery trial

- Synthetic fixtures on `/gallery-check/` form two disjoint collections and one combined collection. No private artwork was imported. Gallery code and fixture images are referenced only by that route in the built HTML.
- Chromium verified equal-height rows, aspect ratios, ordering and container-driven reflow at all four desktop reference sizes. Server-rendered anchors opened the synthetic display source with JavaScript disabled. A modified click opened the display source in a new tab. Existing routes made zero gallery requests and retained their existing island counts. The synthetic image error test preserved navigation and Escape dismissal.
- The modal focus sequence reached Close, Next and Artwork information, then left the dialog for the document body. At 1920 × 1080, the first synthetic image box measured 840 × 1080 at y=16, placing its bottom 16 px beyond the viewport. Focus containment and complete image fit remain open. The likely geometry issue is the carousel's inset combined with the custom slide's use of the full viewer height.
- One local synthetic run measured CLS 0.031, 0, 0.099 and 0.420 at 1920, 1440, 1280 and 1024 px, respectively. The 1360 px server width estimate caused a meaningful shift at 1024. The run observed ten thumbnail requests and zero display requests before opening, then one display request on first activation. Gallery-specific output was about 37 KB JS and 7.3 KB CSS, around 13.9 KB and 1.9 KB gzip locally, excluding shared React and renderer chunks. Real-artwork quality and transfer size remain pending.
- Standard and private-library-free builds produced 47 files and 618,689 bytes. The separate synthetic Astro Image smoke build generated 480w and 960w WebP candidates and one display output. The full Chromium suite reported 44 passed and one failed, with all 38 existing tests passing. Trial evidence is outside Git at `%TEMP%/ianwang-gallery-3-trial/`.

### Corrective synthetic trial

- The lightbox now wraps Tab and Shift+Tab within the dialog via the public portal event callback. Initial modal focus, inert background, Escape, exact trigger focus, and nonzero scroll restoration passed. The information panel stayed stationary while the image changed.
- The default carousel padding and intrinsic grid sizing allowed the first portrait to exceed the viewport. Zero carousel padding, bounded grid tracks and explicit image maximums from the measured carousel rectangle now constrain the uncropped image to the 70% image area. Portrait, wide, square and landscape fixtures passed at all four desktop sizes.
- Astro and TypeScript checks passed. All 46 Chromium tests passed, including the 38 existing Foundation regressions. The Foundation fixture's narrow selector correction only changes selector specificity on that fixture. Production navigation and existing tests were preserved.
- CLS at 1920, 1440, 1280 and 1024 px respectively was 0.031, 0, 0.099 and 0.420 in the initial trial. A 1200px single estimate measured 0.184, 0.143, 0 and 0.282. Scoped space reservation measured 0.031, 0, 0.099 and 0.039 but left a 376px blank gap at 1024px. The retained multi-layout SSR measured 0 at every width in three fresh Chromium runs per width.
- Production output is 57 files and 725,354 bytes. The library-free snapshot produced 57 files and 725,353 bytes. The gallery island adds 38,945 bytes of JavaScript and 7,301 bytes of CSS, or 14,554 and 1,949 bytes gzip, excluding shared chunks.
- The final synthetic run observed 10–14 thumbnail requests and approximately 2.9–4.1 KB of thumbnail response bodies. No display image loaded before activation. Opening the first slide requested one 294-byte synthetic display image. Chromium selected the 480w and 960w candidates at device pixel ratios 1 and 2 respectively. Evidence is outside Git at `%TEMP%/ianwang-gallery-3-correction/`.
- The multi-layout preview HTML is 133,789 bytes before compression. All five portfolio routes and the foundation fixture made zero gallery requests. The only React island on those routes remains the Home counter. An additional Chromium probe verified a 0s dialog transition with reduced motion and trigger focus after Escape.
- Publication approval and real artwork quality, transfer size and CLS checks remain open. Review fine text, sharp edges, transparency, actual-size derivatives, reflow and the final row against references before accepting the milestone.

### Real artwork validation

- The owner approved optimized derivatives of ten works. `/gallery-check/` uses the two independent collections and the combined collection. `/gallery-check/synthetic/` preserves deterministic descriptions, the controlled image failure and the existing eight gallery checks. Artwork descriptions remain absent.
- The combined gallery measured 20px horizontal gutters, square corners and full-width final rows at all four desktop sizes. At widths 1920, 1440, 1280 and 1024 the row counts were respectively 5/5, 4/3/3, 4/3/3 and 3/3/2/2. Final-row heights were 206, 253, 222 and 273px. These are PoC results with the approved ten works. The sampled Wix gallery used different artwork and groupings.
- Static build and strict checks passed. All 50 Chromium tests passed, including all 38 Foundation and eight synthetic gallery tests. The four added tests check real-image geometry, reflow, all ten slides within the 70% image region, fixed metadata placement, both Tab directions, the inert background, Escape, exact trigger focus and nonzero scroll restoration. A separate probe verified reduced motion and zero gallery requests on the five portfolio routes and foundation fixture. Home retains its one island.
- In three fresh Chromium contexts per viewport at DPR 1, startup CLS was 0 in all 12 runs. At desktop widths 1920, 1440, 1280 and 1024, initial requests were 10, 14, 13 and 12 thumbnails, with response bodies of 232,916, 373,586, 336,814 and 369,470 bytes respectively. Each URL was fetched once per run. Extra requests are alternate candidates for artworks repeated at different rendered widths. Cairdrop selected the 480w candidate at DPR 1 and 960w at DPR 2. Opening the first slide made one 95,586-byte display request after zero display requests during startup. These body counts exclude headers.
- Real-artwork preview HTML measured 147,270 bytes uncompressed. Gallery JS was 39,055 bytes raw and 14,587 gzip. Gallery CSS was 7,250 bytes raw and 1,921 gzip, excluding shared chunks. The standard build was 88 files and 4,562,474 bytes. The build without the private library was 88 files and 4,562,477 bytes.
- Evidence is outside Git at `%TEMP%/ianwang-gallery-3-artwork/`. Review final rows, small UI text, sharp edges, accurate colors and pepper transparency. Wix edge-navigation behavior remains unverified. The PoC disables previous and next at collection boundaries. Wix mixed arrangements are deferred to page reconstruction.

### Visual correction and re-acceptance

- At 1920, 1440, 1280 and 1024px, all ten approved artworks fit within the reduced image area, with controls occupying separate approximately 72px gutters. Verify 52px hit targets, thin 26px chevrons and no movement of the artwork bounds when a control is disabled. Confirm outlines remain visible on keyboard targets.
- Verify the 300ms crossfade after image decoding or an error, with stationary opaque-backed stages and metadata switching when the incoming stage starts to appear. Verify rapid button and keyboard navigation, loading and error behavior, background lock, and exact trigger and scroll restoration.
- Verify each gallery item fades in over 500ms on viewport entry, remains visible during partial exit, and resets only after completely leaving the viewport. Verify re-entry, reduced motion, visible keyboard focus and fully visible static artwork. Visible artwork at hydration stays visible to avoid a flash.
- Strict checking, production build and all 53 Chromium checks passed. The private-library-independent build also passed. Local checks confirmed existing portfolio routes preserved their island counts and made zero gallery requests. Captures and the motion recording are outside Git at `%TEMP%/ianwang-gallery-3-motion/`.
- Startup CLS was 0 in all 12 fresh Chromium runs across the four desktop viewports. Thumbnail counts and response-body bytes matched the real-artwork baseline. The first slide still made a single 95,586-byte display request after zero display requests during startup. Gallery-specific payloads were 15,158 bytes gzip for JavaScript and 2,237 bytes gzip for CSS, excluding shared chunks.
- Milestone 4 will verify continuous Home game-preview dimming in both scroll directions, its stable appearance while stopped, restoration at full visibility, and unchanged artwork bounds. Compare the fade over navy against the recorded Traffic Jam samples and easing. Check initial and restored scroll, resize, reduced motion and JavaScript-disabled rendering.

### Final crossfade validation

- The owner completed final visual review on December 1, 2026 and accepted the crossfade, gallery functionality, artwork quality, layout, navigation controls, repeatable gallery reveal, and lightbox interactions. Milestone 3 is complete.
- The approved transition uses a configurable 300ms ease-in-out crossfade between two stationary navy-backed stages. The outgoing stage remains visible until decode or error readiness. Metadata updates at crossfade start. Rapid navigation completes the active transition and then shows the latest requested slide. Reduced motion switches immediately.
- All 55 Chromium tests passed, preserving the 53 previous checks. The transition checks cover overlapping opaque-backed stages, preserved image position, transparent portrait and wide artwork in both directions, error and slow-load recovery, superseded requests, final metadata and reduced motion. Desktop geometry remains verified at all four reference sizes.
- CLS was 0 in all 12 startup runs. Thumbnail and first-slide display network behavior matched the previous measurements. The standard output is 88 files and 4,566,596 bytes. The private-library-independent output is 88 files and 4,566,598 bytes. The local evidence recording is `%TEMP%/ianwang-gallery-3-crossfade/lightbox-crossfade.webm`.

## Desktop-first initial release

- Milestone 2.7 verifies the accepted desktop foundation, navigation, routing, keyboard accessibility and reduced motion at 1920, 1440, 1280 and 1024 px. Retain the existing seven-viewport regressions, including narrow checks for wrapping navigation and overflow.
- For initial release, verify reconstructed desktop content, justified gallery reflow with preserved image proportions, fullscreen lightbox functionality, optimized assets, and production reliability. Complete the approved GitHub Pages and domain checks in Milestone 9.
- Dedicated mobile navigation (2.6), mobile and tablet design (7), and mobile-specific visual parity and UX checks are deferred and do not gate the initial release. This applies to mobile-only portions of NAV-004, HERO-004, GAL-002 and RESPONSIVE-001 below.

## Named requirements

| ID | Observable evidence |
|---|---|
| NAV-001 | Capture top, scrolled and returned Home states, internal-page states, active styles and fixed visibility. Compare computed colors, stacking and transitions with audit evidence. |
| NAV-002 | Click logo from another page, from scrolled Home, and at Home top. Assert scroll position and exercise Back and Forward. |
| NAV-003 | Open About and Contact from multiple pages, including direct contact fragment. Confirm heading visibility below nav and exact approved destination. |
| NAV-004 | Obtain approval for mobile design. Open, navigate and close by pointer and keyboard and verify menu fits. |
| HERO-001 | Compare copy, title styling, layering, readability and composition with desktop reference. |
| HERO-002 | Observe a new tab and direct PDF response, no forced attachment and original tab intact. Review link attributes and stable path. |
| HERO-003 | Verify both project cards and follow each of their three independent targets. Change data in a local check to demonstrate component reuse. |
| HERO-004 | Verify source provenance, poster before playback, desktop loop, mute, inline attributes, reduced-motion behavior, and mobile crop and loading. |
| HOME-001 | Compare all audited sections, ordering, links, content, animations and footer with evidence. |
| GAL-001 | At several widths observe changing rows, aspect ratios and order. Compare measured spacing, corners and final rows and open an item in each independent gallery. |
| GAL-002 | Compare desktop split with reference and validate mobile stacking, image fit, correct index, metadata changes, no-description state, boundaries, controls, keyboard, focus trap, swipe, scroll lock, and scroll/focus restoration. |
| GAL-003 | Check typed metadata, ID uniqueness within collections, optional descriptions, meaningful alt text, dimensions and shared sources. |
| PAGE-001 | Compare ordered project inventory and categories with Wix and visit every detail link. |
| PAGE-002 | Compare both artwork groups, metadata, order and usable image detail. Exercise shared gallery. |
| PAGE-003 | Compare mobile app and game UI sections and validate gallery and related destination links. |
| PAGE-004 | Compare About and Contact text with approved source and verify navigation and section placement. |
| PROJECT-001 | Open each audited detail route directly and compare its sections, media, links and individual composition with the reference. |
| RESPONSIVE-001 | At all proposed design viewports check horizontal overflow, menu, hero, gallery, touch controls and project layouts. Record owner approval. |

## Cross-cutting checks

- Compare all original and migrated paths and external URLs against the site map. Test deployed direct requests, refresh, slash behavior, browser history and fragments. Obtain approval for compatibility exceptions.
- Verify self-hosted WOFF2 where practical, approved font families and license notices. Inspect computed typography, palette and layout tokens against visual references.
- Reconcile published files with the approved asset manifest. Check derivatives for image quality and correct dimensions, duplicate use, stable names, representative responsive requests, approved posters and absence of raw or confidential files. Verify responsive YouTube embeds, aspect ratio, playback and deferred loading behavior.
- Measure deployment output independently of Git and source sizes. Apply the preferred and acceptable budgets, optimization warning and mandatory review thresholds. Block deployment at or above 1 GB.
- Record baselines and measurable performance targets after inventory. Check lazy assets, dimensions, deferred media, necessary client scripts, loading and responsive sizing. Check semantics, alternative text, visible focus, keyboard, menu/dialog accessibility and reduced motion.
- Run Playwright navigation, media, gallery and interaction tests and check for missing local assets, broken links and browser errors. Capture Wix and migrated responsive references and control dynamic video during screenshots. Obtain owner visual sign-off.
- Review Git history and diff for unauthorized actions, secrets, generated output and assets. Verify approval records for design decisions, Git publication, deployment, DNS and Wix cancellation.

## Milestone 4.1 Home publication checkpoint

- [x] Record the eight owner-approved technical decisions and locate the saved four-width Wix audit.
- [x] Reconcile the proposed Home source list and prepare the private review package under `asset-library/home-asset-review/`.
- [x] Receive explicit publication approval for the proposed assets and authorization to begin Gate B.
- [x] Complete Home integration, automated checks, performance measurements, and visual comparison captures.
- [x] Complete final manual Home visual and functional acceptance.

### Milestone 4 manual review

1. Check Home against the four Wix reference widths. Confirm hero crop, title, intro, résumé appearance, featured tile order, game section spacing, preview crops and footer composition.
2. Confirm autoplay, loop, reduced-motion poster, the unchanged résumé PDF in a separate tab, and retained playback when HOME or the logo is activated from Home.
3. Confirm all featured and game links, both local index controls, the reversible navy opacity fade and keyboard Back to Top.
4. Check the 15 gallery artworks in order, stacked groups, repeatable reveal, crossfade, keyboard navigation, focus return and edge controls.
5. Review the reported crop, typography and control differences and give final visual and functional acceptance.

### Milestone 4.6 automated and performance evidence

Strict Astro and TypeScript checks passed. The full Chromium suite exited 0 with 69 passing tests, comprising the 55 baseline tests and 14 Home tests. The seven desktop and narrow regression viewports have no horizontal overflow. The new tests verify video and poster fallbacks, the résumé response and new-tab request, same-document video continuity, all project destinations, in-bounds featured tiles, scroll samples and restored opacity, mixed layouts, one 15-item lightbox, responsive thumbnails, footer links, keyboard Back to Top and no-script behavior. Full Chromium separately committed the new résumé tab to `/resume.pdf` using its PDF viewer.

| Viewport | Startup CLS | Poster B | Other initial image requests / B | Initial video body B | Later image requests / B |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1920 × 1080 | 0.000535 | 259,328 | 7 / 531,372 | 11,599,872 | 21 / 1,190,251 |
| 1440 × 900 | 0.000842 | 175,654 | 6 / 345,230 | 11,403,264 | 21 / 1,062,099 |
| 1280 × 720 | 0.001175 | 175,654 | 6 / 229,686 | 10,813,440 | 21 / 905,795 |
| 1024 × 768 | 0.001351 | 99,924 | 6 / 229,686 | 10,813,440 | 21 / 794,089 |

One fresh Chromium context per size was measured against local production preview. Startup was sampled one second after playback and font readiness. Body-byte counts omit HTTP overhead. Video bytes are the bytes received by that point on localhost, measured independently via the DevTools network events. The full video is 21,614,261 B. The other initial image totals can include lazy game previews the browser prefetched. Later image data were sampled after scrolling the full page without opening the lightbox.

The uncompressed Home HTML is 91,542 B. The gallery island SSR markup and serialized props account for 60,276 B. Inline scripts account for 7,718 B across the document. Initial external CSS bodies total 4,966 B and fonts total 95,868 B. External JavaScript first loaded near the gallery and totaled 85,766 B on scroll. Home has one gallery hydration boundary. Other Home interactions use native scripts. A fresh Game preview requested its shared logo and fonts and reported zero islands. The secondary build files have no Home media references.

Startup CLS remained below 0.002 at every size and below the 0.1 reference. The accepted Milestone 3 gallery baseline measured zero CLS in its separate fixture. The Home build emitted 185 files totaling 54,096,433 B, up 97 files and 49,529,837 B from the accepted Milestone 3 output. The source snapshot with linked installed dependencies and no private library emitted 185 files totaling 54,096,430 B. The three-byte difference is in generated build output. The local comparison and measurement artifacts are under `asset-library/home-validation/`.

### Final Hero refinement verification

Strict checks and production build passed. The focused Home suite passed 21 tests and the full Chromium suite passed 76 tests, preserving the 69 prior tests. The production build emitted 185 files and 54,097,030 bytes. The deployed-output MP4 matches the approved input byte-for-byte.

| Viewport | Video height | Hero height | Change from 1140px | Thumbnail overlap |
| --- | ---: | ---: | ---: | ---: |
| 1920 × 1080 | 1080px | 1110px | −30px | 112px |
| 1440 × 900 | 810px | 840px | −300px | 112px |
| 1280 × 720 | 720px | 726px | −414px | 136px |
| 1024 × 768 | 576px | 717px | −423px | 1px |
| 2560 × 1440 | 1440px | 1470px | +330px | 112px |
| 3440 × 1440 | 1935px | 1965px | +825px | 112px |

Measurements are rounded to the nearest CSS pixel. The Hero height excludes the 109px header. At 1280px the extra overlap accommodates the wrapped Tigercat title. At 1024px the featured group clears RESUME by 20px and the titles and controls sit below the video. At the other checked widths, the project titles end 7–31px above the media boundary and the controls begin 17–41px below it. Subsequent sections retain their dimensions and spacing relative to Game Development. Browser checks cover the matching video and poster geometry, link containment, no horizontal overflow and stable placement through playback startup. The owner completed final visual and functional acceptance of Milestones 4.1–4.6. Acceptance includes the uncropped 16:9 video and poster, featured overlap, the 1024px layout exception, the taller Hero at wider viewports, game sections and scroll-linked navy fade, the mixed gallery and lightbox, and the footer and navigation.

### Milestone 5 draft verification

The pending-clearance build passed strict Astro/TypeScript checks and all 83 Chromium tests. The seven added tests cover Game inventory, Graphic grouping and carousel controls, UI/UX fit and startup media requests, About's fragment/footer behavior, and the isolated video lifecycle and failure fixture. Baseline Contact checks still assert URL, offset, history, active navigation, focus and narrow behavior. The expected accessible headings, next tabbable control, and hydration counts now reflect the reconstructed routes.

The standard build emitted 213 files and 77,061,225 bytes. A production build without the private asset library emitted 213 files and 77,061,223 bytes. Startup CLS was at most 0.00638 across four routes and four desktop widths. No startup MP4 or YouTube requests were observed. See the ignored `asset-library/milestone-5-validation/REPORT.md` for comparisons, route-level bytes and the manual acceptance checklist. Final media validation depends on publication clearance and final owner acceptance.

### Milestone 5 approved-media validation

The initial asset-integrated build passed strict checks and 85 Chromium tests, including the actual EasyLife stream and Maxverse embed cue. Chrome played all five local MP4s after explicit activation. Across four routes at four desktop sizes, startup CLS peaked at 0.002106 and no playback media was requested during startup.

After the owner cleared the four additional Graphic photographs, the complete 29-item Side Projects collection passed four-width verification. Each restored tile decoded and matched its audited box within 1 CSS pixel. A focused Chromium test covers order, next and previous navigation, the collection endpoint and focus return. A browser probe verified repeatable scroll reveal and stationary crossfade from the portrait to the following landscape photograph. Graphic startup CLS was at most 0.000458, with no horizontal overflow or startup video requests at any of the four widths.

Strict checks passed and all 86 Chromium tests passed on the final production preview. An alternate preview run failed the unchanged JavaScript-disabled Contact anchor offset assertion. The full final run also passed that assertion without source or test changes. The production build emitted 465 files totaling 265,813,858 bytes. The independent build without the private asset library also succeeded with 465 files totaling 265,813,856 bytes. The comparison grid, transfer measurements and manual checklist are in the ignored `asset-library/milestone-5-validation/FINAL-REPORT.md` package. Final owner acceptance remains pending.

## About refinement verification

The Education, Work and Skills headings share one measured row, and Contact labels share a baseline at 1920 × 1080, 1440 × 900, 1280 × 720 and 1024 × 768. All four widths fit without horizontal scrolling. Strict Astro and TypeScript checks, the production build, and 87 Chromium tests passed. Production emitted 463 files totaling 265,816,056 bytes. The separate build without the private library emitted 463 files totaling 265,816,054 bytes.

An intermediate JavaScript-disabled suite run measured a 102px Contact gap instead of 90px. The failure log is retained. Grid content previously grew beyond the audited row reserve, which could move the fragment target as text wrapped. After recalibrating the reserve, diagnostic runs with ordinary, delayed and blocked font requests held the 1280px document heading at y=2898 and the native gap at 90px, with both link activation and direct entry. The cause of the older 135px observation remains unconfirmed. Native fragment markup, navigation and history behavior are preserved. See the ignored `asset-library/milestone-5-validation/about-refinement/REPORT.md` for the four-width screenshots and measurements.

### Final Contact micro-refinement

The owner approved Arial Italic as the final Contact typeface and closed Bree acquisition. At all four desktop reference sizes, Chromium verified `#4F4F4F` on all three labels and an 8px upward shift of the phone icon. The label baselines and the other icon boxes matched the prior build. The email retained its mailto destination, no resting underline and a visible focus outline. Strict checks, the production build and all 87 Chromium tests passed. The build emitted 463 files totaling 265,816,062 bytes. See the ignored `asset-library/milestone-5-validation/about-refinement/` directory for the screenshots and measurements.

### Milestone 5 final owner acceptance

The owner accepted Game, Graphic with all 29 Side Projects artworks, UI/UX including mixed-media playback, and About. Acceptance includes the Education, Work and Skills grid and typography, Contact card typography and colors, icon sizing and alignment, the final label color and phone icon shift, permanent Arial Italic, the OYA destination correction, and the removal of the obsolete Taoyou link. Milestone 5 is complete. The original intermittent JavaScript-disabled Contact offset remains documented above with its root cause unconfirmed.

### Milestone 6.2 representative verification

Strict Astro and TypeScript checks passed. All 92 Chromium tests passed, preserving the 87 accepted behaviors. The production build emitted 538 files totaling 276,743,676 bytes. The clean source snapshot without the private asset library emitted 538 files totaling 276,743,672 bytes. The three preview pages fit at all four desktop widths and at 768, 390 and 360px. The highest startup CLS across the 12 desktop runs was 0.015015. The performance probe recorded no YouTube or local MP4 requests during startup or scroll-through. Playback is activated explicitly.

Review the ignored `asset-library/milestone-6-review/REPRESENTATIVE-REPORT.md` for the four-width screenshots, network measurements, fixture evidence and owner acceptance checklist. Representative acceptance is pending.

All 20 normalized YouTube IDs returned HTTP 200 and played from the beginning in a temporary Chromium embed probe. Four activations through the actual representative UI, including both previously timestamped Neon Flash clips, also played from the beginning. The remaining project routes were outside the representative implementation scope.

### Milestone 6.2 visual refinement verification

The representative review requested full-width section bands, icon-only playback, simplified video previews, Home-style directional project navigation, clearer Neon Flash artwork and an automatically looping professional carousel. The accepted Done List internals remain unchanged. Strict Astro and TypeScript checks, the production build, and all 95 Chromium tests passed. The refined build contains 554 files totaling 283,814,789 bytes. A clean build without the private asset library emitted 554 files totaling 283,814,782 bytes. All 12 four-width measurements fit, with 0.011224 peak startup CLS and no startup or scroll-through playback requests. See the ignored representative report for comparisons and media evidence. Owner re-acceptance remains pending.

### Milestone 6.2 final visual and animated-media verification

Strict checks and all 98 Chromium tests passed. The production build emitted 554 files totaling 283,838,687 bytes. The library-independent build emitted 554 files totaling 283,838,685 bytes. All three representatives fit the four desktop references, the 2560px diagnostic and the existing narrow safeguards. At desktop widths, Done List text and introduction text aligned to within 0.02px on the right. Arrow crops confirmed mirrored cream outlines and pink strokes, with pixel-identical Home artwork before and after at 1440px. The measured automatic gallery traffic was five animation requests when scrolling the Neon Flash gallery into view. No manual video or YouTube request occurred before activation. Peak startup CLS was 0.015260. See the ignored representative report for measurements and screenshots. Final owner acceptance remains pending.

### Milestone 6.2 representative acceptance

The owner accepted all three representative pages and their shared visual and media behavior. This includes the 56-task Done List, all four Other mini-projects and the legacy alias. The narrower Neon Flash approximations and the source-limited animation detail are accepted. The scoped Home Tigercat thumbnail correction was subsequently owner-accepted.

The Home thumbnail correction passed strict checks, all 99 Chromium tests and the four desktop reference widths plus 2560px. The production and library-independent builds each emitted 555 files totaling 283,877,826 bytes. Measured Hero and card geometry matched the accepted baseline. The owner subsequently approved the corrected Tigercat framing and closed Milestone 6.2.

### Milestone 6.3 Scotty verification

Scotty passed the four desktop widths plus narrow safeguards at 768, 390 and 360px. The introduction divider remained centered and the three screenshots retained the audited 540px desktop height and aspect-aware widths. The real rendered link uses `https://www.scotty.game/`, which separately returned HTTP 200. Both neighboring projects resolve locally. Chromium verified extension-free carousel titles in Wix order, shared lightbox keyboard navigation and focus return, and the corrected link. The carousel moved at about 50.7px/s and remained still under hover. Peak startup CLS was 0.004912 and no playback requests occurred. Strict checks, 101 Chromium tests and both builds passed. The owner accepted this implementation.

The owner accepted Scotty's visual and functional checks. The final shared introduction color change was verified across four routes at all four desktop widths. Intro geometry, typography sizes, headings and links remained unchanged, with ordinary intro text at `#CCCCCC`. Strict checks, all 102 Chromium tests and the 566-file production build at 284,433,625 bytes passed. The owner approved the permanent shared convention of ordinary `#CCCCCC` introduction text and bold `#F6F3ED` subsection headings. Milestone 6.3 is complete. The successful pre-refinement private-library-independent build remains applicable because the last production change was a color-only CSS declaration. The 1280px Wix reference remains incomplete because of gallery virtualization.

### Milestone 6.4 side-project verification

All six side-project routes fit at 1920 × 1080, 1440 × 900, 1280 × 720 and
1024 × 768. Each of the 24 browser checks measured a centered introduction divider
and zero horizontal overflow. A separate narrow probe verified all six routes
at 768, 390 and 360px.
Gallery evidence records all measured positions, responsive sources and order.
The peak startup CLS was 0.018641. No manual playback requests occurred during
startup or scroll-through. The automatic gallery loops loaded when visible.

All eight new YouTube placements played through the rendered controls with
HTTP 200 responses and advancing playback within 0.026 seconds of the media
start. Native links have no offset, and opening a second player replaces the
first. The registry generates reciprocal local navigation across all ten
detail pages, including wraparound. DreadArmilla retains the audited 77 tasks
and numbering, and the shared lightbox plays its animated artwork silently
without controls and restores focus on close.

Strict checks and all 110 Chromium tests passed. The production build emitted
867 files totaling 342,274,257 bytes. A source snapshot without the private
library emitted 867 files totaling 342,274,245 bytes. The ignored
`asset-library/milestone-6-review/SIDE-PROJECTS-REPORT.md` contains the 24
comparisons, per-route transfer measurements and manual checklist.

### Milestone 6.4 native playback refinement

The owner accepted DreadArmilla, Neon Break, Dummy Insomnia, Toy Mania,
Traffic Jam, Yell Out For Survival, the full ten-project navigation ring, and
the site-wide playback refinement. Native YouTube controls, including
platform-provided overlays and links, are accepted as the final design.
Milestone 6.4 is closed. Focused Chromium checks passed
33 tests, and the full suite passed all 110. The keyboard and native-control
probe verified EasyLife activation, pause and resume, teardown on close, and
focus restoration. Strict checks passed and the production build emitted 867
files totaling 342,273,337 bytes. The final private-library-independent build
emitted 867 files totaling 342,273,335 bytes. Before-and-after evidence is in the ignored
`asset-library/milestone-6-review/PLAYBACK-REFINEMENT.md`.

### Milestones 6.5 and 6.6 project routing

Other retains its four audited mini-projects in order, all four repository
links, and all four offset-free video IDs. The existing static
`/copy-of-scotty/` page resolves to `/other/` with JavaScript disabled and
retains canonical metadata, a native fallback anchor, and HTML refresh.

The production HTML audit verified 18 canonical Home anchors, ten Game
anchors, ten detail pages, and all twenty reciprocal detail navigation
links. Chromium verified GAME as active, same-tab navigation, modified-click
navigation, reload, Back and Forward, and the Other alias. Home and Game
geometry and crop values matched the committed preview at 1920 × 1080,
1440 × 900, 1280 × 720, 1024 × 768, and 390 × 844 after images decoded.

Strict Astro and TypeScript checks, both focused routing tests, and all 112
Chromium regression tests passed. The standard build emitted 867
files totaling 342,272,684 bytes. The build without the private asset library
emitted 867 files totaling 342,272,675 bytes. This build was the routing checkpoint.

### Final integration refinements for Milestones 6.5 and 6.6

The owner accepted project routing. The shared footer now supplies the updated
LinkedIn profile, Graphic reuses the Neon Flash inline video gallery, and the
UI/UX showcases are centered. The Mobile App UI has equal columns, a 40px
gutter, and a 48px gap to GAME UI across all five desktop checks. The Game UI
mixed composition and lightbox remain intact. No overflow was found at the
checked desktop or 390px widths. All 115 Chromium tests and strict checks
passed. Production emitted 859 files totaling 341,863,437 bytes. The owner subsequently accepted these refinements.

### Owner corrections to final integration

The old development process returned a Graphic SSR import error. The same
stylesheet loaded in a fresh process before any source changes. Direct entry,
cache-disabled reload and Home navigation passed on the restarted
`http://localhost:4321` preview. Maxverse played live at 48 seconds.

Both UI/UX galleries now fill the available width with 40px desktop insets.
Checks at 1024, 1280, 1440, 1920, 2560 and 3440px measured equal app columns,
a 40px app gutter, and a 48px gap to GAME UI without overflow. The 390px
layout retains stacked app cards. Neon Flash preview geometry matched the
baseline. Strict checks, 29 focused tests, and all 116 Chromium tests passed.
The final build emitted 863 files totaling 342,341,436 bytes. The owner subsequently accepted these corrections.

### Site-wide spacing refinement

The six desktop viewports and the 390px safeguard passed rendered spacing
checks on the five main pages and all ten project routes. Desktop footer
gaps are 80px, including the UI/UX gallery, which previously had a 52px gap.
The final project section to navigation gap is also 80px. UI/UX retains its
48px section transition. A separate probe verified native Contact offsets at
all six desktop widths and 768, 390, and 360px with JavaScript disabled.

Strict checks, 22 focused tests, and all 123 Chromium regression tests passed.
Production emitted 863 files totaling 342,348,963 bytes. Before-and-after
evidence is in the ignored integration refinement report. The owner subsequently accepted the spacing.

### Final smooth navigation

The owner accepted site-wide spacing and earlier integration changes. Shared
800ms ease-in-out cubic scrolling is now in place for Home, the logo, Contact,
and Back to Top where applicable. The 48-test focused run and full 134-test
Chromium suite passed. Strict Astro and TypeScript checks passed. Production
emitted 863 files totaling 342,407,313 bytes. The browser probe started at
scroll Y=0 for intentional cross-page Contact and settled with the heading
at viewport Y=199 on desktop and Y=16 at 390px. The owner subsequently accepted smooth navigation.

### Contact natural scroll boundary

The owner accepted smooth navigation and identified extra space after the
About footer on tall viewports. The Contact-only spacer was removed. Across
four desktop reference sizes, an ultrawide size and two portrait sizes,
manual scrolling and Contact used the same document height and visible
footer geometry. The 90px desktop offset is preferred and the natural
page end takes precedence. Resizing and no-script fragments were verified.
Strict checks, 47 relevant Chromium tests, and the 863-file production
build at 342,402,793 bytes passed. The owner accepted this final correction. Milestones 6.5 and 6.6 are complete.

### Milestones 6.5 and 6.6 final acceptance

The owner accepted the combined routing implementation and all refinements.
The final post-correction production preview passed all 135 Chromium tests.
Strict Astro and TypeScript checks passed. Production emitted 863 files
totaling 342,402,793 bytes. A separate final build without the private asset
library emitted 863 files totaling 342,402,786 bytes. Milestone 6.7 awaits
separate authorization.

### Milestone 6.7 integrated verification

The 135-test Chromium suite, strict checks, and both production builds passed.
The complete route and viewport matrix passed the desktop and narrow overflow
safeguards. The owner completed the manual checklist and accepted all 15
routes, shared conventions, media behavior, and integrated navigation.
Milestones 6.1–6.7 are closed. Verification required no production source
changes. See the
[Milestone 6.7 report](MILESTONE_6_VERIFICATION.md) for metrics, limitations,
and the manual checklist.

### Milestone 8.1 owner acceptance

The owner accepted the audit and roadmap from clean commit `d42bc71` on
`feature/website-foundation`. The 46 cold-cache Chromium runs support the
local and constrained lab baseline. They do not establish real-user Web
Vitals. The accepted regression baseline remains 15 portfolio routes and 135
Chromium tests. Production inventory totals 863 files and 342,402,793 bytes.

The evidence confirms Home hero video and poster loading overlap, identifies
Graphic and UI/UX loading and hydration candidates, and implicates webfont
swap and header wrapping in DreadArmilla's 390px CLS. Six verification routes
remain in the current build. The owner approved planning for their exclusion
from public release while retaining test access. Canonical origin, metadata,
and Wix showcase continuity remain subject to their approval gates.

See the [performance baseline](MILESTONE_8_PERFORMANCE_BASELINE.md) and
[approved optimization principles](MILESTONE_8_ROADMAP.md). Milestone 8.1 is
closed.

### Milestone 8.2 owner acceptance

The owner accepted the 768px thumbnail candidate for both UI/UX galleries
and passed all manual checks for desktop and ultrawide image quality,
lightbox behavior, keyboard focus restoration, and native showcase playback.
The final verification passed strict Astro and TypeScript checks and all 137
Chromium tests. The standard build emitted 881 files and 343,132,772 bytes.
The private-library-independent build emitted 881 files and 343,132,763 bytes.
Milestone 8.2 is closed. See the [verification report](MILESTONE_8_2_VERIFICATION.md).

### Milestone 8.3 owner acceptance

The owner accepted DreadArmilla’s cold-cache loading at 390px and its
desktop appearance, tall portrait Contact navigation, gallery keyboard
interaction and focus restoration, and hero, animated artwork, and
showcase playback. An additional manual cross-browser spot check passed.
The browser used for that manual spot check was unrecorded.

DreadArmilla meets the CLS target of 0.1 or less with 0.00898 in each
normal and delayed 390px run, down from a maximum of 0.22077. The
fully loaded appearance and Milestone 8.2 thumbnail optimization are
preserved. The owner accepted the documented compatibility limits for
the desktop-first release. Milestone 8.3 is closed.
See the [verification report](MILESTONE_8_3_VERIFICATION.md).

### Milestone 8.4 owner acceptance

The owner accepted static SEO for all 15 public routes, the canonical
www origin and trailing-slash policy, the redesigned default social
card and its thumbnail readability, and all ten project cards.
The owner also accepted About's 4.86:1 contrast correction, the
native keyboard bypass, and the release and verification build
separation. Existing automatic motion and the documented motion,
media and résumé accessibility limitations are accepted for this release.
The final scan detected zero automated violations across 32 sampled states.
Strict checks, 145 Chromium tests, the focused browser checks and three
release artifact checks passed. Milestone 8.4 is closed.
See the [verification report](MILESTONE_8_4_VERIFICATION.md).

### Milestone 8.5 owner acceptance

The owner passed all manual checks and accepted both independently
published Wix Free Site links, Toy Mania legacy compatibility, the
Seneca HTTPS destination, the CairDrop label, and separate Visualhawk
employer and Scotty project destinations. The 15-route Wix-blocked
audit and nine interaction checks recorded 513 local requests with no
Wix attempts. All 24 unique YouTube videos played across the inventory
of 25 placements, and Maxverse retained its 48-second cue.

The final release contains 838 files totaling 342,374,723 bytes. Both
aliases remain outside the 15-route sitemap. Strict checks and targeted
verification passed. Milestone 8.5 is closed. Documented media,
motion and third-party limits and deployment follow-ups carry forward.
See the [verification report](MILESTONE_8_5_VERIFICATION.md).

### Milestone 8.6 release acceptance

The owner passed the final manual checks for the Home hero and navigation,
project navigation, galleries and keyboard interactions, video playback
and switching, Contact navigation and portrait layout, and résumé PDF
access. Milestone 8.6 and all of Milestone 8 are complete and
owner-accepted. The [verification report](MILESTONE_8_6_VERIFICATION.md)
records the accepted release candidate, GO recommendation, and
non-blocking limitations. Milestone 9 awaits separate authorization.

### Milestone 9.1 owner acceptance

The owner accepted the [deployment plan](MILESTONE_9_1_DEPLOYMENT_PLAN.md)
and [roadmap](MILESTONE_9_ROADMAP.md). GitHub Pages, main, manual Actions
dispatch, and Linux release checks are approved. Initial public verification
on the default Pages host precedes Wix-managed DNS pointing. Milestone 9.1
is closed. Milestone 9.2 awaits separate authorization, with workflow review
and manual commit before integration and dispatch. DNS preflight and
cutover retain their own approval gate in 9.3.
