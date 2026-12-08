# Milestone 9 — Deployment & Domain Migration

Milestone 8 is owner-accepted with a GO recommendation. Milestone 9.1
planning is complete and owner-accepted. The owner deployed the site to the
default GitHub Pages origin and deployed the separate R2 media gateway.
[Milestone 9.2](MILESTONE_9_2_VERIFICATION.md) is complete and owner-accepted
on the default Pages URL. [Milestones 9.3 and 9.4](MILESTONE_9_3_9_4_VERIFICATION.md)
are complete and owner-accepted at `https://www.ianwang.info/`.
Milestone 9.5 is complete and owner-accepted, including the final polish of the [Maintenance Guide](MAINTENANCE_GUIDE.md). The [Milestone 9.6 closure record](PROJECT_CLOSURE.md) awaits final owner acceptance.
The feature freeze, desktop-first scope and
[approved browser priorities](ACCEPTANCE_CRITERIA.md#initial-release-browser-acceptance) carry forward.
[Deployment plan](MILESTONE_9_1_DEPLOYMENT_PLAN.md) ·
[Release verification](MILESTONE_8_6_VERIFICATION.md)

## 9.1 — Deployment Preparation

- **Objective and scope.** Reconcile the accepted candidate, branch
  ancestry, publishing design, cutover sequence and rollback.
- **Prerequisite.** Milestone 8 owner acceptance and committed closure.
- **Owner and agent.** The agent records evidence and proposes the plan.
  The owner reviews publishing policy, first public exposure and the
  separation between publication and DNS cutover.
- **Acceptance and gate.** Review branch evidence, proposed checks and
  rollback plan, which the owner completed. Authorization for 9.2 is separate. Rollback is limited to
  reverting planning documentation if needed.

## 9.2 — Initial GitHub Pages Deployment

- **Objective and scope.** Integrate the candidate into main, establish
  and validate the Actions workflow, and deploy to the default Pages URL.
- **Prerequisites.** Approved 9.1 plan, verified latest branch state,
  owner review of repository eligibility and settings.
- **Owner and agent.** The owner approves workflow changes and performs
  or explicitly authorizes integration, Pages configuration and the
  initial dispatch. The agent implements the reviewed workflow, checks
  the Linux build and records deployment and public smoke evidence.
- **Implementation gates.** Follow the [approved 9.2 sequence](MILESTONE_9_1_DEPLOYMENT_PLAN.md#approved-92-implementation-gates).
- **Acceptance and gate.** Strict checks and artifact tests pass in
  Actions, only dist is deployed, and all 15 routes and both aliases pass
  on the default host. Owner accepts initial deployment before 9.3.
- **Hero delivery gate.** The owner accepted the local R2 source and bounded
  static poster fallback and the [inline Home title font](MILESTONE_9_2_INLINE_FONT.md)
  in the local preview. The owner accepted the [decision to retain native
  image scheduling](MILESTONE_9_2_IMAGE_SCHEDULING.md). The feature-frozen
  candidate completed [integrated release verification](MILESTONE_9_2_INTEGRATED_RELEASE.md).
  The owner redeployed `bc3a686` and accepted the hosted release.
  Domain cutover remains a separate gate.
- **Rollback.** Keep custom-domain traffic at Wix. Pause dispatches and
  restore the last good Pages release through a reviewed revert if one
  exists. A first-publish exposure issue may need owner-controlled Pages
  disablement.

## 9.3 — Custom Domain & DNS Migration

Complete. See the [actual verification](MILESTONE_9_3_9_4_VERIFICATION.md)
and [migration and rollback checklist](MILESTONE_9_3_DOMAIN_MIGRATION_PLAN.md).

- **Objective and scope.** Verify domain ownership, bind the Pages site to
  www, and point apex and www through Wix-managed DNS.
- **Prerequisites.** Accepted 9.2 deployment, live Wix fallback, saved
  DNS values and TTLs, approved target records and change window.
- **Owner and agent.** The owner verifies the account and approves and
  applies the settings. The agent checks proposed and observed records
  and documents timing and rollback evidence.
- **Acceptance and gate.** Ownership TXT verification is complete, both
  hostnames target Pages, and unrelated DNS records are preserved.
  Owner confirms cutover state before enabling HTTPS enforcement in 9.4.
- **Rollback.** Restore the recorded traffic records and Wix association
  as needed. Keep the verification TXT. Wait for cached answers to clear
  before removing any Pages domain binding.

## 9.4 — HTTPS & Live Website Verification

Complete and owner-accepted. See the [live verification](MILESTONE_9_3_9_4_VERIFICATION.md).

- **Objective and scope.** Verify certificate issuance, enforce HTTPS,
  and validate live canonical routing, content and interactions.
- **Prerequisites.** Approved 9.3 cutover with expected DNS resolution.
- **Owner and agent.** The owner approves enforcement after certificates
  are ready. The agent verifies both hosts and protocols, apex-to-www
  redirects, live routes and assets, metadata, representative interactions
  and both aliases, including slashless Toy Mania.
- **Acceptance and gate.** HTTPS and canonical convergence are verified,
  both legacy aliases work, and the owner accepts the live checks.
  The owner then updates the stale LinkedIn backlink. Reopen MetaMental
  and CairDrop after DNS pointing and record a repeat check after
  April 8, 2027.
- **Rollback.** Use a Git revert for site defects and DNS restoration for
  unresolved service or certificate failures, with owner approval.

## 9.5 — Maintenance Guide & Publishing Workflow

- **Objective and scope.** Deliver `docs/MAINTENANCE_GUIDE.md` using
  verified repository paths, commands, settings and workflow behavior.
- **Prerequisites.** Verified deployment, DNS and operating procedures.
- **Owner and agent.** The agent writes and tests instructions from the
  deployed configuration. The owner rehearses a content edit, publishing
  and recovery procedure and reviews it for independent use. A rehearsal
  can stop before a public publish.
- **Publishing decision.** Continue manual workflow dispatch on main. Automatic publishing requires a separate owner decision and workflow change.
- **Acceptance and gate.** Cover local setup, repository sources of
  truth, text and links, About/contact, résumé, projects and navigation,
  artwork and media preparation, metadata and social previews, local
  checks and builds, GitHub Desktop and branches, Actions monitoring
  and failure diagnosis, publishing, rollback, safe dependency updates,
  domain renewal/DNS and hosting/storage limits.
- **Rollback.** Correct guide discrepancies against observed behavior.
  Revert any approved live rehearsal through the standard recovery flow.

## 9.6 — Final Release Acceptance & Project Closure

- **Status.** Final owner acceptance pending. Production remains on `bc3a686`.
- **Objective and scope.** Record public release evidence and owner
  acceptance, and close the migration project.
- **Prerequisites.** Accepted 9.2–9.5, owner maintenance handoff and
  accounted-for follow-ups.
- **Owner and agent.** The agent reconciles the deployed commit,
  deployment run, live verification and known limits. The owner accepts
  production and ownership of ongoing publishing and renewals.
- **Acceptance and gate.** Verify the current release, documented
  recovery path, completed maintenance guide, and disposition of
  future Wix showcase checks. Close only on explicit owner approval.
- **Rollback.** Keep Git recovery available and preserve the Wix site
  and account. DNS restoration relies on available Wix hosting and
  remains subject to cache and certificate timing.
