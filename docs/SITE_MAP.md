# Site map

| Owner-confirmed primary page | Existing path | Intended path |
|---|---|---|
| Home | / | / |
| Game Development | /game | /game/ |
| Graphic Design | /graphic | /graphic/ |
| UI/UX Design | /ui-ux | /ui-ux/ |
| About | /about | /about/ |
| Contact section | /about, animated scroll to GET IN TOUCH WITH ME! with no fragment | /about/#contact, native fragment on About |

All five primary routes returned HTTP 200 directly in Chromium. The desktop navigation reached those same paths. [Contact interaction evidence](VISUAL_AUDIT.md#7-navigation-interactions-and-scroll) records different scroll destinations for the two links to /about. /dreadarmilla returned its page text in the earlier inspection. Owner-supplied examples /scotty and /neon-flash await direct verification. Other game listing names include Tigercat Simulator, Neon Break, Dummy Insomnia, Toy Mania, Traffic Jam, Yell Out for Survival, and Other (the owner’s initial inventory called this Other Projects). Audit exact project titles, order, destinations, and whether further routes exist.

Keep the route inventory as a migration checklist. Validate entry and refresh on deployed Pages, slash normalization, external links, and relevant fragments. Document compatibility options and seek approval for unavoidable changes. /foundation-check/ is a temporary development check outside the production inventory.

## Local static routing

Astro generates an `index.html` for each of the five primary routes. The internal link convention uses trailing slashes and the Astro configuration retains its existing default slash handling. Both local Astro development and production preview returned HTTP 200 without redirection for all four secondary routes, with and without a trailing slash. Local refresh was verified. Actual GitHub Pages handling of slashless Wix URLs, redirects, refresh and fragments remains a deployment check.

## Navigation behavior

| Action | Current implementation |
|---|---|
| Select a primary page or open its URL | Native document navigation. Exactly one primary link identifies the page with `aria-current="page"`. |
| Activate HOME or the logo from a different document | Navigate to Home at the top. |
| Activate HOME or the logo on Home | Ordinary same-tab activation scrolls immediately to the top and preserves document, URL, history and counter. Modified activations and the JavaScript-disabled link keep native behavior. |
| Activate CONTACT from another document or open its URL | Native navigation to `/about/#contact`. The focusable heading is the fragment target and ABOUT remains active. |
| Activate CONTACT within About or repeat the current fragment | Native instant fragment navigation and focus. The first activation adds a history entry. Chromium repeated activation without adding another entry. |
| Activate ABOUT from the Contact fragment | Navigate to `/about/` at the top with the fragment cleared. |
| Reload or use Back and Forward | Leave native restoration enabled. The desktop header resynchronizes on scroll and `pageshow`. |

Contact prefers a 90 px gap below the sticky desktop header and a 1 rem offset on narrower screens, clamped to the natural page end. Intentional clicks use shared smooth scrolling. Direct fragments and JavaScript-disabled navigation retain native behavior. Reduced motion uses immediate positioning.

## Milestone 4 temporary Home project destinations

These audited Wix destinations were used in the Home preview and replaced in Milestone 6.6. The table is retained as a historical inventory.

| Home placement | Preview destination |
| --- | --- |
| Recommended | https://www.ianwang.info/dreadarmilla |
| Latest Work | https://www.ianwang.info/tigercat-simulator |
| Neon Flash | https://www.ianwang.info/neon-flash |
| Traffic Jam | https://www.ianwang.info/traffic-jam |
| Neon Break | https://www.ianwang.info/neon-break |
| Dummy Insomnia | https://www.ianwang.info/dummy-insomnia |

The Home artwork gallery uses the in-page lightbox. Legacy Wix `?pgid=` links are deferred.

## Milestone 5 additional Game listing destinations

The Wix widget and route model confirmed ten Game destinations. Six match the Home list above. The four additions below are historical and were replaced in Milestone 6.6.

| Game listing | Temporary preview destination |
| --- | --- |
| Scotty | https://www.ianwang.info/scotty |
| Toy Mania | https://www.ianwang.info/toy-mania |
| Yell Out for Survival | https://www.ianwang.info/yell-out-for-survival |
| Other | https://www.ianwang.info/copy-of-scotty |

Chromium directly verified Other at `/copy-of-scotty` and Tigercat Simulator at `/tigercat-simulator`. Both returned HTTP 200 and identifiable page headings. Other is a collection of mini-projects. The planned Milestone 6 local route is `/other/`. Evaluate legacy Wix path compatibility with project-page reconstruction.

Milestone 5 draft Contact keeps the accepted instant fragment navigation. A route-local history handler restores the Contact heading offset and focus after navigation back to the fragment when the browser restores a scroll position from a later focused control.

The published Contact address and telephone have owner clearance and are restored exactly. Email uses its audited mailto link. The telephone remains text, matching Wix.

### About external destinations

OYA Black Arts Coalition opens `https://oyablackarts.org/` in a new tab. Taoyou Technology Co.,Ltd is plain employment text with no destination. Milestone 8 includes the broader external-link reliability and safety audit.

### Local project detail routing

Scotty now resolves at `/scotty/`. The approved official external link is `https://www.scotty.game/`. The detail-page registry points its Previous and Next actions to `/tigercat-simulator/` and `/neon-flash/`. Their reciprocal detail links point to `/scotty/`. The temporary Game and Home inventory remains frozen until the Milestone 6.6 migration.

Milestone 6.4 adds `/dreadarmilla/`, `/neon-break/`, `/dummy-insomnia/`,
`/toy-mania/`, `/traffic-jam/` and `/yell-out-for-survival/`. All ten detail
pages now have local registry-driven neighbors. Yell Out For Survival wraps
back to Other, and Other points back to Yell Out For Survival. The Yell Out
For Survival itch.io pathname retains the audited spelling
`/yell-out-for-survivial`. The Home and Game listing destinations stay on the
temporary Wix inventory through 6.4.

### Milestones 6.5 and 6.6 canonical destinations

Home and Game now link directly to the canonical routes derived from the typed
project registry. All ten detail pages use the same registry. Other's static
`/copy-of-scotty/` alias retains its canonical metadata, HTML refresh to
`/other/`, and visible fallback anchor. New navigation links use `/other/`.
The two Wix-hosted Web Design showcases linked from Graphic remain intentional
external destinations. The alias's absolute canonical metadata and the Wix
URLs in historical audit and migration records are retained.
