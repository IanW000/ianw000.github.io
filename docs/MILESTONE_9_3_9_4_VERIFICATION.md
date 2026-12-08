# Milestones 9.3 and 9.4 domain and HTTPS acceptance

**Complete and owner-accepted, December 8, 2026.** Production is
`https://www.ianwang.info/`. The owner completed Wix DNS pointing and
enabled Enforce HTTPS in GitHub Pages. **GO for Milestone 9.5 after separate
owner approval.** Maintenance Guide implementation has not started.

## Owner-reported acceptance

The owner passed all four HTTP and HTTPS combinations of apex and www,
cold startup, clear and smooth looping hero playback, correct initial
title typography, main and project navigation, direct project access and
refresh, Graphic and UI/UX galleries, résumé PDF, Contact navigation,
MetaMental and CairDrop. These are the owner's manual results.

## Independent live verification

| Area | Observed result |
| --- | --- |
| DNS authorities | `ns10.wixdns.net` and `ns11.wixdns.net` remain authoritative. Both authorities and both Google and Cloudflare public resolvers returned apex A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`; www CNAME `ianw000.github.io`; and the existing `_github-pages-challenge-ianw000.ianwang.info` TXT. The token was omitted from this report. |
| Conflicts | No stale Wix A records, apex AAAA or apex CAA appeared in the tested answers. Public www A/AAAA answers contained only the CNAME and addresses owned by its GitHub target. The zone and account screenshots were not available for a complete unrelated-record diff. |
| TLS | TLS 1.3 and successful certificate validation for both apex and www. The certificate included both DNS SANs and was valid through March 8, 2027 UTC at review time. The owner confirmed the GitHub Pages Enforce HTTPS setting. |
| Redirects | Canonical HTTPS served 200. HTTP www and both apex variants returned a single 301 to canonical HTTPS, then 200. Both HTTP and HTTPS `ianw000.github.io` behaved the same way. All tested chains preserved `/neon-flash/?verify=release&case=deep`, with no loop. |
| Release identity | GitHub Actions run #2 and the latest successful `github-pages` deployment resolve to `bc3a686e0cb17438a6f928ebad6e1f6fdcd89683` on `main`. Build and deploy were successful. GitHub's stored deployment target is the original Pages URL, which now redirects to the canonical site. Live release markers matched the accepted R2 URL and inline font. Local and hosted HTML differed, including a generated CSS filename, so this is release identity verification without a byte-for-byte equivalence claim. |
| Routes and aliases | All 15 canonical routes returned 200. Both forms of `/copy-of-scotty` and `/toy-mania-1` reached the expected destination in Chrome with JavaScript disabled. Slashless requests received 301 to the slash form before the static HTML redirect. Alias documents also exposed the correct native link. All six verification-only routes and the representative synthetic SVG returned 404. |
| R2 and first paint | A two-byte request with the canonical Origin returned 206, exact `Access-Control-Allow-Origin: https://www.ianwang.info`, and `Vary: Origin`. Branded Chrome for Testing Stable 158.0.8127.107 decoded 1920 × 1080 and continued past two loop boundaries at 29.72 s and 58.32 s. One gateway media request returned 206. No Pages MP4 or external Kelly Slab font was requested. Portfolio Display was loaded at the first-contentful-paint observation. |
| Resource and console checks | The sampled Home session showed no mixed-content requests, failed resource requests reported by Playwright, or JavaScript exceptions. The browser logged one HTTP 404 from its implicit `/favicon.ico` request, reproduced separately. This cosmetic omission does not block closure. |
| SEO and PDF | All 15 route canonicals and Open Graph URLs used canonical HTTPS www. The sitemap contained exactly those 15 URLs, and robots.txt referenced the canonical sitemap. Representative social metadata was present and its default JPEG returned 200. Résumé HEAD returned 200 with `application/pdf`. |
| Wix dependencies | Both links remain present on Graphic. MetaMental returned 200 with title `Home | MetaMental` and CairDrop returned 200 with title `Main Terminal | CairDrop`. Recheck after Wix Premium expiry on April 8, 2027. |

[Successful Actions run #2](https://github.com/IanW000/ianw000.github.io/actions/runs/47967157163)

The browser and protocol evidence is stored under the ignored
`asset-library/milestone-9-review/live-closure/` directory. This verification
used one live two-loop Chrome trial and focused HTTP, DNS and browser checks.
It did not rerun the Milestone 8 regression suite or benchmark matrix.

## Deferred items and rollback

Safari remains owner-accepted best effort with degraded Home hero and Video
Gallery behavior in earlier observations. Comprehensive macOS Safari and
native iOS or other mobile checks remain deferred. The public R2 gateway and
its existing quota and terminal poster fallback assumptions are unchanged.

Retain the Wix registration, DNS provider, published rollback site, and
domain auto-renewal. Premium auto-renewal remains disabled under the
owner-approved strategy. The [9.3 plan](MILESTONE_9_3_DOMAIN_MIGRATION_PLAN.md)
preserves the pre-cutover public DNS snapshot and rollback steps. For a DNS
rollback, use the owner's exact original Wix record inventory and TTLs.
Preserve the GitHub verification TXT and wait for propagation before
considering removal of the Pages custom-domain binding. Complete
private dashboard snapshots were not independently inspected in this phase.
The independent byte-exact private backup remains present. The release
retains the original Pages MP4 for application rollback. No settings,
production code, release assets or backups were modified during closure.
