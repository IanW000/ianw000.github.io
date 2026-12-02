# Milestone 8.1 performance and release baseline

Audit started from clean commit `d42bc71` on `feature/website-foundation`.
Milestone 6 is owner-accepted. The verified baseline is 15 portfolio routes,
including ten project pages, 135 Chromium tests, a successful independent
build, 0.01864 peak desktop startup CLS, and no unintended overflow, missing
local resources, or Wix-hosted project navigation. This audit reused the
existing 863-file production build and the accepted regression evidence.
Production code and assets were unchanged.

The owner accepted this audit and its 46 cold-cache Chromium profiling runs
as the Milestone 8.1 laboratory baseline. Milestone 8.1 is closed.

## Resource inventory

Bytes are on disk. Tracked input figures cover `public/` and `src/assets/`
and exclude private originals. Output HTML, JS, and CSS are generated.

| Type | Tracked asset files | Tracked bytes | Output files | Output bytes |
| --- | ---: | ---: | ---: | ---: |
| HTML | — | — | 22 | 1,313,169 |
| CSS | — | — | 4 | 30,010 |
| JavaScript | — | — | 9 | 274,144 |
| Fonts | 8 | 236,448 | 8 | 236,448 |
| Images | 171 | 204,142,237 | 794 | 228,864,462 |
| Videos | 22 | 111,534,497 | 22 | 111,534,497 |
| PDF | 1 | 136,867 | 1 | 136,867 |
| Font licenses | 3 | 13,196 | 3 | 13,196 |
| Total | 205 | 316,063,245 | 863 | 342,402,793 |

The largest files are EasyLife (36,327,921 bytes), Home hero (21,614,261),
and Best Taste (18,142,281). The largest generated images are the
`gr-s-12` PNG (10,609,168 bytes), the business-brand-brochure-3 PNG
(8,736,328), and the `gr-s-13` PNG (8,298,907). For example, the
5,291,292-byte `gr-s-12` input yields four outputs totaling 11,060,054
bytes. The 4,019,054-byte `ux-g-14` input yields eleven totaling
10,290,965 bytes across its placements. Output variants are selected
according to viewport, placement and display state. These totals do not
describe what a visitor transfers.

Byte hashing found no identical tracked asset pairs. Four output pairs
are identical synthetic fixture SVGs, representing just 1,172 extra bytes.
The six verification routes are absent from public navigation but directly
reachable. No other file was classified as unused, since build-time links
alone do not capture selectable candidates or interactive media.

The largest reachable Git blob is the 36.33 MB EasyLife source. It is below
the 50 MiB warning and 100 MiB hard file threshold. The 342.40 MB artifact
is below the 1 GB Pages ceiling. Monthly bandwidth still matters because
it depends on transfer per visit and volume.
[GitHub large files](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github) ·
[GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

## Browser measurement protocol

Production preview on localhost, Windows x64, i7-12700K, Node 26.13.1,
Playwright Chromium 159.0.8154.6, 1440 × 900 at DPR 1. Each trial used a
new browser context with caching disabled. Eight representative routes
had three local runs each. Seven additional routes had one local run each.
Five routes had three constrained trials at 80 ms CDP latency, 10 Mbps
down, 2.5 Mbps up and 4× CPU slowdown. No interaction or scroll preceded
the startup snapshot. Windows were 2.2 s local and 3.6 s constrained.
Transfer is CDP encoded bytes received, including partial in-flight
responses at cutoff. Compare bytes within each profile's identical window.

FCP and the latest observed LCP candidate use browser paint entries. CLS
uses the largest session window without recent input. Blocking is observed
long-task time above 50 ms after FCP within the capture window, a lab
proxy rather than Lighthouse TBT. Script time is CDP ScriptDuration
over the startup capture. No field Core Web Vitals or INP were measured.
Lighthouse could add a repeatable audit and diagnostic trace in 8.2 and
8.4 using a one-off run. Controlled requests and native playback were more
useful for this baseline. [Lighthouse TBT methodology](https://developer.chrome.com/docs/lighthouse/performance/lighthouse-total-blocking-time)

## Local cold startup survey

Times are ms. Bytes are decimal kB. Values are medians except LCP range
and maximum CLS. The constrained summary below uses the same definitions.

| Route | Runs | FCP | LCP (range) | Max CLS | Requests | Total kB | JS kB | Images kB | Script ms |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 3 | 60 | 64 (60–84) | .0008 | 17 | 13,682 | 0 | 715 | 2 |
| Game | 3 | 44 | 44 (44–56) | .0004 | 19 | 742 | 0 | 655 | 1 |
| Graphic | 3 | 36 | 68 (60–80) | .0003 | 32 | 989 | 91 | 785 | 16 |
| UI/UX | 3 | 28 | 60 (60–96) | .0004 | 36 | 968 | 91 | 776 | 16 |
| About | 3 | 96 | 96 (76–96) | 0 | 15 | 140 | 0 | 34 | 1 |
| Other | 1 | 40 | 68 | .0005 | 7 | 109 | 0 | 15 | 2 |
| Tigercat Simulator | 3 | 40 | 40 (36–40) | .0052 | 16 | 535 | 0 | 440 | 2 |
| Scotty | 1 | 44 | 44 | .0049 | 14 | 283 | 0 | 188 | 2 |
| Neon Flash | 3 | 40 | 40 (40–44) | .0017 | 21 | 510 | 0 | 409 | 2 |
| DreadArmilla | 3 | 44 | 44 (44–48) | .0087 | 9 | 285 | 0 | 183 | 2 |
| Neon Break | 1 | 40 | 40 | .0032 | 21 | 759 | 0 | 660 | 2 |
| Dummy Insomnia | 1 | 48 | 48 | .0023 | 18 | 500 | 0 | 403 | 1 |
| Toy Mania | 1 | 36 | 36 | .0005 | 16 | 350 | 0 | 254 | 2 |
| Traffic Jam | 1 | 36 | 36 | .0046 | 16 | 551 | 0 | 453 | 2 |
| Yell Out For Survival | 1 | 52 | 52 | .0026 | 11 | 432 | 0 | 333 | 1 |

Zero external script kB in the table still includes inline code execution.
No qualifying startup long tasks appeared in local runs.
The 6.7 CLS peak at the four desktop widths remains the acceptance reference.

## Constrained desktop

| Route | FCP | LCP (range) | Max CLS | Requests | Total kB | JS / image kB | Script / max blocking ms |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 380 | 592 (556–616) | .0008 | 15 | 4,174 | 0 / 438 | 13 / 25 |
| Graphic | 308 | 516 (500–572) | .0003 | 23 | 604 | 91 / 400 | 83 / 1 |
| UI/UX | 292 | 596 (564–652) | .0004 | 23 | 569 | 91 / 377 | 78 / 0 |
| Neon Flash | 344 | 344 (336–344) | .0017 | 7 | 107 | 0 / 6 | 8 / 11 |
| DreadArmilla | 332 | 332 (328–364) | .0087 | 7 | 108 | 0 / 6 | 8 / 15 |

## Loading findings

- **Home.** In constrained runs, the hero requested video at 394–496 ms
  and poster transfer ended at 490–514 ms. Native metadata became
  available at 996–1,012 ms and the first video frame at 1,048–1,074 ms.
  The first 3.6 s captured about 3.60–3.64 MB of video. Local first frames
  appeared at 124–155 ms with 11.21–12.98 MB of video received by cutoff.
  The CDN-independent local response supported byte ranges (206), with a
  range from zero to the file end. The overlap confirms competition for
  the constrained link. A scheduling comparison is needed to measure its
  effect on LCP and first motion. The visible hero poster selected the
  1440px candidate at DPR 1. Retain accepted autoplay and reduced motion.
- **Graphic and UI/UX.** Initial local raster transfer was about 785 and
  776 kB. One gallery hydrated at startup and pulled about 91 kB external
  JS on each route. UI/UX selected posters around the 660px rendered size.
  Several above- and near-viewport images request despite lazy markup.
  The earlier 6.7 cold scroll-through measured about 1.28 MB of additional
  Graphic raster transfer. Startup requested no opt-in playback. Keyboard
  activation of Font Transforming Art1 and EasyLife initiated one native
  media request per sample. Close detached both players and returned focus.
- **Projects.** The representative project islands remained deferred in
  the startup window. The 6.7 scroll-through confirmed only expected
  automatic loop requests. Spotlight checks opened a professional carousel
  lightbox, switched a Neon Flash thumbnail, and opened animated DreadArmilla
  artwork. Synthetic click-to-visible checks took 41–94 ms across five
  selected controls, including Playwright dispatch and waiting. These
  timings are diagnostic and do not represent INP.
- **Shared resources.** All eight fonts are local WOFF2 with swap behavior.
  Representative gallery/project samples requested around 81 kB of font
  transfer on local cold loads. The browser reported the shared gallery and
  playback CSS as render-blocking even on Home. Combined gallery CSS was
  around 4 kB on representative projects, so code changes there need evidence
  beyond request count. Startup made no cross-origin resource requests.
  Pages cache and encoding headers are unmeasured.

## Stability, accessibility and public surface

- DreadArmilla's 390px shift reproduced at 0.22077 in three normal trials.
  Shift sources included wrapped header list items and the introduction.
  Blocking the web fonts yielded zero in three trials. Delaying them 450 ms
  yielded 0.04944–0.06829, implicating the fallback-to-webfont transition
  and wrap timing. The result matches the 6.4 evidence. The 8.3 matrix
  separates Playwright WebKit from actual Safari. Only Chromium was installed.
- All 15 pages have language, one H1 and one main landmark. Built image
  elements include alt attributes, with empty alt on decorative media to be
  confirmed in context. No duplicate IDs were found in built page markup.
  Sampled text contrasts pass 4.5:1, including cream/navy 18.32,
  accent/navy 6.83, About link blue/navy 6.29 and Contact labels 5.04–7.40.
  Keyboard and reduced-motion regression evidence was reused. Review skip
  navigation, screen-reader ordering, focus and visual contrast states,
  video alternatives, and alt-text quality in 8.4.
- Main routes have titles and descriptions. Project routes have titles
  and lack descriptions. Canonical metadata is emitted only for the Other
  alias. No OG, sitemap or robots file is emitted. Choose the public
  origin before creating these. The static alias retains its canonical,
  refresh and visible native fallback. The release artifact includes six
  verification routes and their data. No private-library path was found
  in generated HTML.
- Contact displays previously approved public details. The local résumé
  has structure tree, marked content, Unicode mapping and language indicators.
  These are preliminary file checks. Verify tagging quality, reading order,
  link access and owner approval of the release copy separately.

## External dependency inventory

Static extraction found 50 unique external links on the portfolio pages,
including native video fallbacks. These cover LinkedIn, GitHub, public
YouTube, itch.io, company and project websites, schools, and both Graphic
Web Design showcases. Activated YouTube uses the privacy-enhanced iframe
and YouTube's playback infrastructure. Local fonts, scripts, images, PDF
and MP4s do not require Wix or a third-party asset server.

The MetaMental and CairDrop Wix destinations are the known subscription
cutover dependency. Check each site's ownership, public availability and
behavior if the subscription changes. If continuity cannot be verified,
obtain owner approval for an alternative before any cancellation. Other
external links remain for the full 8.5 landing and redirect audit. The
retired Taoyou destination was not visited. No external accounts changed.

Raw evidence is ignored under `asset-library/milestone-8-review/` as
`inventory.json`, `performance-raw.json`, `performance-summary.json`,
`release-surface.json`, `initial-accessibility.json` and
`dreadarmilla-font-stability.json`. See the
[implementation proposals and approval gates](MILESTONE_8_ROADMAP.md).
