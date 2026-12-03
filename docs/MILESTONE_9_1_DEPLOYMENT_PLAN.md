# Milestone 9.1 — Deployment preparation plan

Milestone 9.1 is complete and owner-accepted. The release candidate
remains feature-frozen. Milestone 9.2 is next and has not started.

## Planning-time repository and release baseline

The planning start was clean, with an empty index. HEAD on
`feature/website-foundation` was `bdd207a` (Complete final regression
verification and release acceptance). Its parent, `ddee2b8`, was the
Milestone 8.6 test baseline. The intervening commit changed only five
documentation files. Milestones 8.1–8.6 are closed and owner-accepted.
The release recommendation remains GO. [Verification](MILESTONE_8_6_VERIFICATION.md)

| Branch | Local | Cached origin | Fresh origin via git ls-remote |
| --- | --- | --- | --- |
| main | ed7bc30 | ed7bc30 | ed7bc30, remote default |
| feature/website-foundation | bdd207a | bdd207a | bdd207a |

The merge base is `ed7bc30`, the initial commit. Relative to the feature
branch, main has zero unique commits and is 21 commits behind. Integration
can fast-forward without a content merge given those tips. Recheck local and remote tips and ancestry immediately before integration. There are no tracked GitHub workflows
or CNAME files in the candidate. Remote Pages source, repository
visibility and eligibility, Actions policy, environment restrictions,
rulesets and required checks still need the owner's review. Git remote refs
give branch state only.

Node 26.13.1 is pinned in `.node-version` and npm 12.2.3 is the documented
baseline. Engines permit Node >=26.13.1 <27 and npm >=12.2.3 <13.
Astro 7.4.13 and Playwright 1.65.1 are lockfile-controlled. Use `npm ci`,
`npm run check`, `npm run build`, and `npm run preview` where applicable.
The release suite is `npm run test:release`, which builds and then runs
the release configuration on port 4325. For an already-built artifact run
`npx playwright test --config playwright.release.config.ts`.
`npm run test:e2e` builds the separate verification artifact and runs
the main Chromium suite.

`dist/` contains static directory-format HTML, 15 canonical routes, two
legacy aliases, sitemap, robots, SEO assets, fonts, media and résumé.
`dist-verification/` adds six verification routes and synthetic fixtures.
The accepted workspace release contained 838 files and 342,374,723 bytes.
The clean checkout contained 838 files and 342,375,051 bytes.
Both passed five release tests. Strict checks, the 145-test Chromium suite
and the accepted compatibility findings carry forward.

## Branch integration after approval

Keep main as the stable production branch. Create future changes on
short-lived branches from current main. Prefer a fast-forward while the
branch tips permit it. Preserve all milestone commits and use a
history-preserving merge if rules require one. Squashing is outside the
approved strategy. Main is the sole permanent publishing branch. Retain
the foundation branch through release acceptance.

1. In GitHub Desktop select this repository and click **Fetch origin**.
   Check for local changes and review the latest main and feature history.
2. If direct updates are allowed, choose **Current Branch → main**, pull
   any remote updates, then use **Branch → Merge into Current Branch**,
   select the reviewed foundation branch, and confirm the direction into
   main. Expect a fast-forward from the recorded tips. Review the history
   and changed files, then **Push origin** only after approval.
3. If rules require a PR, stay on the reviewed feature branch, choose
   **Branch → Create Pull Request** and verify base main and head
   feature/website-foundation in GitHub. Use the permitted
   history-preserving merge after review and required checks. If branch
   tips changed or conflicts appear, pause and reassess. Preserve rules.
4. Confirm the remote main SHA and that its release tree matches the
   approved candidate plus reviewed deployment changes. Pull main locally.

[GitHub Desktop branch management](https://docs.github.com/en/desktop/making-changes-in-a-branch/managing-branches-in-github-desktop)

## Approved Actions workflow design

Use `.github/workflows/deploy-pages.yml` in 9.2. Start with
`workflow_dispatch` only and enforce `refs/heads/main` for the publishing
path. This makes an owner-approved dispatch the publishing step after
a routine content merge. Revisit automatic pushes on main in Milestone
9.5 after actual deployment and maintenance procedures are established.
A trigger change requires separate approval. Use the repository Pages setting **GitHub
Actions**, and restrict the `github-pages` deployment environment to main
where supported. Verify access and any required reviews before enabling it.

- Build on a standard Ubuntu x64 GitHub-hosted runner. Check out the
  triggering commit with read-only contents permission and credential
  persistence disabled. Use setup-node with `.node-version`, pin npm to
  12.2.3, verify both versions, and install with `npm ci`.
  Cache npm's download store keyed by the committed lockfile via setup-node.
  Keep node_modules, dist and browser caches out of the initial design.
- Run `npm run check` and `npm run build`. Run
  `npx playwright install --with-deps chromium` and then the five release
  artifact tests against the same dist tree, without rebuilding.
  Verify route and fixture boundaries, asset references and sizes before
  packaging. Use `configure-pages` for Pages metadata without generator
  overrides. Upload only `dist/` as the Pages artifact.
- Deploy only after the build and release checks succeed, with
  `needs: build`, `pages: write`, `id-token: write`, and the
  `github-pages` environment. Publish the deploy action's page URL as the
  environment URL. Serialize publishes under a Pages concurrency group
  without cancelling an active deployment. A failed build or verification
  leaves the prior deployment live. Inspect deployment failures and the
  served commit before deciding whether rollback is necessary.
- The release tags checked in planning were
  [checkout v7.0.1](https://github.com/actions/checkout/releases/tag/v7.0.1),
  [setup-node v7.2.0](https://github.com/actions/setup-node/releases/tag/v7.2.0),
  [configure-pages v6.0.0](https://github.com/actions/configure-pages/releases/tag/v6.0.0),
  [upload-pages-artifact v5.0.0](https://github.com/actions/upload-pages-artifact/releases/tag/v5.0.0)
  and [deploy-pages v5.0.1](https://github.com/actions/deploy-pages/releases/tag/v5.0.1).
  Reconfirm runner requirements and pin verified full upstream commit SHAs
  with release comments in the implementation. The runtime of an action is
  independent of the Node version used to build Astro.
- Linux x64 Sharp and libvips packages are represented in the lockfile.
  Preserve optional dependencies and use a clean Linux run to prove npm
  install, exact-case paths, native image generation, browser libraries
  and the five release checks. Accepted Windows clean-checkout evidence
  does not establish Linux or hosted Actions success.
- The accepted 342 MB release is below the 1 GB Pages published-site
  limit and the separate artifact transport ceiling. Check current
  packaging and duration during 9.2. GitHub documents a ten-minute
  deployment timeout and soft 100 GB/month bandwidth limit; the soft
  ten-builds-per-hour limit exempts custom Actions publishing. Standard
  hosted runners are free for public repositories. Confirm visibility,
  eligibility and applicable allowances before the first run.

[Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) ·
[Action security](https://docs.github.com/en/actions/reference/security/secure-use) ·
[Playwright CI](https://playwright.dev/docs/ci) ·
[Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) ·
[Actions usage](https://docs.github.com/en/actions/concepts/billing-and-usage)

### Routine publishing

Every manual publish runs the strict checks, reproducible release build
and five release tests. For substantial shared layout, runtime,
navigation, gallery or dependency changes, run the existing full
Chromium suite and relevant Firefox/WebKit/Edge compatibility checks
before merging. Keep the full historical test coverage available.
Use local dev, preview, focused tests and screenshot comparisons as
needed for content edits. Repeat performance or external audits when
the affected behavior warrants them.

## First publish at the GitHub Pages URL

After reviewing the workflow and integration, the owner enables the
Actions source and explicitly authorizes the initial public dispatch.
Verify `https://ianw000.github.io/` before custom-domain work.
The repository name selects a root user site. Astro's static output and
root-relative links, assets and alias redirects fit that root without a
repository base prefix. Keep `Astro.site` at
`https://www.ianwang.info`. Canonicals, sitemap, robots sitemap reference,
structured data and absolute social previews intentionally target the
final host. A social preview fetched from the current Wix host may
differ or be unavailable before cutover. A stylesheet, font, image,
video or PDF unexpectedly fetching from Wix would be a runtime defect.

The default URL is public and discoverable. Canonical metadata is an
indexing signal and provides no access control. Obtain approval for
public exposure, keep the verification window short, and defer search
submission until the custom origin passes live verification.
[Astro user-site deployment](https://docs.astro.build/en/guides/deploy/github/)

Record the deployment SHA, URL and HTTP redirect/status behavior.
Check all 15 canonical routes directly and on reload, both aliases
including `/toy-mania-1` without the slash, and correct local alias
destinations. Confirm fonts, images, videos, PDF, gallery keyboard
interaction and representative video activation/teardown. Verify absent
verification routes and fixtures and observe startup requests for Wix
runtime dependencies and eager opt-in media. Check the served MIME
types and video range support. Local preview routing does not establish
Pages redirect behavior.

## Domain verification and cutover

**Owner decisions already recorded.** GitHub Pages hosts the new site.
Wix remains registrar and DNS provider for `ianwang.info`. Domain
auto-renew stays enabled. Wix Premium Core auto-renew stays disabled and
the paid term ends April 8, 2027. Preserve the Wix website and account.

**Owner preflight.** Confirm authoritative nameservers and Wix control
of the zone, active Wix plan and existing custom-domain association.
Export or capture the full relevant zone privately, including exact
owner names, types, values, TTLs and routing/forwarding settings. Identify
apex and www A, AAAA, CNAME and any forwarding or ALIAS-like records,
plus CAA/issuance restrictions, existing GitHub verification records,
wildcards, NS, MX, TXT, SPF, DKIM, DMARC and service records.
Capture which records change and which remain intact. Retain the
snapshots securely for rollback and share only the needed details.

1. After 9.2 acceptance and separate authorization, start domain
   verification for `ianwang.info` in the owner's GitHub account Pages
   settings. Add GitHub's exact generated TXT name and value in Wix.
   Verify the published TXT and complete verification in GitHub before
   binding the domain. Retain the TXT afterward. Avoid Pages wildcards.
2. In repository Pages settings add `www.ianwang.info` as the custom
   domain before changing the traffic records. Actions deployments do
   not require a repository or artifact CNAME file.
3. At the approved cutover, replace conflicting web-routing records only.
   Set www CNAME to `ianw000.github.io`. For the apex use GitHub's
   published A set, currently `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153`, `185.199.111.153`. If the approved plan
   includes IPv6, use the official AAAA set
   `2606:50c0:8000::153`, `2606:50c0:8001::153`,
   `2606:50c0:8002::153`, `2606:50c0:8003::153`.
   Reconfirm values at execution. Remove conflicting old web targets,
   including obsolete apex IPv6 records if present, with owner approval.
   Preserve unrelated records and nameservers.
4. Verify authoritative answers and public resolution from multiple
   resolvers with Resolve-DnsName or dig. Account for TTL and
   propagation. Wait for GitHub to validate the domain and provision
   certificates, then enable Enforce HTTPS with owner approval. Verify
   valid certificates for both hosts and HTTP/HTTPS convergence on
   the canonical www origin, including a deep link. GitHub documents
   automatic apex-to-www when both are correctly pointed and www is
   configured as the custom domain. Verify actual behavior.

[GitHub domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) ·
[GitHub custom domains and DNS records](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) ·
[Wix external pointing](https://support.wix.com/en/article/connecting-a-wix-domain-to-an-external-site) ·
[Wix DNS management](https://support.wix.com/en/article/managing-dns-records-in-your-wix-account)

## Rollback

**Deployment.** Record the last good main SHA and deployment run for
each publish. If the new artifact is defective, pause deployments,
identify the offending commit or merge, and prepare a reviewed revert
on main that preserves history. If several commits are implicated,
prepare a reviewed restoration of the known-good production tree while
retaining the publishing workflow. Run the normal gates, dispatch with
owner approval, and verify the deployed SHA, routes, assets and affected
interaction. A first deployment has no previous Pages release; Wix
remains the public custom-domain site during initial verification.

**DNS.** With owner approval, restore exact saved Wix routing records
and the original Wix domain association if needed. Confirm the Wix
subscription is active and the preserved site can serve the domain.
Verify both names and HTTPS across resolvers. Keep the GitHub verification
TXT and Pages association while GitHub-directed answers may still be
cached. After traffic records and caches clear, remove the Pages custom
domain if appropriate and approved. This avoids dangling GitHub-directed
DNS during rollback. DNS caches and Wix certificate provisioning can
delay recovery. Workflow jobs cannot restore Wix settings. The owner
controls Wix and GitHub settings, and the agent can verify observed
recovery. After Premium expiry, prefer Git recovery on Pages unless
Wix hosting has separately been confirmed available.

## Approved 9.2 implementation gates

1. After separate authorization, implement the workflow on the existing feature branch.
2. Perform local workflow and configuration validation.
3. Deliver the workflow for owner review.
4. Wait for owner approval and manual commit.
5. Recheck local and remote branch tips and ancestry.
6. Guide the owner through history-preserving integration into main and pushing the approved changes.
7. Guide the owner through GitHub Pages configuration.
8. Manually dispatch the first production workflow with owner approval.
9. Verify the actual Linux runner results, including path casing and platform-specific path assumptions, lockfile installation, Node and npm, Sharp, Chromium release tests and artifact integrity.
10. Verify the public GitHub Pages site.
11. Obtain owner acceptance before starting custom-domain migration.

Repository eligibility, branch and environment rules, and the actual
Pages configuration remain to be verified in 9.2. Linux compatibility
requires a successful workflow run. DNS preflight and cutover have
separate approval requirements in 9.3.

Keep the accepted release limitations in force. Mobile design stays
deferred, native Safari remains unverified, and the intermittent
Firefox delayed-font assertion remains documented. Motion controls,
captions and audio descriptions, local-media and PDF accessibility,
and third-party availability remain as accepted.
