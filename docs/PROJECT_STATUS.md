# Project status

Milestone 2.5 — Navigation and Routing Behavior is complete and owner-accepted. The development branch is `feature/website-foundation`. Milestone 2.4 was accepted and committed as `281f4e7`.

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

## Pending work

The sandbox blocks Astro’s default telemetry configuration directory. Use `$env:ASTRO_TELEMETRY_DISABLED = '1'` for sandboxed foundation verification. The complete project route inventory, gallery proof, mobile design, media inventory and live Pages checks remain pending. The temporary foundation pages and components should be retired during reconstruction.

Milestone 2.5 is committed as `5fe684c`. The owner approved a desktop-first initial release. Milestones 2.6 and 7 are Deferred / Optional and do not block verification, reconstruction or deployment. Milestone 2.7 — Visual & Automated Verification is next and has not started. It will verify the accepted desktop design system, navigation, routing, accessibility and foundation while preserving existing narrow regressions.

Contact retains the accepted native instant-scroll fallback. Reconsider smooth scrolling during About reconstruction. The narrow wrapping list remains in place. Cross-browser verification and deployed GitHub Pages routing remain pending. Exact Home video compositing remains for reconstruction. Delayed JavaScript may briefly show the static navy fallback. Commits, pushes, merges, deployment, DNS updates, and Wix cancellation remain subject to explicit approval.
