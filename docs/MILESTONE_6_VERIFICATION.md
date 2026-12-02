# Milestone 6.7 integration verification

Verification started from a clean `c0b2804` working tree on
`feature/website-foundation`. Milestones 6.1–6.6 and all ten project pages
were already owner-accepted. The owner completed the final manual checklist
and accepted all 15 routes, integrated navigation, responsive desktop layouts,
and shared layout, gallery, media, spacing, and navigation conventions.
Milestones 6.1–6.7 are complete and owner-accepted.

## Integrated checks

- The five main pages and ten project details loaded with their expected active
  navigation. Static output contained all canonical routes, 18 Home project
  anchors, ten Game anchors, and twenty reciprocal Previous/Next anchors.
  The legacy `/copy-of-scotty/` page reached `/other/` with JavaScript disabled.
  Chromium covered reloads, history, modified clicks, and native fallbacks.
- The integration audit resolved 752 distinct local HTML-referenced paths
  and checked referenced fragments and generated CSS URLs. No missing target,
  failed local HTTP response, or uncaught page error was recorded. The only
  Wix navigation URLs were the two intentional Graphic Web Design showcases.
- Shared header and footer, heading bands, introduction hierarchy, spacing,
  Done Lists, media titles, arrows, carousels, and gallery composition matched
  the accepted component contracts and regression evidence. The retired
  playback and scroll selectors had no remaining references. No production
  source changes were needed.
- None of the 150 route and viewport samples issued an opt-in playback request
  on load. A 1440px scroll-through on all fifteen routes also issued none.
  Home's hero and visible GIF-style loops loaded as intended. Regression
  coverage verified looping, reduced motion, native player handoff, teardown,
  and offset-free project embeds. The approved Graphic Maxverse cue remains
  48 seconds. The existing live playback evidence was reused.
- Shared 800ms smooth navigation, interruption and focus behavior passed.
  Contact keeps its natural page height after hash navigation at tall
  viewports and stops at the natural scroll boundary when needed.
- No horizontal overflow occurred on any of the fifteen routes at 1920,
  1440, 1280, 1024, or 3440px, in 1080 × 1920 and 1440 × 2560 portrait
  windows, or at 768, 390, and 360px. UI/UX still fills the available width
  within its insets. Earlier owner-approved screenshots remain the visual
  comparison set.

## Final baseline

| Check | Result |
| --- | --- |
| Astro and TypeScript | Passed with no errors or warnings |
| Chromium | 135 passed |
| Standard build | 863 files, 342,402,793 bytes |
| Build without private library | 863 files, 342,402,785 bytes |
| Peak startup CLS at the four desktop references | 0.01864, Yell Out For Survival at 1280 × 720 |

The eight-byte build difference came entirely from generated Astro island
`uid` values in 18 HTML files. Removing those generated values for
comparison made the output identical. The largest output file is the
36,327,921-byte EasyLife video, which loads on activation. Detailed cold
startup and deferred transfer measurements are Git-ignored.

## Limitations and follow-up

- DreadArmilla registered 0.22077 CLS at 390 × 844. The same value and moved
  header and introduction elements reproduced on the accepted 6.4 build.
  Both builds fit the viewport. Desktop results remained below 0.1.
  Carry the finding and narrow-viewport layout stability into Milestone 8.
- Existing source-resolution limits and Wix gallery approximations remain
  documented. Milestone 7 remains deferred under the desktop-first release
  scope. Preserve basic narrow-viewport safeguards.
- Milestone 8 follow-up includes cross-browser and physical-device checks,
  resource transfer and loading optimization, comprehensive external-link
  auditing, SEO, accessibility, and release readiness. Verify both intentionally
  retained Wix Web Design showcases before cancelling the Wix subscription.
  Review treatment of verification routes in the release build. These items
  do not block Milestone 6 closure.

## Owner acceptance checklist (completed)

1. Open Home and Game, follow representative project links, and use Back
   and Forward. Follow Previous from Other and Next from Yell Out For Survival.
2. Open the legacy Other alias directly. Activate a demo and switch to another
   item to confirm the previous player is released.
3. Check Graphic and UI/UX at standard and ultrawide widths. Open a lightbox
   and verify focus returns on close. Spot-check one professional carousel,
   and an animated item with and without reduced motion.
4. Confirm Home and Back to Top, cross-page Contact, and the natural About
   footer boundary in a tall window.

Local evidence is in the ignored `asset-library/milestone-6-review/`
directory as `m67-integration.json`, `m67-cold-transfer.json`,
`m67-narrow-baseline.json`, and `m67-build-difference.json`.
