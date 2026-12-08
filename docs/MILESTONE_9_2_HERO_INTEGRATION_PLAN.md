# Milestone 9.2 hero delivery decision

## Recommendation

The owner accepted the local R2 Home hero and bounded poster fallback.
The owner reported fast startup, clear original quality and smooth looping.
Normal playback, visibility lifecycle, same-document Home navigation,
Microsoft Edge, reduced-motion poster, simulated gateway blocking, terminal
fallback without media retries, and normal playback after removing the block
all passed manual acceptance. The owner restored the temporary blocking,
cache, throttling and motion settings. This closes local R2 integration
acceptance. Production still serves the original Pages source. Hosted
release verification after publication and domain cutover remain separate.

The hosted verification passed 15 HTTP probes and matched the original
21,614,261-byte file by SHA-256. All six Chromium trials completed a loop and
resumed after seeking. The isolated Pages Home with R2 had a 0.63 s median
first visible frame and 17.87 Mbps median throughput on the tested path.
Firefox passed playback, looping and seeking in the browser-only Home
substitution. These observations support the integration experiment while
leaving release checks for branded browsers open.

## Native Safari evidence and known debt

| Scenario | Owner observation |
| --- | --- |
| A, Pages standalone | Video played smoothly and looped normally. Direct element inspection showed an advancing clock and `paused === false`. |
| B, R2 standalone | No noticeable playback or visual quality difference compared with A. |
| C, current Pages Home | Basic visuals and image content remained accessible in the sampled visit, with some visual differences. The Home hero retained a visible static image, and the résumé PDF opened. Video playback issues affected the hero and Video Gallery. Root causes remain unverified. |
| D, Home with only R2 substituted | Unexecuted. |

The standalone controls were non-functional and both diagnostics panels
remained empty. Scenario A returned a ReferenceError for
`heroSafari.report(false)`. A manual JavaScript seek was attempted. Recovery
and measured native Safari startup were unverified. Windows Playwright
WebKit previously showed a pause at the first wrap on the instrumented Home,
while early standalone seeks passed on R2 and Static Assets. Native iOS
Safari is unverified. These findings do not isolate an R2-specific defect.
The owner accepts the observed degraded macOS Safari experience for the
initial release. Comprehensive compatibility and basic-content coverage
across the site remain unverified.

Preserve the ignored packages at
`asset-library/milestone-9-review/r2-media-verification/` and
`asset-library/milestone-9-review/safari-loop-kit/`. In particular retain
the hosted report, original and rechecked WebKit traces, and the unmodified
Safari fixtures. Investigate Safari hero playback, gallery behavior and
native seek recovery in future compatibility work. The fixture issue does
not warrant release work.

## Implementation

1. Change the Home hero's `data-source` to the verified
   `https://portfolio-media-gateway.ian980728.workers.dev/home-hero.mp4`.
   Preserve the exact 1080p60 rendition, existing hero geometry, muted
   autoplay, inline playback, looping, and video reveal on playback. Retain
   the existing Pages MP4 for a separately authorized rollback. Ordinary
   site visits should make no request to that backup file.
2. Keep the same eagerly loaded static poster in the DOM. It remains visible
   before playback and whenever playback is unavailable. On a media error,
   autoplay rejection for the current attempt, or a bounded startup or
   sustained no-progress deadline, show the poster, stop the current attempt
   and detach the gateway URL. Gateway unavailability and quota exhaustion can
   present as generic media errors. No status probe or separate fetch is
   needed. The watchdog samples at 250 ms and gives startup up to 8 seconds
   of eligible time to emit native `playing`. The tested R2 Home startup
   ranged from 0.38 to 2.51 seconds, leaving room for slower starts.
   After startup, allow 5 continuous seconds without a change in the media
   clock so normal buffering can recover. A loop wrap changes the clock and
   resets the timer. One delayed watchdog sample contributes at most
   500 ms. Offscreen and hidden documents pause the same media and stop
   its watchdog. Returning to view resumes the attached source and grants
   a fresh grace window. Without an active attempt there is no watchdog.
3. A failed attempt is terminal for that document. The fallback is local
   poster-only, with zero application-driven media retries, alternate
   downloads, polling, or background gateway reads. Same-document Home
   navigation must preserve the video element and must not retry a failed
   attempt. An actual reload is a new document. Browser-initiated byte-range
   requests are part of one playback attempt and each is subject to the
   gateway's one-read limit.
4. With reduced motion enabled at startup, leave the source unset, respect
   the local poster and make no media request. If enabled during playback,
   cancel the attempt and preserve the poster. When motion is re-enabled,
   keep the existing ability to start on that explicit preference change
   while honoring the terminal failure state. The no-script page continues
   showing the static poster.

## Verification and remaining risks

The local release passed Astro check with zero errors and TypeScript
`--noEmit`. The release build emitted 838 files and 342,375,686 bytes. The
verification build emitted 896 files and 344,659,362 bytes. All five release
artifact tests passed. The release HTML includes the local poster and the
gateway configuration as an inert data attribute. Its original rollback MP4
is byte-identical to the production input.

| Executed browser | Focused tests | Actual gateway playback from the release preview |
| --- | ---: | --- |
| Playwright Chromium | 17 passed | Reused earlier gateway evidence |
| Microsoft Edge 158.0.4370.61 | 17 passed | Two loop boundaries, both followed by continued playback |
| Playwright Firefox 159.0 | 17 passed | Two loop boundaries, both followed by continued playback |
| Brave 158.1.100.59 | 17 passed | Native playback with local MP4 fixture |
| Branded Google Chrome | Unexecuted, executable unavailable | Owner acceptance check pending |

The focused matrix used the real approved MP4 served by the local preview for
success cases, redirected through the test runner, and mocked gateway/network
failures for the terminal fallback cases. Initial sandboxed Firefox tabs
crashed before navigation. Outside the sandbox Firefox opened pages, but
proxy-fulfilling the cross-origin media response prevented playback. A
local redirect fixture resolved that test limitation. Direct R2 also played
in Firefox. The final focused matrix had 68 passes. The native Edge and
Playwright Firefox live tests each requested the gateway once, received
`206`, continued past the second wrap at about 58 seconds, and made no
request to the rollback file. Raw evidence is ignored under
`asset-library/milestone-9-review/hero-r2-integration/`.

- Before publishing, verify full functionality in branded desktop Chrome
  and Microsoft Edge. Verify core functionality in desktop Firefox and Brave,
  including playback, two loop boundaries, poster, reduced motion,
  same-document Home navigation, and clean recovery to a poster under a
  simulated network or quota failure. Verify that those failure paths make
  no application-directed retry or Pages MP4 request. Hosted Chromium and
  Firefox evidence is supporting evidence. It does not certify Chrome, Edge
  or Brave for the future integration.
- macOS Safari is best effort. Prefer readable content, functioning basic
  navigation, and a visible Home poster even if optional media fails.
  Comprehensive Safari verification and iOS/mobile coverage are outside the
  initial release gate. Revisit the debt when explicitly prioritized.
- The 21.6 MB transfer is still substantial. The hosted performance sample
  is limited to one network path. The public gateway can hit Workers Free
  account limits. The existing calculation gives up to 3.2 million gateway
  Class B calls per monthly billing period on the documented Free quotas,
  versus 10 million included Standard R2 Class B operations. Other account
  activity shares that allowance. A budget alert is informational.
- Review acceptance results before separately authorizing publication.
  Roll back via the last approved Pages hero configuration if needed.
  Keep inline Kelly Slab and below-the-fold image scheduling as independent
  follow-ups with separate review and verification.

## Owner acceptance checklist

Use the release preview at `http://127.0.0.1:4340/`. If the preview is
stopped, restart it from the repository root:

```powershell
node node_modules/astro/bin/astro.mjs preview --ignore-lock --host 127.0.0.1 --port 4340
```

1. In desktop Chrome and Edge, cold-load Home with motion enabled. Confirm
   the local poster appears first, video fills the same 16:9 frame, and it
   continues after two loop boundaries.
2. Scroll beyond the hero, then click Home or the logo. Confirm the same
   document returns to the top and the video resumes without restarting.
   Spot-check the same core behavior in Firefox and Brave.
3. Enable reduced motion and reload. Confirm the poster remains visible and
   Network shows no hero MP4 request.
4. Block the gateway MP4 in DevTools and reload. Confirm the poster remains
   visible and the title, résumé and navigation still work. Unblock it,
   click Home without reloading and confirm the failed attempt does not
   restart. A new reload can make a new attempt. Check that no request
   targets the Pages rollback MP4 during the failure run.

Local manual acceptance is complete. The earlier automated run did not
include branded Chrome, and the owner did not separately identify a Chrome
execution in the acceptance record. Do not infer a Chrome result. Keep
separate publication approval and hosted verification open. Continue with
the [approved Home title font optimization](MILESTONE_9_2_INLINE_FONT.md).
