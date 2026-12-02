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
| 6 — Individual Project Pages | Reconstruct project detail pages, including Other as a mini-project collection at `/other/`. Replace temporary Wix project destinations before domain cutover. | 6.1 through 6.4 complete and owner-accepted. All ten detail pages and their circular navigation passed manual acceptance. 6.5 through 6.7 remain outside this closure. [Plan](MILESTONE_6_TECHNICAL_PLAN.md) |
| 7 — Mobile & Responsive Design | Refine mobile and tablet layouts and obtain owner review of dedicated adaptations. May follow the initial release. | Deferred / Optional |
| 8 — Quality and optimization | Test, compare references, optimize assets, measure size and performance, verify accessibility and SEO, and audit external-link reliability and safety. | Pending |
| 9 — Deployment | With owner approval, use Actions and Pages, verify deployed routes, arrange domain and HTTPS, obtain final acceptance, then cancel Wix only with explicit approval. | Pending |

The initial release path proceeds through 2.7, desktop gallery and reconstruction work, quality and optimization (8), and approved deployment (9). Milestones 2.6 and 7 are optional for this release and are not dependencies. Desktop reflow, basic narrow accessibility, testing and optimization apply throughout. See [current status](PROJECT_STATUS.md) and [acceptance criteria](ACCEPTANCE_CRITERIA.md).
