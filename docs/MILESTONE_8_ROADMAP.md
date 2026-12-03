# Milestone 8 release readiness roadmap

Milestones 8.1 and 8.2 are complete and owner-accepted.
[Milestone 8.3](MILESTONE_8_3_VERIFICATION.md) is complete and owner-accepted.
[Milestone 8.4](MILESTONE_8_4_VERIFICATION.md) is complete and owner-accepted.
Milestone 8.5 awaits separate authorization. Audit all public external
links, including project repositories, official sites and LinkedIn.
Verify live video availability, playback and YouTube captions, and
assess outstanding external-media accessibility. Distinguish intentional
third-party services from Wix runtime dependencies. Verify whether both
Wix Graphic Web Design showcases will survive Premium cancellation and
domain migration. Obtain approval for replacements, removals or material
redesigns. Preserve the retired Taoyou entry as plain text and leave its
former URL unvisited.

Carry representative live external-media verification into 8.5 and recheck
the agreed release coverage in 8.6. Preserve the accepted Windows WebKit and
branded Chrome coverage limits in the final release record.
The release remains desktop-first. Preserve basic
narrow navigation, keyboard access, and overflow safeguards. Milestone 7
remains deferred. Publishing, DNS changes, and Wix cancellation remain in
Milestone 9 under separate authorization.

[Performance and release baseline](MILESTONE_8_PERFORMANCE_BASELINE.md)

[Accepted 8.2 optimization and rejected experiments](MILESTONE_8_2_VERIFICATION.md)

## Owner-approved optimization principles

- Prioritize browser transfer efficiency and user-visible performance.
  Treat total build size as a budget and diagnostic.
- Preserve accepted visual quality, media compositions, animations, and
  interactions. Avoid blanket image compression or video re-encoding.
- Use the existing stack and hosting. Avoid paid hosting, CDN services,
  and unnecessary permanent dependencies.
- Start 8.2 with Home hero scheduling. Measure critical rendering and
  first video frame together. Use targeted experiments for Graphic and
  UI/UX image loading and hydration.
- Investigate the narrow CLS in 8.3 within existing responsive safeguards.
  Dedicated mobile redesign remains deferred.
- Plan to exclude verification routes from the public release while retaining
  their testing functionality. Canonical origin, metadata, and Wix showcase
  continuation remain subject to their separate approval gates.

## Finding priorities

| Priority | Finding and disposition |
| --- | --- |
| Release decisions to resolve | Six verification pages are in the build. Approve a release artifact that excludes or explicitly accounts for them. Confirm the public canonical origin, accessibility blockers, and continued public Contact and résumé publication. Resolve the two Wix showcases before cancelling Wix. |
| High priority | Investigate Home hero scheduling, early gallery cost on Graphic and UI/UX, and DreadArmilla's repeatable 390px startup shift. Verify compatibility beyond Chromium. |
| Optional | Reduce selected large on-demand display derivatives after quality review. Consider an on-demand local video encode where measured load or seek behavior justifies it. Bit-identical fixture duplication is negligible. |
| Deferred or out of scope | Dedicated mobile design and hamburger navigation, visual redesign, deployment, DNS, subscription changes, and field metrics until production traffic supplies evidence. |

## Stages and approval gates

| Stage | Scope and dependencies | Deliverables and acceptance | Owner gate |
| --- | --- | --- | --- |
| 8.1 — Audit and planning | Use the accepted 6.7 baseline to inventory production assets, profile cold loads, and assess release dependencies. | Reproducible baseline, evidence-backed backlog, measurable comparison protocol, and release decisions. | Audit and roadmap accepted. |
| 8.2 — Performance and resources | Use the 8.1 scenarios. Try small scheduling, sizing, and hydration changes first. Evaluate encodes as separate experiments. | Compare at least three cold samples per target and profile. Keep improvements outside baseline variability, preserve artwork and interaction quality, and keep opt-in playback requests at zero before activation. | Approve changes to source media or encodes and any appearance or timing trade-off. Accept measured results before establishing a new baseline. |
| 8.3 — Stability and compatibility | Use the approved 8.2 changes and 8.1 shift evidence. Reproduce issues before changing code. | Run the compatibility matrix. Target CLS ≤0.1 at desktop references and the diagnosed 390px case. Verify overflow, native Contact clamping, and playback and focus. | Review browser exceptions and changes to accepted narrow or desktop layout. |
| 8.4 — Accessibility and SEO | Confirm core behavior and choose release origin and route policy before generating metadata. | Automated rules plus manual keyboard and screen-reader checks on representative states. Close WCAG 2.2 AA findings that block core tasks. Verify PDF reading and link order, metadata, and sitemap consistency. | Approve canonical origin, descriptions, share artwork, fixture policy, and any approved-content replacements. |
| 8.5 — External links and Wix independence | Audit the active dependency inventory. Coordinate with 8.4 on public URLs. The retired Taoyou address stays excluded. | Classify each active URL, check landing pages and meaningful redirects, preserve approved YouTube cues, and verify the disposition of both Wix showcases. | Approve replacement, migration, or retention of third-party destinations. Wix account and domain changes remain separate. |
| 8.6 — Final regression and release acceptance | Integrate only approved 8.2–8.5 work. | Strict checks, complete Chromium suite, agreed Firefox/WebKit/Safari coverage, validated release and independent builds, comparison evidence, and no unresolved release blockers. | Final manual release acceptance. Deployment requires separate authorization. |

## Optimization proposals

| Stage and priority | Evidence and proposed solution | Benefit, effort, and risk | Acceptance and approval |
| --- | --- | --- | --- |
| 8.2 high — Home hero scheduling | The 21.61 MB autoplay source starts during initial loading. Compare beginning video after the poster and critical fonts have a chance to render. Evaluate range behavior independently. | Less initial contention. Small to medium effort. Risk of delaying first motion or fallback. | Target ≥15% median reduction in constrained LCP or initial video bytes, without ≥10% regression in the other measure or an owner-visible first-motion regression. Preserve reduced-motion fallback and Home/Logo continuity. Review timing and authorize any encode separately. |
| 8.2 high — Graphic and UI/UX startup | Use the raster and island measurements to identify early requests outside the first viewport. Tune responsive candidates and test whether unused viewer or interaction code can load later. | Less initial image or JS transfer. Medium effort. Risks include late reveal, slow first interaction, and image softness. | Target ≥15% reduction in the targeted initial byte category without meaningful LCP/CLS or first-interaction regression. Preserve four-width composition and quality. Owner review for visible changes. |
| 8.2 optional — large display derivatives | Generated on-demand PNGs reach 8–10 MB. Compare targeted lossless or high-quality alternatives by artwork class. | Faster heavy lightbox loads. Medium effort. Risk to detail, transparency, and UI legibility. | Target ≥20% reduction for selected files with approved detail, color, and transparency at lightbox size. Owner approves any replacement. |
| 8.2 optional — local video and repeat visits | EasyLife and Best Taste total 54.47 MB on disk and request media only after Play. Profile startup and seek ranges before considering a different encode. Assess deployed headers later. | Potential faster first frame or seeking and lower transfer. Medium effort. Risk to UI text and native seeking. | Demonstrate a measurable gain with preserved readability, media timing, native controls and teardown, and no premature requests. Separate authorization for encoding or hosting cache policy. |
| 8.3 high — narrow DreadArmilla | The accepted build and Milestone 6.4 show 0.22077 CLS at 390px involving wrapped navigation and the introduction. Isolate font fallback and wrapping before attempting a reserve adjustment. | Less movement in narrow windows. Small to medium effort. Risk to navigation fit and Contact geometry. | Target ≤0.1 CLS in repeat cold and delayed-font runs at 390px. Preserve safeguards at 360 and 768px and accepted desktop geometry. Owner review for layout changes. |
| 8.4 release — artifact and metadata policy | Six verification pages ship. Ten project descriptions, portfolio canonicals, OG metadata, sitemap, and robots policy are absent. | Clear release surface and consistent indexing and sharing. Small to medium effort. Risk of losing regression fixture access or publishing the wrong origin. | Keep fixtures available to verification builds. Validate the approved public route set, descriptions, metadata, sitemap, and alias policy. Owner approves the public origin, metadata contents, and release route policy. |
| 8.4 release — accessibility review | Existing checks cover many navigation and focus paths. Manual work remains on repeated navigation, alternative text, contrast states, video alternatives, and PDF reading order. | More reliable keyboard and assistive-technology access. Effort depends on findings. | Verify critical tasks with keyboard and assistive technology. Document automated and manual evidence. Seek approval for résumé, wording, or media replacements. |
| 8.5 release — Wix and external URLs | Two Graphic Web Design showcases remain Wix-hosted. The rest of the outbound inventory still needs a landing and redirect audit. | Avoid broken links at cutover. Small to medium effort for auditing. Rehosting is separate scope. | Complete the approved outbound audit, verify the legacy alias and representative live embeds, and record both Wix showcase dispositions. Owner approves destination changes. |

## Compatibility matrix

- Retain Chromium at 1920 × 1080, 1440 × 900, 1280 × 720, and 1024 × 768,
  along with ultrawide and portrait Contact checks and 768, 390 and 360px
  narrow safeguards.
- Run Playwright Firefox and WebKit at the four reference widths for Home,
  About, a mixed gallery, a professional carousel, and a project video. Smoke
  all canonical routes at 1440px. Check fragment and history handling, focus,
  grid and container queries, responsive image selection, and media policies.
- Playwright WebKit covers the engine. Verify Safari separately on macOS,
  with an iOS Safari smoke check where hardware is available. Check native
  fullscreen, tap activation, reduced motion, and tall Contact navigation.
  Record actual versions and any remaining coverage gaps.
