# Milestone 9.2 Home image scheduling

**Owner accepted the existing native schedule.** The owner passed cold
startup, immediate scrolling to Neon Flash and image availability, the
existing scroll fade, and project image and link navigation. The 200 px
deferral improved constrained startup, but it made the first project
preview unavailable on an immediate scroll in a normal-network trial where
the baseline already had it ready. It also consistently extended the
constrained immediate-scroll wait. Keep the owner-accepted R2 hero, inline
Home title and native image scheduling. No production scheduling change
was retained. Integrated release verification remains a separate gate.

## Baseline and candidates

The comparison used the current local release, including the owner's
accepted inline Home font and 1080p60 R2 hero. The hero poster is eager and
high priority. Featured cards and project previews use responsive native
lazy images. Chromium promoted the visible featured cards from Low to High
in the 1440 px normal baseline. At 3440 × 1440 those cards were initially
below the fold. The Neon Flash preview was below the fold in all five
tested viewports.

| Viewport | Featured cards top | Neon Flash preview top |
| --- | ---: | ---: |
| 1024 × 768 | 575 px | 989 px |
| 1280 × 720 | 584 px | 998 px |
| 1440 × 900 | 698 px | 1,112 px |
| 1920 × 1080 | 968 px | 1,382 px |
| 3440 × 1440 | 1,823 px | 2,237 px |

The baseline requested Neon Flash at Low priority and delivered 188,473
encoded bytes in the 2.2 s startup window at 1440 px. That request
overlapped the R2 video in all three runs on each profile. On the normal
profile the eager poster had already finished. On the constrained profile
the Neon Flash request also overlapped the poster. Normal conditions
additionally prefetched Traffic Jam and Neon Break. They were left alone
in the experiment to isolate the first preview's effect.

- **Native `fetchpriority="low"`.** Already the observed Chromium priority
  for this preview. A constrained diagnostic preserved the same request
  count and transfer size and started the video at 1,284 ms, within the
  baseline range.
- **350 px proximity pilot.** The request still began during startup at
  1440 × 900 because the preview was only 212 px below the viewport. It
  delivered the same startup image bytes.
- **200 px proximity candidate.** A temporary HTML variant reused the
  earlier experiment's approach. It deferred only Neon Flash's existing
  responsive URL and used a viewport-relative threshold. It retained the
  native image dimensions and added a no-script image in the experiment.
  It did not depend on the hero's progress or use a fixed delay.

## Startup measurements

Chromium on Windows, fresh contexts, local release HTML and image assets,
and the live R2 URL in both variants. Each startup configuration ran
three times in alternating order at 1440 × 900, DPR 1. Normal conditions
were unthrottled. The constrained setting used Chromium network emulation
at 8 Mbps down, 2 Mbps up, and 100 ms added latency. Request counts and
encoded image transfer are for the first 2.2 s. Paint and first-frame
metrics are medians from the initial 6 s observation without scrolling.
The first video frame is a presented frame callback after the hero is
revealed. The data are local lab measurements, with no field claims.

| Profile and variant | Image requests | Image bytes | FCP | LCP | Hero first frame, median [range] |
| --- | ---: | ---: | ---: | ---: | ---: |
| Normal baseline | 8 | 713,838 | 76 ms | 76 ms | 349 ms [313–376] |
| Normal 200 px | 7 | 525,365 | 76 ms | 76 ms | 280 ms [268–450] |
| Constrained baseline | 6 | 437,461 | 328 ms | 772 ms | 1,284 ms [1,280–1,295] |
| Constrained 200 px | 5 | 248,988 | 340 ms | 696 ms | 1,083 ms [1,070–1,091] |

The deferred preview accounted for the 188,473-byte startup reduction
on both profiles. Once the visitor scrolled, the browser requested the
same asset, so the saving applied to startup or to visits that never
approached it. Startup CLS and observed post-start playback waiting
were zero across these runs. Normal first-frame ranges overlapped.

## Scroll and visual checks

With the live hero enabled at 1440 × 900, an immediate jump at DOM ready
introduced 42 ms of image unavailability on the normal path where the
baseline was already ready. Both variants were ready on the ordinary
normal-network scroll. On the constrained path, the median immediate
wait was **737 → 787 ms** and the ordinary scroll wait was
**350 → 367 ms** across three samples per variant. These measurements
start when the preview enters the viewport and end when the image becomes
available. They include existing baseline wait on the constrained path.

Across the five desktop sizes, the loaded image retained its responsive
URL and dimensions. Reduced-motion scroll checks held the layout and
settled preview screenshots matched pixel-for-pixel at 1440 × 900 and
3440 × 1440. The no-JavaScript baseline loaded the full-size project image
in the correct column. The experimental no-script image loaded but its
layout differed, providing another reason to keep the existing native
markup. None of the experiment HTML or scripts is part of the release.

## Verification and owner review

- Strict Astro and TypeScript checks passed. All **12 focused Chromium
  Home checks** and **6 release artifact checks** passed. Production source
  and the native image scheduling are unchanged in this phase. The accepted
  838-file release artifact was reused.
- Raw timings, viewport captures and comparison PNGs are in the ignored
  `asset-library/milestone-9-review/image-scheduling/` review directory.
  Browser lazy-loading thresholds are engine- and network-dependent.
  The constraint profile shaped a local image server and the live R2
  request, so it does not establish hosted Pages image delivery timings.
- At the [local preview](http://127.0.0.1:4340/), cold-load Home at your
  usual desktop width. Confirm the poster, inline title and R2 hero appear
  as accepted. Scroll promptly to Neon Flash, verify the preview and
  fade, then open its project link. At a wide viewport, confirm that
  featured cards and previews look as expected as they enter view.
  Optionally disable JavaScript briefly and check that the project image
  and link remain available.

All independent Milestone 9.2 performance remediation is now owner-accepted
in the local preview. Integrated release verification is tracked separately
in the [release candidate report](MILESTONE_9_2_INTEGRATED_RELEASE.md).
