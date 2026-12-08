# Milestone 9.2 — Initial GitHub Pages deployment verification

**Complete and owner-accepted.** The deployment and hosted acceptance record
below closes Milestone 9.2. The rest of this report preserves Stage A
workflow and local validation evidence.

## Hosted release acceptance

| Item | Owner-provided deployment evidence |
| --- | --- |
| Release commit and branch | `bc3a686` on `main` |
| Workflow | Deploy portfolio to GitHub Pages #2 |
| Status | Success |
| Total duration | 2m 22s |
| Build duration | 1m 59s |
| Deploy duration | 16s |
| Uploaded artifact | `github-pages`, displayed size 324 MB |
| Hosted URL | `https://ianw000.github.io/` |

The owner reported PASS for cold-start loading, Home title appearance,
hero startup and original quality, smooth playback and looping, project
image loading and scrolling, core navigation and project pages, Graphic
and UI/UX galleries, About typography and layout, résumé PDF and Contact
navigation, and desktop cross-browser smoke checks. A focused read-only
fetch confirmed the published Home HTML contains the approved R2 source,
inline WOFF2, and canonical `https://www.ianwang.info/`. No regression
suite or benchmark was repeated. The [integrated release report](MILESTONE_9_2_INTEGRATED_RELEASE.md)
preserves the earlier browser and artifact evidence.

The macOS Safari experience remains owner-accepted best effort, including
the recorded Home hero and Video Gallery limitations. Comprehensive
native Safari compatibility and the deferred iOS and mobile browser
coverage have no new passing verification.

The owner discarded the old GitHub Desktop stash containing 2,658
changes after the read-only integrity review of
`e7a27171ab2dd2e7c5cf8426b8598f7999439faf`. The stash list is empty.
The independent private backup is retained, and the byte-exact archive
was present during closure inspection.

The later [Milestones 9.3 and 9.4 closure](MILESTONE_9_3_9_4_VERIFICATION.md)
records the custom domain, DNS cutover and HTTPS acceptance separately.

## Starting baseline

The working tree and index were clean at `13c3815` on
`feature/website-foundation`. Milestone 9.1 was committed and owner-accepted.
The difference from accepted candidate `bdd207a` was documentation only.
The accepted Milestone 8.6 testing against `ddee2b8` remains supporting
evidence. The baseline contained no tracked GitHub Actions workflows.
[Approved plan](MILESTONE_9_1_DEPLOYMENT_PLAN.md) ·
[Accepted release verification](MILESTONE_8_6_VERIFICATION.md)

Fresh read-only `git ls-remote --symref` confirmed that remote default main,
local main and cached origin/main all point to `ed7bc30`. The local feature
branch, cached origin feature branch and freshly queried remote feature
branch all pointed to `13c3815`. Their merge base is `ed7bc30`. Feature was
22 commits ahead, and main had zero unique commits. A fast-forward is
available at these tips. The owner commit and any remote changes will
change this snapshot, so recheck it at integration.

## Implemented workflow

Review the complete [deploy-pages.yml](../.github/workflows/deploy-pages.yml).
It runs manually through `workflow_dispatch`. Both jobs require
`refs/heads/main`. Workflow concurrency is grouped by ref and lets an
active run finish. Main publishes cannot overlap, and another ref does
not share the production queue. GitHub can replace a pending run with
a newer pending run. Avoid dispatching several publishes in quick
succession.

The build uses GitHub-hosted Ubuntu 24.04, checks out the dispatched
revision with credential persistence disabled, reads `.node-version`
(Node 26.13.1), installs npm 12.2.3, and caches the npm download store by
`package-lock.json`. It runs `npm ci`, `npm run check`, and
`npm run build`, installs Chromium and Linux system dependencies with
`npx playwright install --with-deps chromium`, and then runs
`npx playwright test --config playwright.release.config.ts` against the
same dist. The latter command uses the existing port-4325 Astro preview
and all five release cases. `npm run test:release` remains available
locally and includes its own build. The workflow uses the direct test
command to keep the tested and uploaded artifact identical.
[Playwright CI guidance](https://playwright.dev/docs/ci)

The build has `contents: read` for checkout and `pages: read` for
configure-pages. The workflow default grants no permissions. The Pages
configuration step reads metadata with default enablement behavior and
leaves the Astro configuration intact. Only dist is uploaded, under the
default github-pages artifact name. The deployment job depends on build
success, uses the `github-pages` environment, and exposes the action's
`page_url` as the environment URL. Only deploy has `pages: write` and
`id-token: write`. The former authorizes the deployment and the latter
requests GitHub's OIDC identity for it. Failure in strict checks, build,
tests, configuration or upload prevents the dependent deploy job.
[GitHub Pages workflow guidance](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

The action release tags were checked against official upstream repositories
and resolved via read-only Git commands. The workflow pins the full
commits with version comments. Action manifests identify Node 24 for the
JS actions and a composite upload action with a pinned upload dependency.
Node 24 for actions is separate from the application Node 26 runtime.

| Action | Release | Commit pin |
| --- | --- | --- |
| [checkout](https://github.com/actions/checkout/releases/tag/v7.0.1) | v7.0.1 | `3d3c42e5aac5ba805825da76410c181273ba90b1` |
| [setup-node](https://github.com/actions/setup-node/releases/tag/v7.2.0) | v7.2.0 | `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` |
| [configure-pages](https://github.com/actions/configure-pages/releases/tag/v6.0.0) | v6.0.0 | `45bfe0192ca1faeb007ade9deae92b16b8254a0d` |
| [upload-pages-artifact](https://github.com/actions/upload-pages-artifact/releases/tag/v5.0.0) | v5.0.0 | `fc324d3547104276b827a68afc52ff2a11cc49c9` |
| [deploy-pages](https://github.com/actions/deploy-pages/releases/tag/v5.0.1) | v5.0.1 | `368f82528645a54fb793d4d04e342629a3f51346` |

## Local validation and Linux readiness

| Check | Result |
| --- | --- |
| Workflow syntax and structure | actionlint 1.7.12 passed using the checksum-verified standalone release |
| Strict Astro and TypeScript | Both exited 0 with local Node 26.13.1 and npm 12.2.3 |
| Fresh release | 838 files, 342,374,723 bytes, matching the accepted normal build |
| Release artifact tests | 5 passed, 0 failed or skipped |
| Exact-case static scan | 404 relative source specifiers and 421 emitted local resource references resolved |
| External runtime references | No absolute external URL in the scanned HTML resource attributes or generated CSS URL references |

The existing Windows dependency tree lacked npm executable shims, so
local checks used `node node_modules/astro/bin/astro.mjs check`,
`node node_modules/typescript/bin/tsc --noEmit` and
`node node_modules/astro/bin/astro.mjs build`, matching the package
scripts. The release suite ran with
`node node_modules/@playwright/test/cli.js test --config asset-library/m84-release.config.ts`
against the fresh artifact on the existing local preview at 4365 because
4325 was occupied. That ignored wrapper changes only the preview URL and
server launch. The shipped Playwright configuration and assertions remain
unchanged. No full historical suite was rerun.

The release test uses Node path resolution, root-relative browser URLs,
a loopback preview and no Windows shell commands. The Linux x64 Sharp
and libvips packages are in the lockfile, and the workflow retains
optional dependencies. No confirmed platform-specific defect was found
in static review. The first runner must still prove Node/npm setup,
lockfile installation, Sharp, Linux Chromium libraries, the production
build and release tests. Local Windows validation does not establish
runner success. No Pages-hosted behavior was tested.

The built artifact remains below the 1 GB Pages limit. It contains
15 canonical pages and both aliases, with six verification routes
and synthetic fixtures excluded. The upload path excludes
dist-verification, private assets, test output, logs and audit data.
Canonical, sitemap and absolute social metadata intentionally point to
`https://www.ianwang.info`. Root-relative images, fonts, videos,
bundles, PDF and alias redirects use the current origin. External Wix
showcase links are intentional user navigation. During the default-host
window, social crawlers may request metadata images from the still-live
Wix origin. The runtime is unchanged.
[Astro user-site deployment](https://docs.astro.build/en/guides/deploy/github/) ·
[Pages size limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

## Stage B — owner integration and initial dispatch

Follow this sequence only after Stage A approval and separate authorization.

1. In GitHub Desktop on feature/website-foundation, review Changes and
   manually commit the workflow and documentation. Click **Fetch origin**.
   Confirm Changes is empty and inspect both branch tips. If main has
   gained unique commits or there are new branch restrictions, pause and
   review the integration path with the owner.
2. Select **Current Branch → main** and pull any remote main updates.
   Use **Branch → Merge into Current Branch**, select
   feature/website-foundation, and verify the direction into main.
   Use the fast-forward where the tips allow it. If a PR is required,
   use one with base main and head feature/website-foundation and a
   history-preserving merge method. Review main's result and **Push origin**
   after approval. Confirm the remote SHA and workflow on default main.
3. Verify Pages eligibility and repository visibility, write/admin access,
   Actions allowlists and token policy, branch protection and rulesets,
   and permission to deploy to the github-pages environment. Under
   **Settings → Pages → Build and deployment**, choose **GitHub Actions**
   as Source. Review **Settings → Environments → github-pages** and
   restrict deployment to main where supported. Keep custom domain
   configuration for 9.3. Private settings were not inspected in Stage A.
4. Open **Actions → Deploy portfolio to GitHub Pages → Run workflow**.
   Select **main**, check the intended revision, and then click
   **Run workflow** after public-deployment approval. Manual dispatch
   requires the workflow on the default branch and repository write access.
5. Monitor build and deploy. Verify the Linux runtimes, install, checks,
   Sharp generation, five tests, upload and deploy. Record the run URL,
   commit SHA and deployed environment URL. On failure, open the failed
   job and step, capture the log, and diagnose before rerunning. A skipped
   build or deploy can indicate an incorrect ref. A deploy failure can
   indicate Pages source, permission or environment policy. Preserve
   those settings gates and check the actual served revision.

[GitHub Desktop branch management](https://docs.github.com/en/desktop/making-changes-in-a-branch/managing-branches-in-github-desktop) ·
[Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) ·
[Manual dispatch](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)

## Stage C — verify the public default host

- Confirm the Linux build and release checks passed and the recorded SHA
  deployed to `https://ianw000.github.io/`.
- Open and reload all 15 sitemap routes on the default host. Verify both
  aliases and slashless `/toy-mania-1`, recording their real status and
  redirects. Test the native alias fallback as applicable.
- Check local images, fonts, videos and résumé PDF. Check representative
  gallery keyboard navigation and focus, opt-in video playback and
  switching, and Contact navigation.
- Confirm six verification routes and synthetic fixtures are absent.
  Inspect browser errors, missing resources, runtime network requests
  and no unintended Wix requests. Expected metadata continues to point
  to `https://www.ianwang.info`; runtime assets use the default host.
- Obtain owner acceptance of 9.2 before starting custom-domain migration.

Stage A is ready for owner review and manual commit. Stage B depends on
authorization and the repository eligibility and settings checks above.
Existing release limitations carry forward. Review outputs are ignored
under `asset-library/milestone-9-review/stage-a/`.
