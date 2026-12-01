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

The Contact offset uses a 90 px desktop gap below the sticky header and a 1 rem offset from the viewport top on narrow shells. The heading has `tabindex="-1"` and subsequent keyboard navigation continues into the Contact section. The click-scoped smooth scroll trial did not animate reliably in Chromium. The implementation retains native instant behavior at either motion preference rather than replacing history or focus handling.

## Milestone 4 temporary Home project destinations

Use these audited Wix destinations in the Home preview. Replace them with local project routes during Milestone 6, before domain cutover.

| Home placement | Preview destination |
| --- | --- |
| Recommended | https://www.ianwang.info/dreadarmilla |
| Latest Work | https://www.ianwang.info/tigercat-simulator |
| Neon Flash | https://www.ianwang.info/neon-flash |
| Traffic Jam | https://www.ianwang.info/traffic-jam |
| Neon Break | https://www.ianwang.info/neon-break |
| Dummy Insomnia | https://www.ianwang.info/dummy-insomnia |

The Home artwork gallery uses the in-page lightbox. Legacy Wix `?pgid=` links are deferred.
