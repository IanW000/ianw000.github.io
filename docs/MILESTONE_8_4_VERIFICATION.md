# Milestone 8.4 accessibility and SEO verification

Milestone 8.4 is complete and owner-accepted.

Implementation started from clean commit `ab4ca47` on
`feature/website-foundation`. The owner-accepted baseline included 15
portfolio routes, six verification pages, 140 Chromium tests, 48 focused
tests per engine, 18 Edge smoke tests, and 881 build files totaling
343,136,149 bytes. The accepted DreadArmilla narrow-title fallback and
UI/UX thumbnail optimization remain in place.

## Owner decisions and review scope

- Use `https://www.ianwang.info` as the canonical origin with
  trailing-slash page URLs. The intended apex-to-www redirect belongs
  to the later hosting and domain work.
- Use **Game Developer & Software Developer** for professional
  positioning. Home uses the approved title and supplied description.
- All 15 public pages receive individual metadata. The default social
  image derives from the approved Home poster. Each project uses an
  approved listing image.
- Keep verification sources accessible in local development and test
  builds. Publish only the contents of the release artifact after
  deployment is separately authorized.

## Accessibility audit and corrections

The audit applied relevant [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/)
criteria using Playwright, isolated axe-core 4.14.1, code and DOM review,
and scripted keyboard checks in Chromium 159.0.8154.6 on Windows 11.
Axe scanned all 15 public routes at 1440 × 900 and 390 × 844, plus open
Graphic and UI/UX dialogs at desktop, before and after the changes.
The scans used A, AA and best-practice rules, with reduced motion for
repeatable image and control states. This evidence is a scoped audit.
Screen-reader output and complete WCAG conformance remain unverified.

| Finding | Relevant criterion or check | Affected pages | Result and release impact |
| --- | --- | --- | --- |
| Link-name override omitted visible role text on ten project cards | 2.5.3 Label in Name | Game | Native link names now use visible title and role together. Artwork and visual text are preserved. |
| Nested regions repeated the same accessible landmark names | Landmark naming best practice | Graphic, UI/UX | Retained the named interactive gallery landmarks and their surrounding semantic headings. |
| Both app poster alternatives repeated the adjacent captions | 1.1.1 and axe redundancy check | UI/UX | Added short descriptions of the actual EasyLife and Best Taste storyboards. |
| Thumbnail selector named a generic container | 4.1.2 Name, Role, Value | Graphic, Neon Flash | Added a named group for thumbnail buttons. Existing pressed state and live selected-title announcement remain. |
| Project-Based Experience label had a 4.23:1 contrast ratio at 12px | 1.4.3 Contrast (Minimum) | About | Owner-approved change to `#595959` on unchanged `#e7d5b4` reaches 4.86:1. |
| Continuous background motion lacks persistent user control | 2.2.2 Pause, Stop, Hide | Home, professional project carousels, and galleries with looping artwork | The owner deferred additional pause controls for this release. The finding remains open. |
| Keyboard users had to traverse repeated navigation | 2.4.1 Bypass Blocks | All 15 public pages | Added a native, focus-revealed Skip to Main Content link ahead of the header. |

Each audited page exposed an English document, one main landmark and
one H1, and every inspected image had an alt attribute. Audit follow-up
should distinguish decorative artwork from meaningful image descriptions
and complex image-based documents. The earlier axe run reported the
About legend violation at both widths. Contrast on imagery, including
the Home navigation and hero text over moving frames, needs visual
review beyond solid-color checks. Automated rule passes cover the
sampled states.

Keyboard sampling covered 22 successive Tab activations on nine
representative routes at 1440px. All 198 measured targets had visible
focus. None was fully covered by the header. Small targets in the
sample were text links. The scans reported no target-size violation in
the sampled states. Existing regression checks verify lightbox focus
containment, Escape, background isolation, focus return, reduced
motion, and Contact scrolling. These results leave room for manual
assistive-technology and dynamic contrast checks before release.

### Owner decisions for the final refinement

- **About contrast.** Changed only the Project-Based Experience
  legend text. The background, typography and layout are preserved.
- **Continuous motion.** The owner chose the existing autoplay,
  looping, hover pause, offscreen and reduced-motion behavior for
  the current release. The existing motion behavior and native player
  controls are preserved. Continuous motion remains a known
  WCAG 2.2 SC 2.2.2 limitation.
  See [W3C guidance on Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html).
- **Keyboard bypass.** All public pages expose the skip link with a
  native fragment destination and focusable main landmark. The link
  is fixed and clipped until focused, then uses the existing cream,
  navy and pink choices. The destination uses the existing header
  height as the desktop scroll margin, with a 12px narrow margin.
  The link works without JavaScript and its focus state occupies no
  document space.

### Media and document alternatives

The local showcase inventory covers the two Graphic type-animation
clips, EasyLife, Best Taste, and Neon Flash UI Closeup on UI/UX.
None has a local WebVTT track. FFmpeg measured the first four sound
tracks at its −91 dB detection floor. The closeup peaked at −18.1 dB
and needs review for meaningful audio and captions. Meaningful
visual-only sequences need a text or audio alternative as applicable.
The existing EasyLife
and Best Taste descriptions summarize their projects. A complete
alternative requires source review. Native player controls are retained.

The no-script source audit recorded 20 project YouTube placements,
four on Graphic and one on UI/UX. The verified coverage is on-demand
iframe handoff and teardown using fixtures. Audit live caption and
audio-description availability and meaningful content during the
external-media checks in 8.5. The Home backdrop is decorative. The
résumé PDF and graphic résumé remain approved assets. The PDF contains
structure and language declarations. Reading order, structure quality,
and the graphic résumé's equivalent text still need targeted review.
The open alternatives and motion findings preclude a full conformance claim.

## SEO and structured data

`src/data/seo.ts` supplies the typed route inventory to BaseLayout and
the sitemap endpoint. Project titles use the registry and preview
sources use the Game listing artwork. `SeoHead.astro` emits canonical,
indexing, Open Graph and social-card tags in static HTML. Main pages
use the common social image. Project variants are JPEG, preserve
aspect ratio, and cap width at the source width or 1200px. No image
URL depends on Wix or the private library.

Home's JSON-LD defines `WebSite` and `Person`. About defines
`ProfilePage` with the same Person ID and the existing LinkedIn link.
Minimal structured data avoids assuming authorship of collaborative
projects. The release tests parse the JSON and verify the identity
references. Search-engine ingestion and social platform preview
rendering remain outside local verification.

## Release surface

- `npm run build` produces `dist/`, the release-safe default.
- `npm run build:verification` produces `dist-verification/`.
  `npm run preview:verification` serves that separate artifact.
- `npm run dev` injects the fixtures into the local development router.
  The same registration is enabled by `astro.verification.config.mjs`
  for verification builds. Fixture pages and the sample SVG endpoint
  live under `src/verification/`, outside file-based public routing.
- `npm run test:e2e` builds and tests the verification artifact.
  After that build, run
  `npx playwright test -c playwright.compat.config.ts --project chromium --project firefox --project webkit`
  and optionally `--project edge` in a separate invocation.
- `npm run test:release` builds and tests the public artifact without
  JavaScript.

Excluded HTML routes are `/foundation-check/`, `/foundation-state-check/`,
`/gallery-check/`, `/gallery-check/synthetic/`, `/gallery-check/media/`,
and `/gallery-check/project-video/`. The fixture SVG endpoint
`/gallery-check/[sample].svg` and fixture-only derivatives are also
excluded. Asset generation follows the release route graph.

The release sitemap contains exactly 15 absolute canonical URLs.
`robots.txt` points to the approved canonical sitemap. The static
`/copy-of-scotty/` alias remains accessible with a native fallback,
identifies `/other/` as canonical, and is absent from the sitemap.
The artifact applies the canonical policy without conflicting noindex
instructions on that alias.

## Metadata inventory

All routes use `https://www.ianwang.info` plus the path shown.


| Route | Title | Description |
| --- | --- | --- |
| `/` | Ian Wang \| Game Developer & Software Developer | Explore Ian Wang's portfolio of game development, software development, industrial simulation, technical art, and interactive experiences using Unity, Unreal Engine, C#, and C++. |
| `/game/` | Game Development Portfolio \| Ian Wang | Browse Ian Wang’s professional and independent work in gameplay programming, industrial simulation, and game design. |
| `/graphic/` | Graphic Design & Technical Art \| Ian Wang | Explore Ian Wang’s graphic design portfolio, including commercial artwork, photography, 3D animation, procedural art, and web design. |
| `/ui-ux/` | Mobile App & Game UI/UX Design \| Ian Wang | See Ian Wang’s EasyLife and Best Taste mobile app presentations and a gallery of game interfaces, wireframes, and mockups. |
| `/about/` | About & Contact \| Ian Wang | Learn about Ian Wang’s education, professional experience, and project skills in game and software development, and find contact information. |
| `/other/` | Other \| Ian Wang | Explore four smaller projects by Ian Wang, from a C++ Bomberman-style game and Unreal multiplayer Pong to Unity VR and a 2D puzzle game. |
| `/tigercat-simulator/` | Tigercat Simulator \| Ian Wang | See Ian Wang’s software development work on the Tigercat Forestry Simulator, an operator-training platform built with Unity and Vortex Studio. |
| `/scotty/` | Scotty \| Ian Wang | Explore Ian Wang’s Unity gameplay programming for Scotty, including quests, player input, locomotion, and camera controls. |
| `/neon-flash/` | Neon Flash \| Ian Wang | Follow Ian Wang’s solo development of Neon Flash in Unreal Engine 5 through gameplay demos, screenshots, and a development task list. |
| `/dreadarmilla/` | DreadArmilla \| Ian Wang | Explore DreadArmilla, Ian Wang’s solo Unity game about surviving an insect invasion, with gameplay videos, screenshots, and development notes. |
| `/neon-break/` | Neon Break \| Ian Wang | See Ian Wang’s interface art and programming for Neon Break, with gameplay footage and screenshots of the neon-styled game. |
| `/dummy-insomnia/` | Dummy Insomnia \| Ian Wang | Explore Ian Wang’s UI art, UI programming, and environment art for Dummy Insomnia through gameplay footage and project screenshots. |
| `/toy-mania/` | Toy Mania \| Ian Wang | See Ian Wang’s UI art, UI programming, and 2D art for Toy Mania, alongside the game’s development notes, video, and screenshots. |
| `/traffic-jam/` | Traffic Jam \| Ian Wang | Explore Traffic Jam, a Unity game directed and lead-programmed by Ian Wang, with its development notes, demos, and screenshots. |
| `/yell-out-for-survival/` | Yell Out For Survival \| Ian Wang | See Ian Wang’s direction, programming, level design, and art for Yell Out For Survival, with its gameplay video and development breakdown. |

## Social preview inventory

The owner-selected local `social preview reference.png` was inspected before composition. The mockup card guided alignment, scale and city visibility. Its surrounding screenshot margins and content were excluded. The reference remains in the ignored review directory.

The [full-resolution candidate](../public/images/social/portfolio-preview.jpg) is a 1200 × 630 JPEG at 214,723 bytes. The existing Home poster fills the canvas at its original aspect ratio with a centered vertical trim and a light navy gradient. The Home video, visible Home title and poster remain unchanged.

- Ian Wang uses the actual Home Kelly Slab font and synthesized 700 italic treatment at 231.57px with 0.9 line height and `#FA4ED0`. The measured glyph span is 973.48px, approximately 81% of the card, optically centered near x=607px. The title box begins at y=133px.
- The title reproduces the six Home shadow layers. These use `1px 1px #c8c8c8`, `0 2px #b4b4b4`, `0 3px #a0a0a0`, `0 4px rgb(140 140 140 / 50%)`, `0 0 #787878`, and `0 5px 10px rgb(0 0 0 / 50%)`.
- The single centered professional title uses Montserrat 700 at 40px with 1.2 line height and `#F6F3ED`. Its box begins at y=454px. The card contains only the two text lines and the approved background.

The [360 × 189 thumbnail](../asset-library/milestone-8-review/accessibility-seo/social-preview-thumbnail.jpg) and [preview contact sheet](../asset-library/milestone-8-review/accessibility-seo/social-preview-contact-sheet.jpg) are local review evidence.

| Route | Approved source | JPEG dimensions | Bytes | Image alternative text |
| --- | --- | --- | ---: | --- |
| `/` | Home hero poster | 1200 × 630 | 214,723 | Ian Wang, Game Developer & Software Developer, over a neon-lit cityscape. |
| `/game/` | Home hero poster | 1200 × 630 | 214,723 | Ian Wang, Game Developer & Software Developer, over a neon-lit cityscape. |
| `/graphic/` | Home hero poster | 1200 × 630 | 214,723 | Ian Wang, Game Developer & Software Developer, over a neon-lit cityscape. |
| `/ui-ux/` | Home hero poster | 1200 × 630 | 214,723 | Ian Wang, Game Developer & Software Developer, over a neon-lit cityscape. |
| `/about/` | Home hero poster | 1200 × 630 | 214,723 | Ian Wang, Game Developer & Software Developer, over a neon-lit cityscape. |
| `/other/` | ga-s-08.webp | 1200 × 563 | 38,696 | Illustration of a laptop displaying code beside a game controller. |
| `/tigercat-simulator/` | tigercat-feature.jpg | 1200 × 675 | 241,401 | Tigercat training simulator with forestry machinery on the display and an operator at the controls. |
| `/scotty/` | ga-p-02.webp | 1200 × 403 | 116,230 | Scotty, a black dog, in a colorful landscape with an oversized bone. |
| `/neon-flash/` | ga-s-01.webp | 1200 × 576 | 150,312 | Neon Flash logo beside an armored figure on a neon-lit street. |
| `/dreadarmilla/` | dreadarmilla-feature.webp | 920 × 518 | 84,243 | DreadArmilla emblem and title against a dense network of industrial pipes. |
| `/neon-break/` | ga-s-03.webp | 1200 × 785 | 216,541 | Glowing figure in a cyan wireframe city beneath the Neon Break title. |
| `/dummy-insomnia/` | ga-s-04.webp | 1200 × 675 | 105,569 | Dummy Insomnia title above a shadowy corridor with a figure on the floor. |
| `/toy-mania/` | ga-s-05.webp | 1200 × 674 | 134,401 | Toy Mania title spelled in blocks above a teddy bear in a decorated room. |
| `/traffic-jam/` | ga-s-06.webp | 1200 × 675 | 119,908 | Traffic Jam title against a yellow pattern of pedestrians, cars, and road signs. |
| `/yell-out-for-survival/` | ga-s-07.webp | 1200 × 675 | 149,785 | Yell Out For Survival title above three panels of different game creatures. |

## Initial integrated verification

Strict Astro and TypeScript checks passed. Playwright 1.65.1 ran on
Windows 11 Home x64. The Chromium suite includes all 140 baseline
checks and three new accessibility checks.

| Suite | Browser version | Passed | Failed | Skipped |
| --- | --- | ---: | ---: | ---: |
| Verification regression | Chromium 159.0.8154.6 | 143 | 0 | 0 |
| Focused compatibility | Chromium 159.0.8154.6 | 51 | 0 | 0 |
| Focused compatibility | Firefox 159.0 | 51 | 0 | 0 |
| Focused compatibility | WebKit 27.2 | 51 | 0 | 0 |
| Route and narrow-width smoke | Edge 158.0.4370.45 | 18 | 0 | 0 |
| Public artifact without JavaScript | Chromium 159.0.8154.6 | 3 | 0 | 0 |

Firefox and WebKit used an unsandboxed run to preserve the tested
Windows browser and MP4 environment. Windows WebKit, branded Chrome
availability and native Safari limits carry forward from 8.3.
The focused suite overlaps the full Chromium suite.

| Artifact | Files | Bytes |
| --- | ---: | ---: |
| Public release | 837 | 342,308,577 |
| Verification build | 894 | 344,668,805 |
| Private-library-independent release | 837 | 342,308,578 |

The two release artifacts matched after normalizing generated Astro
island IDs. Compared with verification, the public artifact has
57 fewer files overall. The six fixture directories, 30 synthetic SVG
files, and fixture-only code and derivatives were absent. Production
requests returned 404 for the six fixture pages and sample endpoint.
An isolated local development run returned 200 for all seven requests.

All 15 sitemap destinations loaded locally and rendered unique titles
and descriptions, canonical URLs, absolute social image URLs, alt text,
and accurate JPEG dimensions without JavaScript. Local HTML and CSS
references resolved and the release checks found no new external asset
dependencies. The local public preview passed 85 route and viewport
checks with no horizontal overflow. The portrait and ultrawide checks
included Home, Graphic, UI/UX, About, and DreadArmilla.

UI/UX still selected the accepted 768px app posters at DPR 1 and 1440px
at DPR 2. DreadArmilla measured 0.00898 CLS in three normal and three
delayed-font runs at 390px, and zero in three blocked-webfont runs.
Git whitespace checks passed, with an empty index. Raw audits, test
logs, contact sheets, and temporary scripts are in the ignored
`asset-library/milestone-8-review/accessibility-seo/` directory.

## Final design refinement verification

The updated axe-core run scanned the same 32 page and dialog states
and reported zero automated violations. About's approved foreground
`#595959` on `#e7d5b4` measures 4.86:1, up from 4.23:1. The motion,
media alternative, document accessibility and assistive technology
limits remain as described above.

An explicit tab stop exposes the native skip link in Windows WebKit's
default traversal. Chromium, Firefox and Windows WebKit confirmed
that the first Tab reveals the link without main-content reflow and
Enter focuses main without JavaScript. The checks covered Home, Game,
narrow About and Neon Flash. Chromium and Firefox also verified the
next Tab reaches the first link within main.

Strict Astro and TypeScript checks passed. All 145 Chromium
regression tests passed, including the new contrast and bypass checks.
Chromium 159.0.8154.6, Firefox 159.0 and Windows WebKit 27.2
each passed nine focused refinement checks, with one additional
successful final first-Tab rerun per engine. These reruns overlap
the focused checks. The Edge 158.0.4370.45 smoke results above are
from initial verification. Three release
artifact tests passed. The six verification pages and synthetic
assets remain excluded. The ten project card JPEGs matched their
pre-refinement SHA-256 hashes. The source media and SEO tags were
preserved, including the default card's stable image URL.

| Final artifact | Files | Bytes |
| --- | ---: | ---: |
| Public release | 837 | 342,374,301 |
| Verification build | 895 | 344,657,974 |
| Private-library-independent release | 837 | 342,374,302 |

The Git index is empty and whitespace checks passed. The original
mockup, thumbnail, audit output, test output and generated artifacts
remain ignored. The production image is the only social asset changed
by this refinement.

## Owner manual review

- Review the 15 titles and descriptions and the default plus ten
  project preview selections above. The canonical origin is already
  approved.
- In [local release preview](http://127.0.0.1:4365/), verify native
  Home, Game and project navigation, then try the
  [legacy alias](http://127.0.0.1:4365/copy-of-scotty/) and confirm it
  reaches Other. Browse the [sitemap](http://127.0.0.1:4365/sitemap.xml)
  and try a fixture URL, such as `/gallery-check/`.
- Exercise keyboard Game cards, Graphic and Neon Flash video
  selectors, and UI/UX artwork. Check spoken names where a screen
  reader is available. Check native video controls, Escape, and
  focus return.
- On at least one public route, press Tab from arrival, verify the
  skip link reveals, then press Enter. Confirm focus moves to main
  and the next Tab skips header links. Review the About contrast
  and the documented remaining motion, media and document limits.

The owner completed the manual checks and accepted the 15 pages'
titles and descriptions, canonical origin and URL policy, the revised
default social image and its thumbnail readability, all ten project
previews, About contrast, keyboard bypass, existing Home and automatic
motion behavior, build separation and documented accessibility limits.
Live external-media and caption checks carry into Milestone 8.5.
