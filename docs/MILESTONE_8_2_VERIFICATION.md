# Milestone 8.2 performance experiments

Milestone 8.2 is complete and owner-accepted.

Work started from clean commit `1b50c8f` on
`feature/website-foundation`. The owner-accepted 8.1 baseline covers 15
portfolio routes, 135 Chromium tests, and 863 production files totaling
342,402,793 bytes. This stage compares candidates with fresh controls
and preserves the accepted media and layouts.

## Measurement protocol

The experiments use production preview, Playwright Chromium 159.0.8154.6,
Windows x64, the i7-12700K, and 1440 × 900 at DPR 1. Each cold run gets a
fresh browser context with caching disabled. The local window is 2.2 s.
The constrained window is 3.6 s at 80 ms latency, 10 Mbps down, 2.5 Mbps up
and 4× CPU slowdown. Control and candidate cases run in repeated alternating
groups. Archived 8.1 samples remain the historical baseline.

The Home experiment also observes constrained video transfer at 9.5 s
without scroll or interaction. Transfer counters count encoded bytes
received, including partial responses, and distinguish bytes received
through the first presented frame and bytes received later. FCP and the
latest LCP candidate come from browser paint entries. The hero frame
measurement uses the native video frame callback. Metadata, decoded data,
and the playback event are recorded separately. Long tasks and script
duration are lab evidence. The keyboard-to-dialog check is synthetic and
does not measure field INP.

## Candidate configurations

- Home control is the accepted inline player. Poster-first waits for
  `decode()` before attaching the same video source. Render-first adds
  font readiness and a paint opportunity. Neither experiment uses a
  timer to delay source attachment or changes the source file.
- Graphic and UI/UX retain their CSS layouts. One candidate uses native
  `sizes="auto"` for lazy responsive images. A separate candidate applies
  `content-visibility: auto` to measured gallery images on desktop.
  The comparison covers startup and ordinary scroll-through requests.
- The hydration candidate keeps each gallery's current hydration
  directive but dynamically imports the shared lightbox on its first
  use. It is compiled in an isolated production snapshot. The comparison
  includes first keyboard activation and focus on return.

Experimental pages, partial and extended network timings, and the separate
viewer build are Git-ignored under `asset-library/milestone-8-review/experiments/`
or generated output. The raw data records per-run paint candidates, selected
images, bytes, and task and timing evidence.

## A — Home hero scheduling

Three cold runs per mode and strategy. Times are milliseconds and transfer
is decimal MB. Cells show medians and timing ranges. Local and constrained
startup byte windows are 2.2 s and 3.6 s respectively.

| Profile / strategy | FCP | LCP [range] | First frame [range] | Startup total / video | Video at 9.5 s |
| --- | ---: | ---: | ---: | ---: | ---: |
| Local control | 64 | 64 [52–92] | 139 [131–161] | 13.682 / 12.845 | — |
| Local poster-first | 56 | 56 [56–60] | 136 [125–144] | 13.683 / 12.845 | — |
| Local render-first | 68 | 68 [56–76] | 167 [163–169] | 13.683 / 12.845 | — |
| Constrained control | 376 | 568 [556–576] | 1,060 [1,056–1,082] | 4.161 / 3.600 | 10.882 |
| Constrained poster-first | 360 | 548 [540–560] | 1,052 [1,027–1,066] | 4.184 / 3.623 | 10.895 |
| Constrained render-first | 368 | 572 [536–600] | 1,070 [1,046–1,088] | 4.152 / 3.591 | 10.889 |

The constrained control began video at 407ms median while the poster
finished at 500ms. The overlap was 73–109ms. Poster-first requested video
at 533ms, after poster transfer finished at 485ms. Render-first attached
at 576ms, after the 505ms median poster transfer. Both removed the overlap.
The last LCP candidate was the hero poster in constrained runs. Approximate
video transfer through the first presented frame was 458, 454 and 454 kB
respectively, with overlapping trial ranges. The underlying fast-start
MP4 has its metadata at the beginning and did not change.

The poster-first constrained LCP improvement was 20ms (3.5%), within
overlapping trial ranges. The first frame showed no reliable improvement.
The longer transfer window showed effectively the same cost, so the request
ordering change did not eliminate bytes. Render-first added 28ms to the
local median first-frame time without improving constrained LCP. The
constrained median blocking proxy was 12–13ms and peak CLS was 0.00084
for each arm. **Retain the accepted hero loader.**

## B — Gallery image requests

At 1440px, the Graphic control fetched all 18 sampled commercial thumbnails
in the local startup window, including images starting around document
Y=3800. UI/UX fetched both app posters and all 16 Game UI thumbnails.
The constrained profile fetched fewer because browser scheduling changed.
The target pages use one measured layout per collection and native lazy
loading. The request traces did not show hidden alternate layouts fetching
duplicate images or lightbox display derivatives downloading at startup.

| Profile / route | Control image kB | Auto sizes image kB | Visibility image kB | Control / auto / visibility LCP |
| --- | ---: | ---: | ---: | ---: |
| Local Graphic | 785 | 785 | 785 | 68 / 64 / 64 ms |
| Local UI/UX | 776 | 776 | 776 | 64 / 64 / 72 ms |
| Constrained Graphic | 400 | 400 | 400 | 508 / 512 / 504 ms |
| Constrained UI/UX | 377 | 377 | 377 | 608 / 596 / 604 ms |

Both candidates left the median startup image bytes unchanged. The local
scroll-through totals were also unchanged at about 2.06 MB on Graphic
and 776 kB on UI/UX. Constrained scroll-through totals varied with
transfer progress during the observation. There is no evidence of images
eliminated from the request sequence. Keep the existing explicit sizes
and lazy-loading behavior.

## C — Gallery hydration and shared resources

The viewer split reduced startup JS from 91.4 to 81.4 kB on each route.
That moved code to the first viewer activation. Median script execution
improved by only about 1ms locally and 2–3ms under the constrained profile.
Each route still hydrated one gallery during startup.

| Profile / route | LCP control → split [ranges] | Keyboard to dialog control → split [ranges] |
| --- | --- | --- |
| Local Graphic | 64 [60–80] → 64 [60–72] ms | 19 [19–23] → 315 [315–318] ms |
| Local UI/UX | 68 [64–84] → 68 [64–96] ms | 19 [19–21] → 328 [326–329] ms |
| Constrained Graphic | 508 [504–572] → 496 [492–560] ms | 65 [60–67] → 451 [450–523] ms |
| Constrained UI/UX | 588 [576–612] → 600 [596–628] ms | 66 [65–72] → 394 [392–399] ms |

**Reject the deferred viewer chunk.** Its 10 kB initial transfer saving is
small relative to the first-open penalty. Retain viewport-driven hydration
and the existing viewer bundle. Changing gallery islands to unconditional
or idle hydration would trade that viewport gate for work the visitor
may never need. No font or CSS priority change was justified by these
traces. The 390px font-swap stability follow-up remains in 8.3.

## Selected optimization — UI/UX thumbnail sizing

The 480px to 960px step oversupplied many UI/UX thumbnail slots. The
EasyLife and Best Taste posters each render at 660 CSS pixels at 1440px
and DPR 1. Both now select 768px instead of 960px. At DPR 2 both still
select 1440px. The final build was compared against the unchanged
control in three cold runs for each version and network profile.

| UI/UX measure | Local control → final | Constrained control → final |
| --- | --- | --- |
| FCP, median [range], ms | 44 [36–68] → 32 [28–36] | 280 [276–304] → 288 [280–300] |
| LCP, median [range], ms | 64 [64–80] → 64 [64–72] | 620 [600–620] → 572 [548–588] |
| Startup image bytes | 775,978 → 648,418 | 377,067 → 319,693 |
| Startup total bytes | 967,614 → 840,437 | 568,703 → 511,712 |
| Image bytes through scripted scroll, median | 775,978 → 648,418 | 692,712 → 620,730 |

Startup image transfer fell 16.4% locally and 15.2% under throttling.
Total startup transfer fell 13.1% locally and 10.0% under throttling.
The constrained median LCP change is an observation from three cold runs
per configuration. The sample does not establish statistical significance.
Constrained scroll-through totals ranged from 686,554–695,712 bytes for
the control and 618,854–629,798 for the final build. The savings persisted
as more tiles loaded. Startup CLS stayed at approximately 0.00044, and
startup JavaScript transfer stayed at 91,409 bytes. Neither profile
requested opt-in playback media before activation.

Graphic's intermediate-width prototype reduced local startup image
transfer from 785,359 to 693,867 bytes. Constrained startup image
transfer fell from 399,861 to 383,971 bytes and median LCP went from
504 to 520 ms. Given the smaller constrained saving and lack of a
positive LCP signal, Graphic keeps its existing thumbnail sizes.
Single-pair final production spot checks on Graphic, Neon Flash, and
DreadArmilla found identical startup image, JS and CSS bytes on each
route. These spot checks establish resource parity only.

`src/components/gallery/Gallery.astro` supports optional extra thumbnail
widths alongside its existing candidates. The list stays sorted,
deduplicated and capped at source width. Only the two galleries in
`src/pages/ui-ux.astro` opt into 768px. Display images, the layout,
compression quality and source assets retain their accepted settings.
`tests/main-pages.spec.ts` verifies poster selection at both tested
display densities.

At 1024, 1280, 1440, 1920, 3440 and 390px at DPR 1, plus 1440px at DPR 2,
before and after tile and image rectangles matched exactly and the
page had no horizontal overflow. No newly selected intermediate
candidate fell below its rendered pixel demand. Side-by-side Mobile
App UI captures at 1440px and 3440px are in the ignored review directory,
`asset-library/milestone-8-review/experiments/`, alongside raw
measurements and geometry records.

## Final validation

- Strict Astro and TypeScript checks passed. Chromium passed all 137
  tests, including both new density cases.
- Standard production build emitted 881 files and 343,132,772 bytes.
  The 18 additional thumbnails account for the 729,979-byte net increase
  over the accepted build. The owner accepted this storage increase in
  exchange for lower browser transfer.
- The private-library-independent build emitted 881 files and
  343,132,763 bytes. These builds include the existing verification
  routes, whose release exclusion is deferred.
- The native Home loading schedule remains in place. Large on-demand
  display derivatives and narrow-viewport layout stability remain
  outside the retained optimization.
- Git whitespace checks passed. Raw profiling evidence, temporary scripts,
  and generated files remain ignored. The index is empty.

## Owner acceptance checklist

- On `/ui-ux/`, inspect both app posters and the Game UI gallery at
  1440px and on a high-density or ultrawide display. Confirm framing,
  readability and fluid composition.
- Open a Game UI artwork by keyboard and close it. Confirm the display
  image detail and focus return. Activate a showcase video and confirm
  native controls.
- On Home, verify the poster-to-video transition and that a same-page
  Home navigation leaves playback running.

The owner passed all manual checks, including desktop and ultrawide image
quality, lightbox behavior, keyboard focus restoration, and native showcase
video playback. Milestone 8.3 carries forward the DreadArmilla narrow-width
CLS investigation, font swap and header wrapping, and cross-browser
compatibility checks. Milestone 7 remains deferred.
