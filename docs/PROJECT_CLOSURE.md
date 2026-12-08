# Portfolio website migration closure

Milestones 9.1?9.5 are complete and owner-accepted. The accepted desktop-first website is live at **https://www.ianwang.info/**. **Milestone 9.6 and formal project closure await final owner acceptance.** This handoff and later documentation-only commits leave the deployed release at `bc3a686`.

## Delivered scope

The migration replaced the portfolio's dependency on Wix Premium website hosting with a maintainable static site while preserving the existing content, media, and desktop design. The delivered portfolio includes Home, Game, Graphic, UI/UX and About, ten individual project routes, circular project navigation, responsive justified galleries and keyboard-operated lightboxes, shared video playback, r?sum? and Contact access, and canonical SEO and social metadata. Dedicated mobile design remains deferred under Milestone 7.

Astro builds static HTML, strict TypeScript checks component and content contracts, CSS maintains the shared design system, and React islands provide stateful gallery and media interactions. Release and verification builds stay separate. The accepted performance decisions include the UI/UX 768px image candidate, the narrow-screen project-title stability fix, native Home lazy loading, and a Home-only inline 840-byte Kelly Slab subset. The original 1080p60 hero streams from Cloudflare. A failed attempt ends at the local poster for that document, without automatic download of the Pages rollback MP4. The Worker reads private R2 with at most one Class B operation per invocation. [Architecture decisions](ARCHITECTURE_DECISIONS.md) ? [Asset manifest](ASSET_MANIFEST.md)

## Production baseline

| Item | Accepted baseline |
| --- | --- |
| Release | `bc3a686` on `main`, GitHub Actions **Deploy portfolio to GitHub Pages #2**, successful |
| Hosting and publishing | GitHub Pages, enforced HTTPS, owner-operated manual Actions dispatch on `main` |
| Registrar and DNS | Wix retains registration and DNS. Apex and original Pages host redirect to canonical HTTPS www |
| Hero delivery | Cloudflare Worker `portfolio-media-gateway`, binding `MEDIA_BUCKET` to private Standard R2 bucket `portfolio-media` |
| Artifact size | Integrated local release measured 838 files and 342,377,033 bytes. Actions displayed 324 MB for the uploaded `github-pages` artifact |
| Canonical main routes | `/`, `/game/`, `/graphic/`, `/ui-ux/`, `/about/` |
| Canonical project routes | `/neon-flash/`, `/tigercat-simulator/`, `/dreadarmilla/`, `/scotty/`, `/toy-mania/`, `/neon-break/`, `/dummy-insomnia/`, `/traffic-jam/`, `/yell-out-for-survival/`, `/other/` |
| Legacy aliases | `/copy-of-scotty/` ? `/other/` and `/toy-mania-1/` ? `/toy-mania/`. Both slashless forms were verified live. Aliases stay outside the canonical sitemap |

## Verification and acceptance

- **Automated evidence.** Milestone 8.6 established the desktop regression baseline. Milestone 9.2 verified the integrated hero and font changes with strict checks, desktop browser coverage, and six production artifact checks. The initial Chrome design-system expectation and its corrected rerun are preserved in the report. [8.6 verification](MILESTONE_8_6_VERIFICATION.md) ? [9.2 integrated verification](MILESTONE_9_2_INTEGRATED_RELEASE.md) ? [Actions release record](MILESTONE_9_2_VERIFICATION.md)
- **Independent live evidence.** The post-cutover checks verified the deployed commit, DNS, TLS, redirects, all 15 canonical routes, both aliases, six excluded verification routes, metadata, r?sum?, and canonical-origin R2 playback across two loops in branded Chrome. The release identity was verified through Actions and hosted markers. [DNS and live verification](MILESTONE_9_3_9_4_VERIFICATION.md)
- **Owner acceptance.** The owner accepted the hosted release, all four custom-domain URL variants, loading and hero playback, navigation and refresh, galleries, Contact, r?sum?, and both Wix showcases. The owner also accepted the Maintenance Guide and its final polish. [Maintenance Guide](MAINTENANCE_GUIDE.md)
- **Verification boundaries.** Native macOS Safari evidence is partial and shows degraded video behavior. Native iOS Safari remains unverified. The accepted accessibility work and limitations are recorded separately from automated scan results. Closure reuses this evidence. [Accessibility record](MILESTONE_8_4_VERIFICATION.md)

## Maintenance handoff

Use the [Maintenance Guide](MAINTENANCE_GUIDE.md) for content changes, adding projects, deployment, and recovery. Start future development with [AGENTS.md](../AGENTS.md), [project status](PROJECT_STATUS.md), and the affected source. Review and test changes locally, then use the owner-controlled Git and publishing process. A push to main does not deploy. Documentation-only updates normally need no deployment.

For recovery, use the [domain migration and rollback plan](MILESTONE_9_3_DOMAIN_MIGRATION_PLAN.md), [gateway runbook](../infrastructure/cloudflare/media-gateway/README.md), and the stash recovery and release history in [Milestone 9.2](MILESTONE_9_2_VERIFICATION.md). Keep the private backup index described in the guide outside version control.

## Accepted limitations and backlog

| Classification | Item |
| --- | --- |
| Confirmed limitations | macOS Safari is best effort. Video playback issues include the Home hero and Video Gallery. Chrome logged a cosmetic implicit `/favicon.ico` 404. |
| Accepted accessibility limitations | Continuous-motion pause controls, caption and audio-description gaps, local media alternatives, and r?sum? PDF accessibility remain outstanding. |
| Deferred functionality and verification | Dedicated mobile layout and navigation, comprehensive Safari compatibility, and native iOS verification. Existing narrow-width safeguards remain. |
| Optional cleanup | Consider retiring the Pages hero rollback MP4 and the experimental Cloudflare Static Assets Worker only after reviewing rollback needs and backups. |
| Routine upkeep | Review dependency and security updates with the relevant build and regression checks. Third-party sites and media can change availability. |

## Ongoing owner responsibilities

- Retain Wix domain registration and domain auto-renewal. Review the actual price, payment method and notice before the recorded December 23, 2027 payment date. Registration is recorded as prepaid through January 22, 2028.
- Preserve the original Wix site, pre-cutover DNS records, independent asset backups and recovery archives.
- Monitor Cloudflare usage, billing alerts and current free-tier assumptions. The alert is a notification and does not cap spending.
- Recheck MetaMental and CairDrop after the Wix Premium Core term ends on April 8, 2027.
- Update controlled external backlinks where appropriate, including the old LinkedIn Toy Mania link to `https://www.ianwang.info/toy-mania/`.
