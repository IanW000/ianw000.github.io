# Migration roadmap

| Milestone | Scope and dependencies | Status |
|---|---|---|
| 0 — Requirements | Collect structure, fonts, visual references, behavior, strategy, and stack. Detailed Wix audit continues. | Initial requirements collected |
| 1 — Foundation | Verify environment and branch, initialize static Astro, React and TypeScript, preserve requirements, and run build and Chromium checks. | Complete and accepted by the owner |
| 2 — Design System and Navigation | Build on the accepted Wix audit, asset and type foundation, desktop header and route integration (2.1–2.5). | Desktop-first Foundation complete and accepted through 2.7. |
| 2.6 — Responsive Navigation | Dedicated mobile navigation and hamburger. May follow the initial release. | Deferred / Optional |
| 2.7 — Visual & Automated Verification | Verify the desktop design system, navigation, routing, accessibility and foundation from 2.1–2.5. Keep narrow regression checks. | Complete and owner-accepted |
| 3 — Gallery Proof of Concept | Requires the verified desktop foundation, Wix gallery observations and approved sample imagery. Verify justified reflow, fullscreen lightbox with dedicated gutters and a stationary crossfade, repeatable gallery reveals, keyboard interaction and typed metadata. Dedicated touch UX is deferred. | Complete. Owner accepted on December 1, 2026. |
| 4 — Home Page Reconstruction | Requires verified section inventory, hero assets and approved applicable gallery solution. Rebuild hero, PDF, featured links and lower sections. Measure and reproduce continuous scroll-driven game preview dimming. | Complete. The owner accepted Milestones 4.1–4.6, including the final Hero refinement. |
| 5 — Main Page Reconstruction | Rebuild Game, Graphic, UI/UX, About and Contact. | Complete and owner-accepted, including the final Contact refinements. |
| 6 — Individual Project Pages | Reconstruct project detail pages, including Other as a mini-project collection at `/other/`. Integrate internal project navigation. | 6.1 through 6.7 complete and owner-accepted. [Report](MILESTONE_6_VERIFICATION.md) |
| 7 — Mobile & Responsive Design | Refine mobile and tablet layouts and obtain owner review of dedicated adaptations. May follow the initial release. | Deferred / Optional |
| 8 — Testing & Optimization | Profile, optimize measured bottlenecks, verify browser compatibility, accessibility and SEO, and audit external links and Wix independence. | 8.1–8.6 complete and owner-accepted. [Release candidate verification](MILESTONE_8_6_VERIFICATION.md). [Roadmap](MILESTONE_8_ROADMAP.md) |
| 9 — Deployment & Domain Migration | With owner approval, use Actions and Pages, verify deployed routes, point Wix-managed DNS to GitHub Pages, validate HTTPS, produce the Owner Maintenance Guide and obtain final acceptance. Preserve the old Wix site and account. | 9.1 complete and owner-accepted. 9.2 is open following the initial Pages deployment. The owner accepted the [local R2 hero integration](MILESTONE_9_2_HERO_INTEGRATION_PLAN.md) and [inline Home title font](MILESTONE_9_2_INLINE_FONT.md). DNS cutover remains pending. |

At cutover, verify both legacy aliases on GitHub Pages, including the
Toy Mania URL with and without a trailing slash,
then have the owner update the LinkedIn backlink. Reopen the MetaMental
and CairDrop free-site URLs after DNS pointing and again after Wix Premium
Core expires on April 8, 2027.

### Milestone 9 Owner Maintenance Guide

Deliver `docs/MAINTENANCE_GUIDE.md` after the deployment and domain
procedures are finalized. Use the final repository's actual paths,
commands, data structures and practical examples so the owner can
maintain and publish the portfolio independently of Wix and AI tools.

- Map the repository and its sources of truth. Show how to edit Home
  and About, including experience, education, skills and contact details,
  and replace the résumé PDF.
- Cover project pages, gallery images, animated artwork, YouTube,
  the project registry and circular navigation, SEO and social previews,
  and management of private originals and optimized production assets.
- Document development and preview commands, verification and release
  builds, and regression testing.
- Document GitHub Desktop commits and publishing, GitHub Actions
  deployment, release rollback, domain renewal, DNS management,
  and safe dependency updates.

The initial release path proceeds through 2.7, desktop gallery and reconstruction work, quality and optimization (8), and approved deployment (9). Milestones 2.6 and 7 are optional for this release and are not dependencies. Desktop reflow, basic narrow accessibility, testing and optimization apply throughout. See [current status](PROJECT_STATUS.md) and [acceptance criteria](ACCEPTANCE_CRITERIA.md).
