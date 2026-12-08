# Milestone 9.2 integrated release verification

**Historical pre-publication verification.** This report preserves the
feature-frozen candidate checks. The owner subsequently published and
accepted `bc3a686`. See the [hosted closure record](MILESTONE_9_2_VERIFICATION.md).
Domain migration remains a separate approval.

## Baseline and accepted changes

The working branch is `main`, with local HEAD and `origin/main` at
`d660b4e`, the currently deployed baseline supplied by the owner.
The owner accepted the [R2 hero and poster fallback](MILESTONE_9_2_HERO_INTEGRATION_PLAN.md),
the [inline Home title font](MILESTONE_9_2_INLINE_FONT.md), and the
[native image schedule](MILESTONE_9_2_IMAGE_SCHEDULING.md) in the local
preview. Image-scheduling acceptance covered cold startup, immediate
scroll to Neon Flash, scroll fade, and the project image and link. No
additional image scheduling code was retained.

The Home release artifact uses the approved 1080p60 R2 gateway URL. A
startup or playback failure ends the document's attempt and leaves the
local poster. The site does not retry the media or automatically download
the original Pages MP4. The rollback MP4 remains byte-identical at
`/videos/home-hero.mp4`, SHA-256
`964959972789613d0ae4acbf915fa84d211315441b648f6369b9b741db8da4a5`.
The 840-byte WOFF2 is inline only for the Home title. About keeps the
full Kelly Slab. The asset license remains in the release.

## Integrated desktop and artifact checks

| Browser | Executed coverage on Windows |
| --- | --- |
| Google Chrome for Testing Stable 158.0.8127.107 | Full suite of 170 checks, including the portfolio compatibility smoke tests. 169 passed on the first run. The corrected design-system assertion passed in the 10-test design-system rerun. |
| Microsoft Edge 158.0.4370.61 | 68 targeted integrated checks passed. |
| Playwright Firefox 159.0 | 68 targeted integrated checks passed. |
| Brave 158.1.100.59 | 68 targeted integrated checks passed. |

The first Chrome run's design-system test expected eight font faces on
both pages. The accepted Home now has nine. The revised assertion checks
the exact eight shared font families and one Home-only Portfolio Display
face, preserving all other assertions. This was a test expectation
correction. No production behavior changed during the freeze.

Chrome used the official portable **Google Chrome for Testing Stable**
binary, not Playwright's bundled Chromium. Its live gateway smoke played
the release's hero across two wraps, advancing after the second wrap at
about 58 seconds. The 1920 × 1080 video loaded in one gateway media
request with HTTP 206. No request targeted the Pages backup. The prior
two-wrap live Edge and Firefox results and the owner's Edge acceptance
remain supporting evidence.

The integrated tests covered all 15 portfolio routes, core navigation,
galleries and opt-in video interactions, Home and Contact navigation,
hero loading and failure scenarios, image reveal and framing,
reduced motion, the résumé PDF link, and the aliases. Media-dependent
regression cases use deterministic local media or iframe fixtures.
Milestone 8.6 evidence and the focused Milestone 9.2 font and scheduling
comparisons supplement this run. The previous all-route viewport
combinations, external-video audit, performance matrices and native
Safari investigation were not repeated.

- Strict Astro and TypeScript passed. The release build emitted
  **838 files, 342,377,033 bytes**. The verification build also passed.
- Building from a temporary Git archive of the baseline with the current
  runtime changes and regression files overlaid produced
  **838 files, 342,377,031 bytes**, with inline font and unchanged rollback
  MP4. This isolated build used the workspace's installed toolchain and
  had no private asset library. It did not perform a second dependency
  installation.
- The same release artifact command used by Actions passed **6 checks**.
  The checks cover all 15 canonical routes, their SEO and social metadata,
  local resources, both legacy aliases, production-only routes, the
  sitemap, and Home/About structured data and font separation.
  Canonical metadata still points to `https://www.ianwang.info`.
- The release is well below the published 1 GB GitHub Pages site limit.
  The workflow, lockfile, dependencies and release configuration are
  unchanged. The manual workflow checks out and tests `main` on Ubuntu,
  then uploads only `dist` for Pages. The candidate still requires a
  successful Actions run and hosted smoke pass at publication.
- The gateway source continues to allow at most one R2 Class B operation
  per invocation, with no Class A operations or retries. **41 gateway
  unit tests passed.** The existing Free-plan model bounds gateway traffic
  at 3.2 million Class B operations per monthly billing period under its
  documented assumptions. Separate account use can consume the remaining
  R2 allowance. The budget alert does not cap spending.

[Chrome for Testing release source](https://googlechromelabs.github.io/chrome-for-testing/) ·
[GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

## Remaining limitations

macOS Safari is accepted as best effort with the documented degraded
hero and Video Gallery behavior. Native iOS and other mobile browsers
remain deferred. The release candidate has not been published. Hosted
startup times may vary, and the video still transfers 21.6 MB on a full
download. The public gateway can exhaust the Workers Free quota, at which
point the Home poster remains the fallback.

## Proposed commit

Message: `Use R2 for the Home hero and inline its title font`

Exact proposed scope:

```text
docs/ACCEPTANCE_CRITERIA.md
docs/ARCHITECTURE_DECISIONS.md
docs/MIGRATION_ROADMAP.md
docs/MILESTONE_9_2_HERO_INTEGRATION_PLAN.md
docs/MILESTONE_9_2_IMAGE_SCHEDULING.md
docs/MILESTONE_9_2_INLINE_FONT.md
docs/MILESTONE_9_2_INTEGRATED_RELEASE.md
docs/MILESTONE_9_2_VERIFICATION.md
docs/MILESTONE_9_ROADMAP.md
docs/PROJECT_STATUS.md
infrastructure/cloudflare/media-gateway/README.md
infrastructure/cloudflare/media-gateway/worker.mjs
infrastructure/cloudflare/media-gateway/worker.test.mjs
src/assets/home/portfolio-display-kerned.woff2
src/components/HomeHero.astro
tests/design-system.spec.ts
tests/home-hero-fixture.ts
tests/home-hero.spec.ts
tests/home.spec.ts
tests/public-artifact.release.ts
tests/smooth-scroll.spec.ts
```

The gateway files preserve the reviewed source, tests and runbook in the
repository. The Pages workflow does not publish or deploy the gateway.
The Git index is empty and Git whitespace checks passed. The ignored
review directory contains the portable browser, test logs, traces and
screenshots. No private sources, credentials, generated release and
verification outputs, or benchmark artifacts are in the proposed scope.

## Owner publication and rollback checklist

1. In GitHub Desktop, confirm `main`, Review Changes, and verify only
   the 21 paths above are selected. Commit using the proposed message
   and push to `origin/main` after approval.
2. In GitHub Actions, manually run **Deploy portfolio to GitHub Pages**
   on `main`. Confirm the run SHA matches the pushed commit, the build
   and release checks pass, and the upload contains only `dist`.
3. On `https://ianw000.github.io/`, cold-load in Chrome and Edge.
   Confirm the inline title on first render, uninterrupted R2 playback
   through two wraps, resume after Home navigation, reduced-motion and
   blocked-gateway poster behavior, and immediate image scrolling.
   Spot-check a project video and gallery, the résumé, both aliases,
   and canonical metadata. Clear any temporary browser override.
4. If a release defect needs rollback, use GitHub Desktop History to
   revert the release commit, push the revert to `main`, and manually
   rerun the same workflow. Verify the published site has the prior
   Pages hero source. The prior deployed baseline is `d660b4e`.
   Leave the Cloudflare gateway and DNS settings alone.

No commit, push, deployment or DNS change was made in this phase. Do not
begin Milestone 9.3 until the owner authorizes it separately.
