# Acceptance criteria

Record date, command or review method, result and evidence. Use the [requirements](FUNCTIONAL_REQUIREMENTS.md) for exact scope and [project status](PROJECT_STATUS.md) for current evidence.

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
