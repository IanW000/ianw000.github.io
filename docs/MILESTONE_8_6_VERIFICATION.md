# Milestone 8.6 — Final regression and release acceptance

Milestone 8.6 and Milestone 8, Testing & Optimization, are complete and
owner-accepted. The feature-frozen baseline is `ddee2b8`
on `feature/website-foundation`. The working tree and index were clean at
the start. Milestones 8.1–8.6 are complete and owner-accepted. Milestone 7
remains deferred under the desktop-first scope. This verification changes
documentation only.

## Build and environment

Windows 11 Home x64, build 26300, Node.js 26.13.1, npm 12.2.3,
Astro 7.4.13 and Playwright 1.65.1. The local installation lacked
`node_modules/.bin` shims. The workspace initially could not resolve
`astro` through the npm scripts. The matching entry points
`node node_modules/astro/bin/astro.mjs check`,
`node node_modules/typescript/bin/tsc --noEmit`,
`node node_modules/astro/bin/astro.mjs build` and
`node node_modules/astro/bin/astro.mjs build --config astro.verification.config.mjs`
were used directly. In the isolated copy, the documented `npm run check`
and `npm run build` worked after a fresh `npm ci`.

| Artifact | Files | Bytes | Routes |
| --- | ---: | ---: | --- |
| Release, `dist/` | 838 | 342,374,723 | 15 canonical pages and two aliases |
| Verification, `dist-verification/` | 896 | 344,658,396 | Release routes and six verification routes |
| Isolated release | 838 | 342,375,051 | Same route inventory as release |

The isolated build used `git archive HEAD`, a new temporary directory, and
`npm ci --cache <temporary-cache>` with the committed lockfile.
It had no private library, existing dependencies, generated output, or
workspace caches. Strict Astro and TypeScript checks passed in both workspaces. All five release artifact tests
passed against the isolated build. Most of the 328-byte difference is
279 extra bytes of line endings in copied font licenses. Also observed
were generated island IDs, hashed CSS/JS/SVG names, and small text
output differences. The release tests resolved local references in both
artifacts. No byte-for-byte reproducibility is claimed.

| Release category | Files | Bytes |
| --- | ---: | ---: |
| Images (PNG, JPEG, WebP, SVG) | 774 | 229,264,402 |
| Video (MP4) | 22 | 111,534,497 |
| HTML | 17 | 876,692 |
| JavaScript | 6 | 273,412 |
| Fonts | 8 | 236,448 |
| PDF | 1 | 136,867 |
| CSS | 5 | 38,129 |
| XML and text | 5 | 14,276 |

Largest files by bytes are `ux-m-02.mp4` (36,327,921),
`home-hero.mp4` (21,614,261), `ux-m-04.mp4` (18,142,281),
`gr-s-12.DVWIje5x_SvOm0.png` (10,609,168), and
`business-brand-brochure-3.1ZODVwbA_ZAVcJF.png` (8,736,328).
The release is below the published 1 GB site limit. Deployment must still
verify workflow duration and account configuration. GitHub Pages documents
a ten-minute deployment timeout and a soft 100 GB/month bandwidth limit.
The 100 MiB Git file limit applies to files tracked in the repository.
[GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
[GitHub large-file limits](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github)

## Automated regression

| Suite | Browser | Passed | Failed | Skipped | Automatic retries |
| --- | --- | ---: | ---: | ---: | ---: |
| Full, fresh verification artifact | Chromium 159.0.8154.6 | 145 | 0 | 0 | 0 |
| Focused compatibility | Chromium 159.0.8154.6 | 53 | 0 | 0 | 0 |
| Focused compatibility, first run | Firefox 159.0 | 52 | 1 | 0 | 0 |
| Focused compatibility | Windows WebKit 27.2 | 53 | 0 | 0 | 0 |
| Branded smoke | Edge 158.0.4370.45 | 18 | 0 | 0 | 0 |
| Release artifact | Chromium 159.0.8154.6 | 5 | 0 | 0 | 0 |
| Isolated release artifact | Chromium 159.0.8154.6 | 5 | 0 | 0 | 0 |

Commands used `node node_modules/@playwright/test/cli.js test -c`
with ignored wrappers `asset-library/m84-regression.config.ts`,
`asset-library/m84-compat.config.ts`, and
`asset-library/m84-release.config.ts`. These redirect the existing
configurations to the already-running local previews, retaining test
selection and assertions. Full and compatibility runs used `--workers 2`.
The compatibility invocation selected `--project chromium --project firefox
--project webkit --project edge`. The isolated wrapper selected port
4370 rather than the occupied default port. Installed Chromium is a
Playwright binary. Branded Chrome and native Safari were unavailable.
Windows WebKit exercised local MP4. YouTube handoff uses fixtures in
this suite, with live playback evidence carried forward from 8.5.

The initial full run overlapped rebuilding the served verification
directory during execution. Six cases failed, including missing gallery
content and media or fade assertions, and 139 passed. A complete rerun
with the artifact held stable passed all 145. Original failure logs and
error contexts are retained. The Firefox failure and isolated rerun are
described below. No tracked tests, production code, or assertions changed.

Coverage includes direct navigation, reload, history, modified clicks,
project entry points and every circular navigation pair. It also covers
Home playback and tint, Contact animation and focus, natural scroll
clamping, reduced motion, Back to Top, responsive gallery composition,
scroll reveal, crossfades, independent gallery collections, lightbox
keys and focus restoration, scroll locking, playback activation and
teardown, carousel behavior and the responsive image candidate checks.

## Visual and layout checks

The production survey covered 95 route/viewport combinations. All 15
canonical pages returned HTTP 200 at 1920 × 1080, 1440 × 900,
1280 × 720 and 1024 × 768. Home, Graphic, UI/UX, About and
DreadArmilla also passed the width check at 2560 × 1440, 3440 × 1440,
1080 × 1920, 1440 × 2560, 768 × 1024, 390 × 844 and 360 × 800.
No horizontal overflow was measured. The existing suite verified
fluid UI/UX galleries at ultrawide sizes and Contact in portrait and
after resizing, with no artificial extension below the footer.
The final survey uses the earlier design and screenshot evidence for
unchanged compositions, with new representative release screenshots
in the ignored review directory.

At 1440 × 900 a separate runtime pass scrolled through all 15 pages
with requests restricted to the preview. It recorded zero failed
HTTP responses, broken loaded images, page errors or nonlocal
requests. The footer ended at the document boundary to within 0.5
CSS px. The first Tab exposed the skip link in front of the header
on all 15 pages, and Enter focused the main landmark. Home's résumé
link resolved to an HTTP 200 PDF with the expected file signature.
Eight generated CSS resource references resolved locally.
The prior 8.4 axe scan and AA contrast evidence were carried forward.
Focused contrast, keyboard and reduced-motion cases ran again.
## Release integrity

The five established release tests passed against both local artifacts.
The release sitemap has exactly 15 canonical trailing-slash entries.
`/copy-of-scotty/` resolves to `/other/` and both local Toy Mania legacy
URL forms resolve to `/toy-mania/`. Both aliases use native fallbacks and
canonical markup and stay outside the sitemap. The six verification routes
and synthetic SVG fixtures are excluded from release. The tests resolve
the HTML asset and navigation references, verify unique titles and
descriptions, canonical URL, indexing rules, robots and sitemap,
Open Graph and social-card images and dimensions, and check the
Home/About structured data. The project previews remain unchanged.
The canonical origin is `https://www.ianwang.info`.


The public paths are `/`, `/game/`, `/graphic/`, `/ui-ux/`,
`/about/`, `/other/`, `/tigercat-simulator/`, `/scotty/`,
`/neon-flash/`, `/dreadarmilla/`, `/neon-break/`, `/dummy-insomnia/`,
`/toy-mania/`, `/traffic-jam/` and `/yell-out-for-survival/`.
The release preview lacks `/foundation-check/`,
`/foundation-state-check/`, `/gallery-check/`,
`/gallery-check/synthetic/`, `/gallery-check/media/` and
`/gallery-check/project-video/`, as well as their synthetic SVG fixtures.
The generated release inventory matched the final 8.5 inventory across
all placements. There are 26 unique outbound HTTP(S) non-YouTube
destinations and the mailto link. The 25 YouTube placements contain 24
unique videos, including Maxverse at 48 seconds. The corporate Visualhawk
link on About and the Scotty project link have distinct approved
destinations and keep their respective new-tab and same-tab behavior.
Seneca uses HTTPS and keeps its historical name. Graphic retains the
accessible “View CairDrop” label and both separately published Wix Free
Site links. Those two destinations are the only Wix infrastructure
references observed in release source/output and are user-initiated
external links. The retired Taoyou URL remains plain text. Prior live
playback evidence for all 24 videos and the 8.5 Wix-blocked evidence
(15 routes, nine interactions, 513 local requests) were reused.

## Performance regression

Thirty Chromium cold-cache samples used the accepted lab method.
Each route and profile ran three times at 1440 × 900 and DPR 1.
The local observation window was 2.2 s. The constrained profile used
3.6 s, 80 ms latency, 10 Mbps down, 2.5 Mbps up, and 4× CPU throttling.
CDP counts encoded transfer, including partial video responses.
These are laboratory startup observations.

| Route | Local FCP / LCP [LCP range], ms | Constrained FCP / LCP [LCP range], ms | Local / constrained startup bytes | Local / constrained requests |
| --- | ---: | ---: | ---: | ---: |
| Home | 60 / 60 [56–80] | 396 / 604 [596–624] | 13,683,587 / 4,174,073 | 18 / 16 |
| Graphic | 40 / 72 [68–72] | 312 / 540 [524–604] | 988,823 / 603,325 | 31 / 22 |
| UI/UX | 36 / 76 [72–84] | 308 / 592 [568–596] | 840,015 / 511,290 | 35 / 22 |
| Neon Flash | 52 / 52 [44–52] | 328 / 328 [324–340] | 511,107 / 108,097 | 22 / 8 |
| DreadArmilla | 44 / 44 [44–48] | 372 / 372 [356–376] | 286,324 / 108,856 | 10 / 8 |

Home's first presented frame, measured through
`requestVideoFrameCallback`, was 140 ms [109–156] locally and 1,064 ms
[1,062–1,072] constrained, close to the accepted constrained control of
1,060 ms. Local Home transfer ranged from 12,176,259 to 13,749,123 bytes
while the video continued streaming. UI/UX image transfer exactly
matched the accepted optimized values of 648,418 and 319,693 bytes.
Total transfer was 422 bytes below the accepted optimized values in
each profile. The intermediate 768px derivative and adequate DPR 2
poster selection remain covered by gallery tests. No sample requested
an opt-in video or a YouTube embed at startup. Local fonts and expected
automatic artwork loaded as before.

DreadArmilla's 390 × 844 startup CLS was 0.00898 in all three normal and
all three 450 ms delayed-font runs and 0 in all three blocked-font runs.
This matches the accepted stability result and remains below 0.1.
Peak startup CLS across the five 1440 × 900 routes was 0.01353.
The constrained DreadArmilla paint median was 40 ms above the 8.1
reference, with similar local paint and transfer. This small lab
difference, and the overlapping or close ranges on the heavier pages,
do not establish a material user-facing regression.


Synthetic keyboard-to-dialog measurements after island hydration,
with three cold samples per route and profile, were 22 ms [21–22]
locally and 87 ms [77–152] constrained for Graphic, and 20 ms
[18–21] locally and 75 ms [74–128] constrained for UI/UX. Focus
returned to the trigger in all 12 cases. The constrained upper
samples were slower than the 8.2 controls (medians 65 and 66 ms),
while local timings remained comparable. The constrained samples
are variable and do not establish a persistent interaction
regression. These timings are synthetic and do not measure INP.
## Findings and recommendation

**GO — ready for Milestone 9.** The owner accepted the release
candidate and the recommendation. No confirmed
production regression or release blocker was identified.

- **Non-blocking Firefox verification anomaly.** The initial suite
  recorded 52 passes and one failure. The delayed-font Contact test read
  `document.fonts.status` as `loaded` while the page was still at the top
  and on its transient Contact URL. The failure did not reproduce in
  three isolated reruns with unchanged assertions, using
  `--project firefox --workers 1 --repeat-each 3 -g 'cross-page Contact starts'`.
  The result appears timing-sensitive and the exact root cause remains
  undetermined. No production regression was confirmed. The owner
  successfully completed manual Contact navigation acceptance.
- **Accepted limitations.** Continuous motion lacks a dedicated pause
  mechanism under the accepted scope. Caption coverage and accuracy,
  audio description, local-media and PDF alternatives, and screen-reader
  coverage remain limited. This is not a WCAG conformance determination.
  Windows WebKit does not establish native Safari support. Dedicated
  mobile design remains deferred.
- **Deployment-stage checks.** Third-party availability is point in
  time. Verify the public hosting behavior and external showcases during
  the cutover checks below. Local preview does not establish deployed
  redirects, search indexing or social sharing behavior.

Raw logs, initial failure contexts, screenshots, and profiling JSON
are ignored under `asset-library/milestone-8-review/final-regression/`.
The index remained empty and whitespace checks passed.
## Deployment handoff

Milestone 9, Deployment & Domain Migration, is next and awaits separate
authorization. The release candidate has been verified locally.

- Establish the release branch and publishing workflow. Configure GitHub
  Pages and GitHub Actions to publish only the release artifact. Verify
  the initial Pages deployment before changing DNS.
- Keep `ianwang.info` as the long-term domain and Wix as its registrar and
  DNS provider. Keep domain auto-renewal enabled and preserve the existing
  Wix website and account. Premium Core auto-renewal is disabled and the
  paid term ends April 8, 2027.
- Establish the Pages custom-domain configuration and verify the required
  DNS records before applying DNS pointing. Keep the registration at Wix.
  Verify HTTPS, certificate issuance, apex-to-www behavior, and the
  canonical origin `https://www.ianwang.info`.
- Verify live routes, assets, metadata, representative interactions and
  both legacy aliases on GitHub Pages, including `/toy-mania-1` without a
  trailing slash. The owner will update the stale LinkedIn Toy Mania
  backlink after successful deployment.
- Recheck MetaMental and CairDrop after DNS pointing and again after
  Premium expiry.
- Establish rollback procedures. Complete `docs/MAINTENANCE_GUIDE.md` after
  deployment and maintenance procedures are established so the owner can
  independently maintain and publish the portfolio.

## Final owner acceptance

The owner passed all final manual checks covering Home hero video and
navigation, project navigation, gallery and keyboard interactions, video
playback and switching, Contact navigation and portrait layout, and
résumé PDF access. The owner accepted the documented limitations and
the GO recommendation. This closes verification and optimization.
Deployment remains pending.

Closure reuses the Milestone 8.6 results in this report. Earlier visual
comparisons, the Milestone 8.4 accessibility evidence, and the Milestone
8.5 external-link, live-video and Wix-blocked audit remain historical
supporting evidence.
