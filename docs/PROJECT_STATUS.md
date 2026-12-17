# Project status

## Post-release résumé update · owner-accepted, publication pending

Home now links to the [Google Docs preview](MAINTENANCE_GUIDE.md#résumé) in the local build so saved edits can reach visitors without redeploying. This supersedes the Milestone 4 PDF destination. Keep `public/resume.pdf` as a manual fallback until removal is approved.

Strict checks, both builds, seven focused Chromium tests and six release checks passed. Signed-out Chromium loaded the preview. Button screenshots matched before and after at all four desktop widths in default, hover and keyboard-focus states.

The owner completed all manual acceptance checks and approved the Google Docs résumé integration on 2026-12-16. The owner will publish the change manually through GitHub Desktop and GitHub Actions.

## Migration record

Milestone 8.4 is complete and owner-accepted. The owner approved the
public SEO metadata, all social previews, About contrast, native
keyboard bypass, and build separation. The owner retained the existing
motion behavior and accepted the documented accessibility limitations.
Milestone 8.5, External Links and Wix Independence, is complete and
owner-accepted. The owner confirmed both independently published Wix
showcases and accepted the Toy Mania alias and the Seneca, CairDrop
and Visualhawk corrections.

Milestones 8.1–8.6 and Milestone 8, Testing & Optimization, are complete
and owner-accepted. This established the owner-accepted release candidate for deployment.
The owner accepted the [Milestone 8.6 verification](MILESTONE_8_6_VERIFICATION.md)
and the GO recommendation. [Milestone 9.1 deployment preparation](MILESTONE_9_1_DEPLOYMENT_PLAN.md)
is complete and owner-accepted. The owner has deployed the site on the
default GitHub Pages origin. [Milestone 9.2](MILESTONE_9_2_VERIFICATION.md)
is complete and owner-accepted at release `bc3a686`.
[Milestones 9.3 and 9.4](MILESTONE_9_3_9_4_VERIFICATION.md) are complete
and owner-accepted. Production is `https://www.ianwang.info/` with HTTPS
enforced. Milestone 9.5 is complete and owner-accepted, including the final polish of the [Owner Maintenance Guide](MAINTENANCE_GUIDE.md). Publishing remains manual. The [Project Closure record](PROJECT_CLOSURE.md) is ready for final Milestone 9.6 owner acceptance. Production remains at `bc3a686`. Milestone 7 remains intentionally deferred.
See the
[Milestone 8.5 report](MILESTONE_8_5_VERIFICATION.md) and the
[Milestone 8.4 report](MILESTONE_8_4_VERIFICATION.md).

## Milestone 9 media gateway review

The owner deployed the R2 gateway with the private bucket binding. Hosted
HTTP and asset integrity passed. Native macOS Safari standalone playback
appeared comparable on Pages and R2. The owner observed existing Safari
Home hero and Video Gallery issues, and the R2-substituted Home was not
tested natively. Safari now receives best-effort desktop support.
The owner accepted the [local R2 hero integration](MILESTONE_9_2_HERO_INTEGRATION_PLAN.md),
including Microsoft Edge, visibility behavior, and the poster fallback.
The owner accepted the [inline Home title font](MILESTONE_9_2_INLINE_FONT.md)
in the local preview, including the blocked-font check and hero regressions.
The owner accepted the [decision to retain native image loading](MILESTONE_9_2_IMAGE_SCHEDULING.md).
All independent Milestone 9.2 performance remediation is locally accepted.
The feature-frozen candidate passed
[integrated release verification](MILESTONE_9_2_INTEGRATED_RELEASE.md).
The owner redeployed it and accepted the R2 hero, inline title font, native
image loading and desktop smoke checks at the default Pages URL.

Milestone 8.3 is complete and owner-accepted. The narrow project-title fallback
stabilizes DreadArmilla at 390px while preserving loaded typography.
Chromium startup CLS was 0.00898 in every normal and delayed 390px run.
Strict checks, the 140-test Chromium suite and both production builds passed.
The cross-engine matrix and owner checklist are in the
[Milestone 8.3 verification report](MILESTONE_8_3_VERIFICATION.md).

Milestone 8.2 is complete and owner-accepted.
UI/UX now offers an intermediate 768px gallery thumbnail. Cold startup
image transfer fell by 16.4% locally and 15.2% under throttling. Home
hero scheduling, Graphic image loading, and gallery hydration retain
their accepted behavior after comparative testing. Strict checks and
all 137 Chromium tests passed. The standard build emitted 881 files
totaling 343,132,772 bytes. The private-library-independent build passed.
See the [experiment and verification report](MILESTONE_8_2_VERIFICATION.md).
Milestone 7 remains deferred.

Milestone 8.1 audit and optimization planning is complete and owner-accepted.
The clean starting revision was `d42bc71` on
`feature/website-foundation`. The accepted Milestone 6 build and validation
evidence were reused. The audit recorded 46 cold-cache Chromium runs across
the 15-route portfolio and inventoried 863 output files totaling 342.40 MB.
No production source or media changed.
See the [Milestone 8 roadmap](MILESTONE_8_ROADMAP.md) and
[performance baseline](MILESTONE_8_PERFORMANCE_BASELINE.md).

Milestones 6.1–6.7 and the overall Milestone 6 are complete and owner-accepted.
All 15 portfolio routes, including the ten project pages and their integrated
navigation, were verified across ten viewport sizes. The clean starting
revision was `c0b2804` on `feature/website-foundation`. Strict checks and
all 135 Chromium tests passed. Production emitted 863 files totaling
342,402,793 bytes. The independent build emitted 863 files totaling
342,402,785 bytes. No production source changes were needed.
Milestone 7 remains deferred under the desktop-first scope. Preserve the
narrow-width safeguards. Milestone 8 follow-up awaits separate authorization.
See the [verification report](MILESTONE_6_VERIFICATION.md).

Milestones 6.5 and 6.6 are complete and owner-accepted. Work started from
clean commit `c3dc3d7` on `feature/website-foundation`. The owner accepted
Other's four mini-projects, repositories, videos, and static
`/copy-of-scotty/` compatibility route. Home's 18 project links, Game's
ten cards, and all twenty circular detail links resolve through the
typed registry to canonical local routes.

Acceptance also covers the updated LinkedIn footer link, Graphic's shared
video gallery, fluid UI/UX galleries, and shared section and footer spacing.
Home, logo, Contact, and Back to Top use shared smooth navigation. Cross-page
Contact lands on the canonical fragment and focuses its heading without the
decorative outline. Contact stops at the natural page end when the preferred
offset is out of reach.

Final strict Astro and TypeScript checks and all 135 Chromium tests passed.
Production emitted 863 files totaling 342,402,793 bytes. The final build
without the private asset library emitted 863 files totaling 342,402,786 bytes.

See `asset-library/milestone-6-review/INTEGRATION-REFINEMENT.md` for evidence.

Milestone 6.4 is complete and owner-accepted. The owner accepted all six side
projects, the site-wide playback refinement, and the complete ten-project
circular navigation sequence. All ten detail pages have passed manual review.
Native YouTube controls and platform overlays are accepted as the final design.
Work started from the
clean, owner-accepted `cd44af4` baseline on `feature/website-foundation` with
102 Chromium tests and 566 production files totaling 284,433,625 bytes.
DreadArmilla, Neon Break, Dummy Insomnia, Toy Mania, Traffic Jam and Yell Out
For Survival now have local detail routes and use the shared project components.
The final strict Astro and TypeScript checks, 33 focused playback tests, and
all 110 Chromium regression tests passed. The final standard build emitted
867 files totaling 342,273,337 bytes. The final build without the private
asset library emitted 867 files totaling 342,273,335 bytes.
The 24 desktop comparisons, asset evidence and next-step checklist are in
`asset-library/milestone-6-review/SIDE-PROJECTS-REPORT.md`. Playback
comparisons are in `asset-library/milestone-6-review/PLAYBACK-REFINEMENT.md`.
Home and Game retained their temporary Wix destinations at the 6.4 closure.

Milestone 3 — Gallery Proof of Concept is complete and owner-accepted as of December 1, 2026. Owner acceptance covers the final crossfade, gallery functionality, artwork quality, layout, controls, repeatable entry reveal, and lightbox interactions. The desktop-first Foundation and Milestones 2.1 through 2.5 and 2.7 remain accepted. The development branch is `feature/website-foundation`, with Foundation acceptance committed as `e43ee38`.

The owner accepted Milestone 1 after verifying site load, React counter increments, and foundation navigation in both development and production preview. See the [visual audit](VISUAL_AUDIT.md) for Wix measurements and the [design system](DESIGN_SYSTEM.md) for the approved shared CSS and layout.

## Latest validation

- Windows x64, Node.js 26.13.1 and npm 12.2.3.
- Dependency installation and lockfile reinstall succeeded with engine checks enabled. Playwright Chromium installed.
- Astro development served both routes with HTTP 200 and expected content.
- Astro and TypeScript checks passed. The static build emitted the root page and nested route.
- All 3 Chromium tests passed and exited successfully. They verified static React, the hydrated counter, direct navigation and refresh, JavaScript-disabled rendering, and browser error checks against production preview.
- Milestone 1 confirmed `dist/index.html` and `dist/foundation-check/index.html`, all 18 named requirements, and a clean tracked whitespace check. Generated outputs are ignored.
- Milestone 2.1 used installed Chromium against all five public Wix routes. All returned HTTP 200. Captured 18 local screenshots and checked their dimensions. The audit identifies unresolved font, mobile and contact decisions.
- Milestone 2.2 verified 179 originals, 670,927,574 bytes and all SHA-256 hashes before and after relocation to `asset-library/images/`. Git ignores all 179 originals and the separate 32,603-byte inventory CSV. The permanent production logo matches the original hash.
- Astro and TypeScript checks passed with zero diagnostics. The standard Astro build and all four Chromium tests passed against the production output. That output contains 17 files totaling 486,718 bytes. The only match to an original asset hash is the approved logo. The build also succeeded in a source snapshot with no private library and with the installed dependencies linked into the snapshot. Temporary isolated public staging was retired.
- Milestone 2.3 type checking, the standard build and all 14 Chromium tests passed. Both routes passed metadata, landmark, font registration, hydration count and responsive geometry checks at their applicable test sizes. The preview passed local override, keyboard focus, reduced motion and rendered font checks. The default build and a library-free source snapshot with linked installed dependencies each emitted 17 files totaling 494,075 bytes. The default output's only match to the private inventory was the approved logo.
- The owner accepted the desktop preview after reviewing the palette, logo, typography, local token overrides, and full-width and constrained layouts. Manual checks also confirmed visible keyboard focus on both surfaces, counter increments, and navigation between the foundation routes. Responsive acceptance for this milestone uses the seven automated viewport checks. Detailed manual mobile review remains deferred.
- Milestone 2.4 type checking, the standard build and all 23 Chromium tests passed, including the 14 existing regressions. Geometry matched at four desktop sizes, and native reload, Back and Forward restored verified nonzero scroll positions. The desktop fixture caused no narrow-width overflow or tab stops. The default build was 18 files and 498,268 bytes. The library-free snapshot also built successfully, producing 18 files and 498,270 bytes. The approved logo was the default build's only original asset hash match.
- The owner passed all 14 manual desktop checks and approved the header as the visual baseline at supported desktop widths. See the [acceptance criteria](ACCEPTANCE_CRITERIA.md#owner-manual-verification-and-acceptance) for the checklist and owner screenshot descriptions.
- Milestone 2.5 type checking, standard build and all 38 Chromium tests passed, including all 23 prior tests. The standard output is 22 files and 508,495 bytes, up four files and 10,227 bytes from Milestone 2.4. The library-free snapshot built 22 files and 508,496 bytes. The logo remains the standard build's only file matching a private original hash. Both local Astro servers returned HTTP 200 for both slash forms of all four secondary paths.
- The owner passed all 19 manual navigation checks on the production routes. The owner confirmed that HOME stays highlighted intentionally on the separate `/foundation-check/` fixture and verified route-specific highlighting on the actual portfolio routes.
- Milestone 2.7 type checking, standard build and all 38 existing Chromium tests passed. Desktop scroll-state captures matched the accepted scrolled Home header pixel-for-pixel at all four desktop reference widths. Narrow navigation and routing regressions passed. Standard and library-free snapshot builds each produced 22 files and 508,495 bytes, matching the Milestone 2.5 standard baseline. No implementation or test changes were needed.
- The owner passed all 17 manual checks, covering the desktop header and its scroll states, navigation and active labels, Home state preservation, Contact, browser history and narrow keyboard access. No known blocking defects remain in the accepted foundation.
- The isolated gallery trial passed Astro and TypeScript checking and both standard and private-library-free builds. All 38 foundation regressions and six gallery checks passed. One new gallery check failed because repeated Tab left the modal. The trial output measured 47 files and 618,689 bytes. See the [trial evidence and open checks](ACCEPTANCE_CRITERIA.md#milestone-3-gallery-trial).
- The corrective synthetic trial passed all 46 Chromium tests, including the 38 Foundation regressions. The lightbox now confines focus and fits the four tested image shapes at every desktop reference width. Optional multi-layout SSR measured zero startup CLS at those four widths. The standard build produced 57 files and 725,354 bytes. A build without the private library produced 57 files and 725,353 bytes. See the [corrective evidence](ACCEPTANCE_CRITERIA.md#corrective-synthetic-trial).
- The approved artwork passed all four desktop viewport checks. All 50 Chromium tests passed, including 38 Foundation and eight synthetic gallery tests. The standard build produced 88 files and 4,562,474 bytes. The private-library-free build produced 88 files and 4,562,477 bytes. Startup CLS was zero in three runs per desktop width. See the [real-artwork validation](ACCEPTANCE_CRITERIA.md#real-artwork-validation) and [asset manifest](ASSET_MANIFEST.md#milestone-3-approved-gallery-artwork).
- The corrected navigation gutters, stationary slide fade and repeatable entry reveal passed all 53 Chromium tests, including the 50 earlier tests. The standard build produced 88 files and 4,566,334 bytes. The private-library-independent build produced 88 files and 4,566,331 bytes. Home game-preview dimming is recorded for Milestone 4 and has not started.
- Final crossfade validation passed strict checking and all 55 Chromium tests. Startup CLS remained zero in all 12 runs. The standard build produced 88 files and 4,566,596 bytes. The private-library-independent build produced 88 files and 4,566,598 bytes. See the [crossfade acceptance evidence](ACCEPTANCE_CRITERIA.md#final-crossfade-validation).

## Pending work

The sandbox blocks Astro’s default telemetry configuration directory. Use `$env:ASTRO_TELEMETRY_DISABLED = '1'` for sandboxed foundation verification. The complete project route inventory, dedicated mobile design, remaining-page media inventory and live Pages checks remain pending. The temporary Foundation and Gallery verification routes remain available during development.

Milestone 2.5 is committed as `5fe684c`. The owner approved a desktop-first initial release. Milestones 2.6 and 7 are Deferred / Optional and do not block reconstruction or deployment. The owner approved Rows for the PoC and deferred mixed Wix arrangements to Graphic Design reconstruction. Keep `/gallery-check/synthetic/` for regression checks during development and retire both verification routes before release. Milestone 4 — Home Page Reconstruction is complete and owner-accepted through 4.6. Milestone 5 — Main Page Reconstruction is complete and owner-accepted. Milestone 6 — Individual Project Pages is next. The owner accepted 4.1 and approved all 29 Home publication assets and Gate B. The local source inventory and contact sheet are under the ignored `asset-library/home-asset-review/` directory.

Contact retains the accepted native instant-scroll fallback. Reconsider smooth scrolling during About reconstruction. The narrow wrapping list remains in place. Cross-browser and physical-device verification, deployed GitHub Pages routing and production domain checks remain pending. Secondary portfolio routes remain temporary shells. Six Home project links point to the audited live Wix destinations and must be replaced with local project routes in Milestone 6 before domain cutover. See the [temporary link inventory](SITE_MAP.md#milestone-4-temporary-home-project-destinations). The Home hero uses its approved poster while waiting for video playback or when motion is unavailable. Commits, pushes, merges, deployment, DNS updates, and Wix cancellation remain subject to explicit approval.

## Milestone 4.1 baseline verification

The checkout started clean on `feature/website-foundation` at `fceac15`. Astro and TypeScript checks passed. The static build matched the accepted baseline of 88 files and 4,566,596 bytes. The default parallel Chromium run reported three gallery test failures. A one-worker rerun against the same build reported passing results for all 55 tests, including those three. The original Windows-hosted runner sessions did not return from managed preview teardown. A fresh one-worker run using a separately started preview exited with code 0. The parallel failures showed hidden SSR layout copies being counted during hydration, which duplicated artwork identifiers or produced zero-size ratios. Both geometry tests now scope their row query to visible layouts. All 55 baseline tests subsequently passed with eight workers and exit code 0. The gallery runtime, assertions and parallel defaults were preserved.

## Milestone 4.6 validation

Before the final Hero refinement, the reconstructed Home passed strict checking and all 69 Chromium regressions. The standard build emitted 185 files and 54,096,433 bytes. The build without the private asset library emitted 185 files and 54,096,430 bytes. Four desktop comparisons and startup performance results are recorded in the [Home audit](WEBSITE_AUDIT.md#reconstructed-home-comparison) and [acceptance evidence](ACCEPTANCE_CRITERIA.md#milestone-46-automated-and-performance-evidence).

## Final Hero refinement

The owner visually accepted the reconstructed Home and requested two intentional Hero refinements. The updated desktop Hero preserves the full-width 16:9 video and matches the poster geometry. Its in-flow featured overlap reduces Hero height at the four desktop reference widths and accommodates the full frame at the two wider robustness widths. Strict checks and all 76 Chromium tests passed. The final production build emitted 185 files and 54,097,030 bytes. The owner accepted the complete Home, including the final Hero refinement and its responsive exceptions. [Refinement and acceptance evidence](ACCEPTANCE_CRITERIA.md#final-hero-refinement-verification).

## Milestone 5.1 audit and asset review

The accepted starting revision is `4276267` on `feature/website-foundation`. The starting tree was clean. The Milestone 4 baseline remains 76 Chromium passes and 185 production files totaling 54,097,030 bytes. Fresh read-only Wix audits reached the four main routes at all four desktop sizes. The local technical plan, measured evidence, exact copy and asset review sheets are under the Git-ignored `asset-library/milestone-5-review/` directory. At that checkpoint, implementation and publication were gated on owner review.

## Milestone 5 implementation checkpoint

The owner approved coordinated implementation and placement corrections. The draft reused approved assets and used labeled, noninteractive slots while new media and Contact details awaited clearance. The native Contact fragment remains in place. The media fixture passed checks for explicit MP4 and YouTube activation, teardown, error recovery, and focus return before page integration. Other was verified as a separate HTTP 200 page at `/copy-of-scotty`. Production validation and owner acceptance were still pending at that checkpoint.

Draft validation passed with 83 Chromium tests. The pending-clearance production output is 213 files and 77,061,225 bytes. The private-library-independent snapshot also built successfully. The 16 comparison captures and route measurements are in the ignored validation package. At that checkpoint, 70 source or placement records and the audited Contact details still awaited clearance.

## Milestone 5 final asset integration checkpoint

The owner cleared all 70 held assets and the audited Contact email and phone. The integration ledger in `asset-library/milestone-5-review/integration-evidence.json` contains 70 resolved records. All referenced build inputs are present and the four pages contain no clearance placeholders. The exact Wix acquisitions and FFmpeg comparison clips remain Git-ignored. The five local presentations are fast-start MP4 remuxes and the five YouTube presentations retain their approved embed IDs. Strict checking and the integrated production build passed before the interruption.

All 70 originally cleared asset records were integrated and verified in a production build with 85 passing Chromium tests. The final side-by-side comparison uncovered four further Graphic Side Projects photographs, GR-S-28 through GR-S-31. The owner subsequently cleared them and all four are integrated. The collection has 29 items and uses the measured 50px desktop insets. Strict checks, all 86 Chromium tests and the independent build without the private library passed. The standard production build emitted 465 files totaling 265,813,858 bytes. The four-width Graphic comparisons and transfer measurements are refreshed in the ignored validation package.

## Milestone 5 final About visual refinement

The scoped About refinement restores the experience hierarchy and shared grid, outlined Skills pills, original Contact colors and optical icon alignment. The OYA destination now opens its home page. Taoyou is plain text. The owner reviewed the refinements and approved Arial Italic as the final Contact typeface. The final Contact adjustments use `#4F4F4F` for all three labels and raise the phone icon 8px while preserving the shared text baseline. The owner accepted these final adjustments and closed Milestone 5.

## Milestone 5 closure

The owner accepted Game, Graphic with all 29 Side Projects artworks, UI/UX and mixed-media playback, and About including the final experience grid, Contact styling and company link corrections. The latest strict Astro and TypeScript checks and all 87 Chromium tests passed. The final production build emitted 463 files totaling 265,816,062 bytes. The four-width Contact measurements confirmed the label baseline and the 8px phone icon shift. A separate private-library-free build passed before the final Contact CSS-only adjustment. [Final acceptance evidence](ACCEPTANCE_CRITERIA.md#milestone-5-final-owner-acceptance).

Milestone 6 — Individual Project Pages is next. Replace all temporary Wix project links before domain cutover and plan Other as a mini-project collection at the proposed `/other/` route. Dedicated mobile and responsive design remains deferred. The broader external-link reliability and safety audit remains in Milestone 8. The original intermittent JavaScript-disabled Contact offset remains documented with its cause unconfirmed.

## Milestone 6.1 planning checkpoint

The clean starting revision was `261bd3f` on `feature/website-foundation`. The accepted baseline remains 87 Chromium tests and 463 production files totaling 265,816,062 bytes. The four-width audit verified all ten Wix routes. The owner-confirmed circular navigation order, shared component and spacing proposal, publication review, and remaining playback evidence gaps are documented in the [technical plan](MILESTONE_6_TECHNICAL_PLAN.md). The local audit and asset evidence remain Git-ignored. Implementation is pending owner approval and separate asset clearance.

## Milestone 6.2 representative checkpoint

The owner approved the 6.1 plan and the verified audited asset placements. The initial shared Project components are implemented on Neon Flash, Tigercat Simulator and Other. Other's legacy alias is static. All Milestone 6 YouTube sources are normalized for playback from 00:00, with 20 known placements. See the [technical plan](MILESTONE_6_TECHNICAL_PLAN.md#owner-approval-and-milestone-62-representative-implementation) for confirmed link corrections, approved sources, asset reconciliation and scope. Remaining projects and the Home/Game destination switch are deferred to their approved stages.

### Representative refinement checkpoint

The owner accepted the shared architecture and Done List internals. The requested divider, navigation, control, media-quality and carousel refinements are implemented. Strict checks, both production builds and 95 Chromium tests passed. Representative visual acceptance remains the next action before any further project reconstruction.

The final representative refinement now centers the introduction divider, aligns the Done List, restores the nine-item mixed screenshot composition and renders automatic animated artwork without player controls. Media titles use the shared extension normalization rule. Browser crops verify the shared Home directional arrow on project navigation. The 98-test suite and both builds passed. The next action is owner re-acceptance of the representative refinements.

## Milestone 6.2 owner acceptance and Home closure check

The owner accepted Neon Flash, Tigercat Simulator and Other, the shared layout and heading bands, centered introduction and 56-task Done List, mixed gallery, manual video icons, automatic artwork loops, media title rule, professional carousel, Home-style arrows, circular project registry, and the legacy Other alias. The owner accepts softness from the 600–800px animation originals and the documented narrower Wix gallery approximations caused by widget virtualization.

The owner accepted the Home Tigercat thumbnail correction and manually committed Milestone 6.2. The original F02 JPEG matched the approved source byte-for-byte. The Home card now reproduces its left-biased Wix crop with a desktop derivative sized for actual cover rendering. No later project routes or destination migration were started.

Final verification passed strict checks and 99 Chromium tests. Both production builds emitted 555 files and 283,877,826 bytes. The comparison packet is in the ignored representative report. The owner accepted and committed the thumbnail correction as part of Milestone 6.2.

## Milestone 6.3 completion

The clean starting revision was `d4abeee` on `feature/website-foundation`. The accepted Milestone 6.2 baseline was 99 tests and 555 files totaling 283,877,826 bytes. Scotty is implemented at `/scotty/` with the accepted professional layout, the three cleared screenshots in Wix order, and the corrected official website link. Tigercat's visuals remain accepted. Only project-detail navigation recognizes the new local route.

Strict checks and all 101 Chromium tests passed. The production build emitted 566 files totaling 284,433,295 bytes. The independent build without the private library emitted 566 files totaling 284,433,288 bytes. The four-width comparison, carousel motion probe and local review checklist are in the ignored `asset-library/milestone-6-review/SCOTTY-REPORT.md` package. These figures describe the preview before the final typography refinement.

The owner passed Scotty's visual and functional acceptance checks and requested a final shared color-only refinement. Project introduction prose, metadata and lists now use `#CCCCCC` while subsection headings retain bold cream-white. The owner approved the final color refinement and closed Milestone 6.3. The final standard production build succeeded with 566 files totaling 284,433,625 bytes. Strict Astro and TypeScript checks and all 102 Chromium tests passed. The independent build succeeded before the final color-only rule, and a source comparison verified that the rule introduced no new asset dependencies.
