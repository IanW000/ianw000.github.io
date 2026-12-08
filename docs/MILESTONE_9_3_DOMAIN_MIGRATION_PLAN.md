# Milestone 9.3 custom domain and DNS migration plan

Historical pre-cutover plan. [Milestone 9.2](MILESTONE_9_2_VERIFICATION.md)
closed on the default Pages URL. The [live verification record](MILESTONE_9_3_9_4_VERIFICATION.md)
documents the completed owner-operated migration and HTTPS acceptance.
Keep this plan for the prior DNS snapshot and rollback sequence.

## Target and rollback baseline

Keep `ianwang.info` registered at Wix, with Wix providing authoritative
DNS and domain auto-renewal enabled. Keep Wix Premium auto-renewal
disabled and preserve the original Wix site, account and site
association. The recorded Premium term ends April 8, 2027. Domain
registration is recorded as prepaid through January 22, 2028. Reconfirm
those account facts in preflight. Use DNS pointing. A domain transfer,
nameserver change, and subscription change are outside the migration.

GitHub Pages should serve `https://www.ianwang.info`. GitHub supplies
the apex-to-www redirect once both names resolve correctly and www is
the saved custom domain. Astro's canonical origin, sitemap, production
artifact and Actions workflow already support this plan. Actions-based
publishing uses the repository Pages setting and requires no `CNAME`
file in the repository or artifact. There is no tracked `CNAME` file.
The current R2 Worker allows `https://www.ianwang.info` and the default
Pages URL. Apex redirects before serving the portfolio, so no gateway,
bucket, CORS, billing or Cloudflare DNS change is needed.

A read-only resolver snapshot on December 7, 2026 returned these public
records. Use the Wix dashboard capture as the definitive rollback
record, since public queries cannot enumerate the whole zone or reveal
account-level forwarding and site associations.

| Public name | Type | Observed values | Returned TTL |
| --- | --- | --- | ---: |
| `ianwang.info` | NS | `ns10.wixdns.net`, `ns11.wixdns.net` | 86,400 s |
| `ianwang.info` | A | `185.230.63.107`, `185.230.63.171`, `185.230.63.186` | 3,600 s |
| `www.ianwang.info` | CNAME | `cdn3.wixdns.net` | 3,600 s |

The resolver returned no apex AAAA answer in that snapshot. Confirm both
authoritative servers and the dashboard before deciding that no IPv6
record exists.

## Owner-provided preflight

1. In **Wix → Domains → ianwang.info → Domain Actions → Manage DNS
   records**, capture the complete zone. Include exact names, types,
   targets or text values, TTLs, and priorities. Take screenshots of
   apex and www web records, any IPv6, CAA, verification, wildcard or
   forwarding records, and email and subdomain entries. Store the full
   export or screenshots privately outside version control. For review,
   share only the relevant rows and whether the other records exist.
2. Capture Wix domain-to-site assignment, publication status, the old
   portfolio's working Wix URL if one exists, and the current domain and
   Premium renewal statuses. Confirm the Wix portfolio remains published
   and available for rollback. Avoid touching the separate MetaMental and
   CairDrop Wix sites.
3. Capture **GitHub profile → Settings → Pages** showing the current
   verified-domain status for the account that owns `ianw000.github.io`.
   Capture **repository → Settings → Pages** showing the publishing
   source, custom domain field, and Enforce HTTPS status. Record any
   existing domain binding or ownership warning. No credentials,
   recovery codes, or unrelated private billing details are required.
4. Agree on a low-traffic window and rollback decision point. Confirm Wix
   can edit the existing routing records. Save the current TTLs. If the
   owner separately approves lowering TTL, do so in advance and allow
   the old TTL to expire before the cutover. Otherwise use supported
   existing TTLs and expect caches to clear on their own schedule.

**Gate A.** Approve the exact captured rollback records and an
ownership-verification-only change before publishing the TXT.

## Proposed DNS records

Reconfirm GitHub's values on execution day. Wix uses a blank host for
the apex. If Wix automatically appends `ianwang.info`, use only the
relative names shown in the Wix host column and check the preview.

| Purpose | Type | Full DNS owner | Wix host | Value |
| --- | --- | --- | --- | --- |
| Verify ownership | TXT | `_github-pages-challenge-ianw000.ianwang.info` expected | `_github-pages-challenge-ianw000` expected | Exact challenge from GitHub profile Pages settings. Copy its displayed name as well. |
| Pages apex routing | A | `ianwang.info` | blank | `185.199.108.153` |
| Pages apex routing | A | `ianwang.info` | blank | `185.199.109.153` |
| Pages apex routing | A | `ianwang.info` | blank | `185.199.110.153` |
| Pages apex routing | A | `ianwang.info` | blank | `185.199.111.153` |
| Canonical Pages host | CNAME | `www.ianwang.info` | `www` | `ianw000.github.io` |
| Optional apex IPv6 | AAAA | `ianwang.info` | blank | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` as four records |

Recommend the four A records plus www CNAME for the initial cutover.
Add the optional apex AAAA set only if the Wix zone supports it and the
owner approves IPv6 in addition to A. Wix's IPv6 help concerns Wix site
support, so confirm the DNS editor capabilities separately. Remove or
replace any conflicting apex hosting AAAA records found in preflight.
Never try to work around an unsupported AAAA field by changing providers.
The CNAME value is the hostname with no scheme or path.

Replace the captured Wix apex A set and the existing www Wix CNAME.
Check for any provider-managed default record, conflicting www A or
AAAA record, apex ALIAS/ANAME, or forwarding rule that also directs web
traffic. A CNAME cannot share its owner name with ordinary records.
Stop if a conflicting record is used by an unrelated service or if Wix
blocks the edit. Preserve MX, SPF, DKIM, DMARC, other TXT or service
verification, NS, DS/DNSSEC, unrelated host records, and security
records. Review any CAA policy separately. If it restricts issuance,
ensure it permits Let's Encrypt with owner approval before changing
it. Keep the GitHub verification TXT. Avoid a wildcard to GitHub Pages,
including under a verified domain.

[GitHub custom-domain requirements](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) ·
[GitHub ownership verification and takeover guidance](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) ·
[Wix external pointing](https://support.wix.com/en/article/connecting-a-wix-domain-to-an-external-site) ·
[Wix DNS editor](https://support.wix.com/en/article/managing-dns-records-in-your-wix-account) ·
[Wix IPv6 support note](https://support.wix.com/en/article/request-ipv6-support)

## 9.3 manual sequence after approval

1. In the owner account's **GitHub profile Settings → Pages**, add
   `ianwang.info` under verified domains. If already verified under
   the correct owner, confirm the TXT is still published. Otherwise
   copy GitHub's exact TXT name and challenge into Wix. Leave the
   website records in place. Confirm the TXT resolves, click **Verify**
   or **Continue verifying → Verify**, and confirm the verified status.
   Keep that TXT even after rollback. Stop if an account or ownership
   conflict appears.
2. **Gate B.** Once verification and the Wix rollback snapshot are
   complete, obtain separate approval for the Pages binding and the
   Wix traffic cutover as one planned window. Saving the custom domain
   can change the behavior of the default Pages URL, so avoid a long
   gap between the next two steps.
3. Under **repository Settings → Pages → Custom domain**, enter
   `www.ianwang.info` and save **before** repointing website DNS.
   Keep the publishing source on GitHub Actions. A pending DNS check
   is expected before traffic records change. Stop if the binding
   cannot be saved. No Git change or redeployment is planned.
4. In **Wix → Domains → Manage DNS records**, update the apex routing
   and www CNAME to the approved targets during the same window.
   Replace the Wix web targets as a set as closely as the UI allows.
   If Wix requires separate saves, keep the update sequence short
   and clear stale web targets promptly. Mixed old and new addresses
   can send visitors to either platform. Save a post-change snapshot.
5. Query both authoritative nameservers and two public resolvers for
   apex A and AAAA, www CNAME, ownership TXT, and representative
   untouched records. Confirm authoritative answers first and then
   cache convergence. The GitHub Pages custom-domain DNS check must
   succeed. Observe provisioning status and capture any errors.
   Wix notes DNS changes can take up to 48 hours. A single stale
   recursive answer within the remembered TTL is not evidence of a
   failed migration. Do not repeatedly edit stable DNS.

Example read-only checks, substituting the verified authorities if they
change before execution:

```powershell
foreach ($server in 'ns10.wixdns.net','ns11.wixdns.net','1.1.1.1','8.8.8.8') {
  Resolve-DnsName ianwang.info -Type A -Server $server -DnsOnly
  Resolve-DnsName ianwang.info -Type AAAA -Server $server -DnsOnly
  Resolve-DnsName www.ianwang.info -Type CNAME -Server $server -DnsOnly
  Resolve-DnsName _github-pages-challenge-ianw000.ianwang.info -Type TXT -Server $server -DnsOnly
}
```

9.3 acceptance is the verified owner, correct binding, correctly
pointed DNS, and intact unrelated records. Record certificate status
and any live routing warnings. Move to 9.4 after owner approval.

## 9.4 certificates and hosted acceptance

**Gate C.** Confirm that Pages has provisioned certificates for both
names and that the custom-domain DNS check passed before requesting
owner approval to enable **Enforce HTTPS**. GitHub notes the option
may take up to 24 hours to become available. Check for stale A/AAAA,
CAA constraints or incorrect www records if provisioning fails.
Escalate persistent errors before attempting a rebind.

After enforcement, verify all four combinations of HTTP/HTTPS and
apex/www with a fresh browser and redirect-following HTTPS client.
Expect the canonical `https://www.ianwang.info/` with a trusted
certificate and no loop. Test a deep path and query as well. Confirm
the default Pages URL's actual behavior after binding. Verify live
routes and assets, canonical and social metadata, the sitemap, résumé,
Contact and representative galleries. Check both legacy aliases,
including slashless Toy Mania. On the canonical www Home, verify the
inline font, R2 playback and reduced-motion or blocked-video poster
fallback with no mixed content. Reopen MetaMental and CairDrop at
their existing Wix free URLs after pointing, then again after the
recorded Premium expiry. Leave the owner's LinkedIn backlink update
until the custom domain and alias pass.

[GitHub Pages HTTPS provisioning and enforcement](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

## Rollback

With owner approval, restore the **exact captured Wix web-routing records
and TTLs** for apex and www and remove any new conflicting Pages routing
records. Restore prior forwarding or site association only if the preflight
snapshot shows it was changed. Keep the verification TXT and unrelated
DNS records. Validate authoritative and public resolution and HTTPS for
both Wix hostnames. Caches may temporarily reach either site, and Wix
may need time to restore certificate service.

Retain the GitHub Pages custom-domain binding while DNS still points to
Pages anywhere under the prior cache TTL. After verifying DNS is back
on Wix and caches have drained, remove the repository custom-domain
binding only if the owner approves. The verified TXT stays. This avoids
leaving a Pages-pointed but unbound hostname. If DNS is sound and only
the published code is defective, use the Pages release revert workflow
instead. Neither rollback requires registry transfer, deletion of the
Wix site, or changes to the R2 gateway.
