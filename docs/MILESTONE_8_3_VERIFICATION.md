# Milestone 8.3 layout stability and browser compatibility

Milestone 8.3 is complete and owner-accepted.

Verification started from clean commit `db67473` on
`feature/website-foundation`. The owner-accepted 8.2 baseline contains
15 portfolio routes, 137 Chromium tests and 881 production files
totaling 343,132,772 bytes. The 768px UI/UX candidates remain in place.
The release stays desktop-first, with basic narrow-width safeguards.
The previous accepted peak desktop startup CLS was 0.01864.

## DreadArmilla startup shift

Cold production-preview samples used fresh Chromium contexts at
390 × 844 on Windows 11 Home x64, build 26300. The measurements sum
startup layout shifts without recent input. The delayed case holds
WOFF2 responses for 450 ms. The unavailable case blocks WOFF2.
Three runs per configuration capture the range rather than assuming
a single font-response order.

| Font condition | Control range | Final range |
| --- | ---: | ---: |
| Normal | 0.06829–0.22077 | 0.00898–0.00898 |
| Delayed | 0.22077–0.22077 | 0.00898–0.00898 |
| Unavailable | 0–0 | 0–0 |

At 390px the project title has 354px of content width. At 44px,
Windows system UI bold italic advances 336.66px for DREADARMILLA.
Montserrat Bold Italic advances 377.34px, exceeding the slot and
adding one 53.67px line. The title band grew from 100.67 to 154.34px
and moved the introduction from y=306.67 to y=360.34. Separately,
loading Mitr moved ABOUT from the first navigation row to the second,
from y=107 to y=152. Both phases left the header at 206px high.
Montserrat regular also rewrapped introduction prose, increasing the
introduction from 1,490px to 1,586px in the measured viewport.
Separately delaying Mitr, Montserrat italic, and Montserrat normal
isolated these changes. Preventing label breaks inside navigation
anchors alone left the combined shift at 0.22077.

`src/styles/projects.css` adds an adjusted local fallback for project
H1s below 768px. Arial Bold Italic advanced 354.41px in the same
measurement. The measured ratio of 377.34 to 354.41 gives 106.47%.
The font stack includes the metrically compatible Liberation Sans
Bold Italic as a secondary local source. Montserrat remains first in
the stack. The H1 already has an explicit 1.22 line height, so the
correction needs neither ascent overrides nor a reserved block.
No font bytes, asset variants, preload hints, header styles, document
height constraints, or desktop layout rules changed.
Preloading could move the swap earlier under some conditions. Matching
the advance addresses wrapping even when the webfont is delayed or
unavailable.

At 390px the title now starts and ends at 154.34px. The residual
0.00898 startup CLS comes from Mitr rewrapping the header links within
the unchanged two-row header. At 360px the delayed runs were 0.00507.
At 768px they were 0.01160. At 1440px the delayed range was
0.00874–0.01353 versus 0.01353 in the three fresh controls. Loaded
header, title, introduction and footer rectangles matched the control
on all ten project routes at 390px and for DreadArmilla at 360, 768,
1024, 1280, 1440, 1920 and 3440px. The existing final geometry also
remains the same for the longest title test, Tigercat Simulator, whose
390px fallback now takes three lines from initial rendering.

## Compatibility coverage

The regular Playwright configuration still runs the complete Chromium
regression suite with `npx playwright test --project chromium`.
The focused configuration reuses cross-engine
behavior assertions and adds one lightweight check per production
route. Run the production build before either suite. To run the
focused engine matrix, use
`npx playwright test -c playwright.compat.config.ts --project chromium --project firefox --project webkit`.
The Edge and Chrome projects select only the route smoke tests and
require the relevant branded browser installation.
Use `npx playwright test -c playwright.compat.config.ts --project edge`
for the installed Edge smoke suite.

| Area | Checks in the focused configuration |
| --- | --- |
| All 15 routes | Active navigation, sticky desktop header, four distributed desktop reference viewports, no overflow, all Previous and Next destinations |
| Navigation | Home and Game destinations, reload and history, modified click, Other alias, native fallback, narrow header keyboard checks at 768, 390 and 360px |
| Scroll | Home playback continuity, Contact animation and cancellation, native and reduced-motion placements, portrait clamp and orientation changes |
| Layout and galleries | Standard footer and section spacing, Neon Flash task list, justified gallery proportions, mixed gallery geometry at 1024 and 3440px, density selection, transparent image crossfade, reveal replay, Escape, focus and scroll restoration |
| Playback | Home autoplay and poster fallback, no opt-in requests during startup, local MP4 activation and teardown, muted image animations, reduced motion, professional carousel, deterministic YouTube iframe activation and teardown including the Maxverse cue and offset-free project videos |

Firefox exposes the `playsinline` markup and plays the hero inline.
Desktop Firefox does not expose the same DOM reflection property used
by the original Chromium test. The assertion now reads the attribute.
Firefox also reports fractional `scrollY` even when `scrollHeight` is
integer-valued. The portrait checks round the observed scroll position
to the same CSS-pixel precision and preserve the separate assertions for
footer geometry, no space after the footer, and actual heading position.
The headless Firefox UI/UX geometry probe crashed in the batch
`evaluateAll` operation. The browser log included a software-compositor
warning, but it did not establish the crash's cause. Using individual
Playwright bounding boxes for the same gallery edges preserved the
geometry and overflow assertions and passed both focused widths.

The portrait check also compares a normal page against a no-script
context. Awaiting an in-page font promise stalled in Firefox's
no-script context. Synchronous reads of `document.fonts.status`
from Playwright verified readiness and allowed the same native vs.
scripted comparison to complete.

The original portrait artwork crossfade check could miss the transient
incoming frame between separate automation calls. The test now captures
the outgoing and incoming image rectangles together as that frame
appears. It checks the same portrait and landscape proportions and
centering, plus recovery after a failed incoming image.

Windows WebKit's sandboxed run returned media error 4 before metadata
for the Home MP4. Outside the sandbox, the same production preview
played the approved files. A bare video element loaded the original
EasyLife source at 702 × 1522. During playback in the 720px-high
viewer, this WebKit port reported 332 × 720. The Windows WebKit check
now verifies the exact source, advancing playback and matching decoded
and displayed aspect ratios. The same mechanism could report a
1280px-wide frame for the 1920px Home source, so the equivalent
Home check preserves exact source identity, 16:9 output and continuing
playback. Other engines retain the exact dimension assertions.
Approved video files and player code remain unchanged.

The tested Windows WebKit port's Tab traversal omitted native links.
Its checks focus the relevant native anchors directly and verify
keyboard activation or visible focus. Chromium and Firefox also
exercise ordinary Tab traversal. The overlay navigation test uses
Enter for the focus assertion and still exercises the pointer path
separately. The portrait footer check normalizes signed zero after
rounding the subpixel boundary.

The early Chromium runs recorded intermittent failures in native About
history scroll restoration, the 360px Contact viewport check and a
1440px spacing probe. The history failure received eight isolated
reload and Back/Forward probes, all restoring the expected About position.
The full single-worker suite then passed with its existing navigation
and spacing assertions. The review directory includes the earlier
failed runs for comparison.

### Browser results

Playwright 1.65.1 ran on Windows 11 Home x64, build 26300. The
counts combine the complete suites with focused reruns of the
changed test assertions. Focused Chromium coverage overlaps the full
suite. The per-browser counts represent executions across environments.

Closure review confirmed that the assertion changes preserve the
accepted functional checks. Geometry checks still verify centered
artwork, equal insets, and natural scroll boundaries. Media checks
retain source identity, playback and control behavior while accounting
for the Windows WebKit decoder's reporting. Keyboard checks retain
activation and visible focus. Ordinary link Tab traversal is verified
in Chromium and Firefox, with direct anchor focus in Windows WebKit.

| Browser | Version | Coverage | Passed | Failed | Skipped |
| --- | --- | --- | ---: | ---: | ---: |
| Playwright Chromium | 159.0.8154.6 | Full regression | 140 | 0 | 0 |
| Playwright Chromium | 159.0.8154.6 | Focused matrix | 48 | 0 | 0 |
| Playwright Firefox | 159.0 | Focused matrix | 48 | 0 | 0 |
| Playwright WebKit | 27.2 | Focused matrix | 48 | 0 | 0 |
| Microsoft Edge | 158.0.4370.45 | Route and narrow-width smoke | 18 | 0 | 0 |

Branded Google Chrome was unavailable in the Playwright launch
locations. Its 18 optional smoke cases were unexecuted.
Playwright WebKit on Windows provides engine coverage. Native
Safari, macOS and mobile operating systems remain unverified.
The 106.47% local font adjustment was measured with Windows Arial.
Platforms without either local face continue to use their system
fallback. Native Safari and platform-level keyboard settings remain
release verification follow-ups.

The media tests exercise real local MP4 decoding and deterministic
YouTube iframe fixtures. Live YouTube playback and platform-owned
player UI are outside these results. The only production change is
the project-title font stack.

## Build and repository verification

Strict Astro and TypeScript checks passed. The standard production
build emitted 881 files and 343,136,149 bytes, a 3,377-byte increase
over 8.2. The private-library-independent build emitted 881 files
and 343,136,140 bytes. The byte difference is in generated Astro
island identifiers. The 8.2 poster density tests continue to verify
768px at DPR 1 and 1440px at DPR 2.

Raw layout shifts, font timing, element rectangles and screenshots
are in `asset-library/milestone-8-review/compatibility/`. The loaded
390px control and final PNGs are byte-identical. Test logs and
independent build comparisons are in the same ignored directory.
Git whitespace checks passed. The index is empty, with no media,
dependency, or generated build changes in the intended diff.

## Owner acceptance checklist

- At 390px, open DreadArmilla cold. Confirm the title remains in its
  designed two-line band as Montserrat arrives and the navigation
  remains keyboard usable. Check the accepted layout at a desktop width.
- From Game, activate Contact and confirm smooth placement and focus.
  Repeat at 1080 × 1920 and confirm the footer ends at the natural
  document boundary. Check reduced motion and Back navigation.
- In Graphic and UI/UX, open and close a gallery item by keyboard.
  Confirm focus return, fluid widths and native video controls after
  explicit activation.
- On Home, confirm that the poster and first frame retain their
  accepted composition. On Tigercat and Neon Flash, check carousel
  interaction and the distinctly control-free animated artwork.

The owner passed all manual checks above and an additional cross-browser
spot check. The browser used for the manual spot check was unrecorded.
The owner accepted the documented compatibility limits for the desktop-first
release. Representative live external-media verification carries into
Milestone 8.5, with agreed release checks in 8.6. Milestone 7 remains deferred.
