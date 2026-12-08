# Portfolio media gateway

Milestone 9 local implementation, ready for owner review. The owner reports a
private Standard R2 bucket and a separate Hello World gateway Worker. The
repository baseline is `d660b4e` on `main`. The gateway lives outside Astro's
runtime and its published assets. Deploy only [worker.mjs](worker.mjs) to
`portfolio-media-gateway` after approval. The repository's website deployment
workflow is independent.

## Request and storage contract

The only resource is `/home-hero.mp4`, without a query string. Use the approved
21,614,261-byte, 1920 × 1080, 60 fps MP4. Its local SHA-256 is
`964959972789613d0ae4acbf915fa84d211315441b648f6369b9b741db8da4a5`.
Treat this key as immutable. A new file needs an explicit source and object
review, including size and hash. The Worker checks size, which cannot detect a
same-size replacement. The binding itself grants bucket access. The deployed
code limits it to reads of this single key.

| Request or outcome | Response | R2 calls |
| --- | --- | ---: |
| Full GET | 200, streamed MP4 | 1 GET |
| Bounded, open-ended or suffix GET | 206 with the resolved range and its length | 1 GET |
| HEAD, including a syntactically valid Range | 200 with full representation headers and no body | 1 HEAD |
| GET with a valid Range and If-Range | 200 full representation since no validator is published | 1 GET |
| Malformed, oversized or multipart Range | 400 | 0 |
| Unsatisfiable GET range, including a zero-length suffix | 416 with `Content-Range: bytes */21614261` | 0 |
| OPTIONS | 204 for an allowed preflight or plain OPTIONS, otherwise 403 | 0 |
| Unknown path or query, unsupported method, request with a declared body | 404, 405 or 400 respectively | 0 |
| Object missing, size mismatch or binding operation fails | 404 for missing object, otherwise 503 | At most 1 |
| Binding missing | 503 | 0 |

The fixed size makes a correct 416 possible without a metadata read. For a
missing or replaced object, ranges that are unsatisfiable against the configured
size still return that configured 416. Satisfiable requests verify the size
from the single R2 response. Once headers are sent, a midstream error ends the
stream without retry. Do not add conditional reads, metadata probes or retries
without revisiting the cost model.

Successful responses allow one hour of browser caching with
`private, max-age=3600, no-transform`. Errors are `no-store`. There is no Cache
API or custom edge cache. CORS permits credential-free reads from
`https://ianw000.github.io` and `https://www.ianwang.info`, exposes range
headers, and varies by Origin. OPTIONS handles GET/HEAD preflights for Range
and If-Range without storage access. The public Worker URL can still be
requested directly by anyone. CORS, Origin and Referer do not limit spending
or act as authentication.

[R2 binding and range semantics](https://developers.cloudflare.com/r2/api/workers/workers-api-reference/) ·
[Worker response length](https://developers.cloudflare.com/workers/runtime-apis/response/) ·
[HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110)

## Final pre-deployment review

Source review found one storage call site with mutually exclusive branches.
Routing, method and body checks, preflight, invalid ranges, unsatisfiable
GET ranges and a missing binding all exit before that site. HEAD calls
`head` and GET calls `get` for the fixed key. A missing object, wrong size,
binding exception, interrupted stream or client cancellation cannot trigger
another binding call. Cancellation and piping operate on the existing body
stream. There are no Class A operations, additional event handlers,
scheduled or background reads, retries, alternate bindings or network
fallbacks.

The R2 binding accepts an inclusive numeric `offset` and a byte `length`
in one `get`. The gateway resolves inclusive ends and clamps ends and
suffixes to the known file size before calling R2. The metadata size check
uses the full object's size. A range covering the entire file may return
206 with the full interval. The runtime uses `FixedLengthStream` to frame
GET responses. HEAD uses a null body and advertises the full representation
length. Verify that header on the wire because a
[reported Cloudflare HTTP/3 issue](https://github.com/cloudflare/workerd/issues/6830)
can strip HEAD's Content-Length. The earlier 41 mock tests remain the local
evidence. No Worker code changed during this review.

## Cost bound

Cloudflare documents **100,000 requests per Workers Free account per UTC day**,
reset at **00:00 UTC**. Cloudflare usage-based subscriptions use the account's
UTC billing cycle. Check the dates in **Manage Account → Billing → Billable
Usage → R2** instead of assuming calendar-month billing. Allow for an ordinary
monthly interval of up to 31 days and one extra UTC quota slice if the
boundaries fall within UTC days. This gives a deliberately conservative
**32 × 100,000 × 1 = 3,200,000 gateway Class B calls per billing period**.
A calendar-aligned 31-day interval would cap at 3,100,000.

Standard R2 includes **10 million Class B operations**, **1 million Class A
operations**, and **10 GB-month storage** per monthly period. `GetObject` and
`HeadObject` are Class B. This gateway uses zero Class A operations and the
single file represents about 0.022 GB of Standard storage. Current Standard
pricing lists free egress and $0.36 USD per million Class B operations above
the allowance, subject to Cloudflare's billing granularity. Under current
limits, the gateway leaves at least 6.8 million of the included Class B
operations for other usage. This projection excludes other account traffic.

This calculation assumes every production invocation uses the documented Free
HTTP request quota, one metered Class B operation per binding call and no added
triggers, paid upgrades or separate access paths. Disable preview URLs and
leave service bindings to this Worker, scheduled triggers and other
invocation routes unconfigured. Administrative operations, other Workers,
R2 dashboard/S3 access, other buckets and stored objects can independently
consume account allowances. The upload is separate from the gateway's read
budget. Budget alerts notify rather than stop usage. Recheck limits and
pricing before deployment and after configuration changes. A public client
can exhaust the daily Free quota, which can interrupt playback before the
next UTC reset. These are conditional bounds, not a zero-cost or availability
guarantee.

[Workers platform limits](https://developers.cloudflare.com/workers/platform/limits/) ·
[R2 pricing](https://developers.cloudflare.com/r2/pricing/) ·
[Cloudflare billing periods](https://developers.cloudflare.com/billing/understand/how-billing-works/) ·
[Billable Usage](https://developers.cloudflare.com/billing/manage/billable-usage/) ·
[Budget alerts](https://developers.cloudflare.com/billing/manage/budget-alerts/)

### Workers Logs

Disable persistent Workers Logs for this gateway. In the gateway's
**Settings → Observability**, turn **Workers Logs** off, or disable
Observability if the dashboard presents a single control. Check the setting
again after deploying and adding the binding. New Workers may have logging
enabled by default, which can persist invocation records even when the code
contains no console calls. The current Observability Free plan includes
0.5 GB of ingestion per day and seven days of retention, with no paid
additional ingestion on Free. Disabling logs avoids unnecessary ingestion
and has no effect on the R2 operation cap. Use Worker request/error metrics
and R2 usage for routine monitoring. The dashboard live view can help with
short investigations without enabling persistent Workers Logs.

[Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/) ·
[Observability pricing](https://developers.cloudflare.com/observability/pricing/)

## Owner-operated deployment after approval

1. Open **Workers & Pages → portfolio-media-gateway**. Check that Workers is
   on Free. Under **Deployments**, note the current Hello World version for
   rollback. Under **Settings → Domains & Routes**, keep only the existing
   `workers.dev` production route and disable **Preview URLs** if enabled.
   Open R2 separately to verify the bucket remains private. Leave the
   `portfolio-media-poc` Worker alone.
2. Apply the gateway's Workers Logs setting above. Select **Edit code** for
   the gateway. Replace the contents of the existing Hello World JavaScript
   module with all of [worker.mjs](worker.mjs). Paste only that file's
   contents. It uses the Workers module entry point and built-in APIs. It
   requires no imports, dependencies, build step, or API token. Select
   **Deploy**. Until the binding is active, GET on the exact media path
   is expected to return 503.
3. Open the gateway's **Bindings** tab, choose **Add binding**, then **R2
   bucket**. Enter `MEDIA_BUCKET` as the variable name and select
   `portfolio-media` as the bucket. Choose **Add binding** to save. Under
   **Deployments**, verify the active version includes the binding and deploy
   the saved version if the dashboard left it as an inactive version.
4. Use the following bounded smoke checks on the gateway. Expect 200 and
   `Content-Length: 21614261` for HEAD, 206 and `Content-Length: 2` plus
   `Content-Range: bytes 0-1/21614261` for the two-byte request, and 416 and
   `Content-Range: bytes */21614261` for the unsatisfiable range. The second
   GET below includes the Pages Origin and should echo it on the 206.

   ```powershell
   $media = 'https://portfolio-media-gateway.ian980728.workers.dev/home-hero.mp4'
   curl.exe --http2 --max-time 15 -sSI $media
   curl.exe --max-time 15 --max-filesize 2 -sS -D - -o NUL -H 'Range: bytes=0-1' -H 'Origin: https://ianw000.github.io' $media
   curl.exe --max-time 15 --max-filesize 2 -sS -D - -o NUL -H 'Range: bytes=21614259-' $media
   curl.exe --max-time 15 --max-filesize 2 -sS -D - -o NUL -H 'Range: bytes=-2' $media
   curl.exe --max-time 15 --max-filesize 2 -sS -D - -o NUL -H 'Range: bytes=0-1,4-5' $media
   curl.exe --max-time 15 --max-filesize 2 -sS -D - -o NUL -H 'Range: bytes=21614261-' $media
   curl.exe --max-time 15 -sS -i -X OPTIONS -H 'Origin: https://www.ianwang.info' -H 'Access-Control-Request-Method: GET' -H 'Access-Control-Request-Headers: range' $media
   ```

   If `curl.exe --version` does not list HTTP2, omit `--http2` and record
   the protocol shown in the status line. The two tail probes should return
   206 with `Content-Range: bytes 21614259-21614260/21614261`. Expect 400
   for the multipart probe and 204 with the canonical CORS origin for
   preflight. If these checks fail, keep the website source unchanged while
   investigating. Use an HTTP/3-capable client for the separate HTTP/3 check.

5. Verify actual cross-origin playback, seeking and looping in Chromium,
   Firefox and native Safari using a temporary test page or browser-only
   substitution. Check both approved origins for the intended CORS headers.
   Confirm HEAD length on the wire, including HTTP/3 where practical.
   Inspect R2 Class B usage and errors after launch. Metering and dashboards
   can lag. Review hosted results before authorizing any Home source change.

[Worker deployment management](https://developers.cloudflare.com/workers/versions-and-deployments/deployment-management/) ·
[R2 binding reference](https://developers.cloudflare.com/workers/runtime-apis/bindings/r2/) ·
[Preview URL controls](https://developers.cloudflare.com/workers/previews/configuration/)

## Rollback and emergency shutdown

- For excessive usage, disable the gateway's `workers.dev` route and any
  Preview URLs in **Settings → Domains & Routes**. Confirm the URL no longer
  reaches the media handler. Remove `MEDIA_BUCKET` from the gateway and
  verify that the active deployment no longer has it. If the dashboard
  presents changes as an inactive version, deploy the unbound version.
  Existing browser caches and in-flight requests can outlast the change.
  Keep the bucket and object private.
- For a code regression, open **Deployments**, use the previous Hello World
  version's menu and choose **Rollback**. Verify the selected version is active
  at 100% and does not perform R2 reads. A rollback does not reverse R2 state
  or accrued operations. If the website later uses the gateway, revert the
  website source to the last known-good release separately.
- Before reopening, check routes, active bindings, Workers plan, R2 billable
  usage and the reason for shutdown. Keep the PoC Worker separate.

[Disable a workers.dev route](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/) ·
[Worker rollback](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)

## Local verification

From the repository root with Node 26.13.1:

```powershell
node --check infrastructure/cloudflare/media-gateway/worker.mjs
node --test infrastructure/cloudflare/media-gateway/worker.test.mjs
```

The 41 tests passed with no failures or skips. The binding mock records all
calls, rejects access to anything except GET and HEAD, and fails on a second
call. Tests assert zero or one call per path, exact byte ranges, headers,
stream completion and failure, and CORS. Node simulates the length-checking
stream. Actual Cloudflare wire headers, R2 metering and native browser
playback remain deployment smoke checks. The Astro-wide check was attempted
but dependencies are absent in this checkout. The isolated gateway requires
no project dependencies.
