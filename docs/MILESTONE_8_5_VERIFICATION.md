# Milestone 8.5 — external links and Wix independence

Milestone 8.5 is complete and owner-accepted. All manual acceptance
checks passed, including the final Visualhawk corporate website correction.
The audit identified no release blockers or unintended Wix runtime dependencies.

Stage A began December 2, 2026, from clean commit `442042c` on
`feature/website-foundation`. The accepted 8.4 record has 15 public
routes, 145 passing Chromium checks, three passing release artifact
checks, and zero axe findings across 32 sampled states. The existing
release artifact matched the recorded 837 files and 342,374,301 bytes.
The independent 837-file build at 342,374,302 bytes remains prior
evidence. The six verification routes stay outside the release.

## Owner decisions

- Keep `ianwang.info` registered at Wix, with Wix managing DNS and
  `https://www.ianwang.info` as the canonical origin. Domain auto-renewal
  is on. The two-year registration is prepaid through January 22, 2028,
  with December 23, 2027 shown as the next payment date. The previous
  two-year payment was CAD 71.14 including HST. Future pricing is open.
- Wix Premium Core auto-renewal is off. The owner reports Wix confirmed
  that the paid period ends April 8, 2027. Preserve the existing Wix
  website and account, including its publication state.
- Milestone 9 will point DNS at GitHub Pages with separate authorization.
  The registrar stays Wix. Preserve canonical, sitemap and structured
  data URLs. Wix independence applies to hosted production pages, paid
  plan requirements and unintended runtime resources.

## Audit method and scope

The public sitemap defined the 15 routes. Chromium read rendered
anchors with JavaScript disabled to capture native direct-view fallbacks.
Source review found the associated Astro and data definitions and the
runtime URL constructors. Links were deduplicated by URL and media by
video ID. The public HTTP check used bounded GETs, an 11-second request
timeout, an explicit redirect limit, and identity review via page
headings, titles and metadata. Requests and redirect targets were
screened before fetching to exclude the retired Taoyou host. There
were no contact actions. The public phone number is text, and the
email link is consistent with the displayed address.

The release review covered HTML, CSS, generated JS, island props,
preload and preconnect references, asset declarations and representative
runtime state. The git-ignored `asset-library/milestone-8-review/external-audit/`
directory holds the rendered placement inventory, redirect chains,
response evidence, video observations and blocked-network log.

## Wix runtime independence

The source and release scan found only two Wix-hosted outbound links,
in `src/pages/graphic.astro` and the built Graphic HTML. The scan
included wixsite.com, wixstatic.com, parastorage.com, Wix service hosts
and recognizable Wix implementation markers. Production media, fonts,
scripts and images use local assets. Canonical and schema URLs are
metadata. Historical audit references and verification fixtures belong
to separate categories. YouTube is an intentional on-demand dependency.

Chromium at 1440 × 900 intercepted the observed wixsite.com hostname
family and the Wix platform and CDN families found on the external
showcase surface, including wix.com, wixstatic.com, parastorage.com
and wixapps.net.
All 15 public pages loaded with no horizontal overflow or missing
completed images. Local font readiness, Home hero playback, Contact
focus, the legacy alias, Graphic reveal and lightbox navigation,
responsive thumbnails, the shared video selector, EasyLife MP4 playback
and teardown, Tigercat carousel motion, Neon Flash animated artwork and
Game-to-Other navigation passed. The audit recorded 513 requests, all
local, with zero Wix attempts, missing local responses or page errors.
The intentionally external showcases were tested separately. This is
observed runtime evidence for the GitHub Pages artifact. Showcase
availability after plan expiry remains a separate account and hosting
question.

## Public outbound destinations

Stage A verified the original 25 HTTP(S) destinations. The final release inventory has 26 unique outbound HTTP(S) destinations plus one mailto link. The table records the final URL when it differs from the original. LinkedIn showed a public Ian Wang profile and gated some additional details behind sign-in. Footer placements retain their new-tab behavior. LinkedIn also appears in Home and About JSON-LD as a non-fetching identity reference. The Canada-format phone number is displayed as text, and the release has no tel: anchor.

| Original URL | Purpose or label | Placements and source | Status, identity and action |
| --- | --- | --- | --- |
| `https://www.linkedin.com/in/ianwang8585/` | LinkedIn | All 15 footers · `data/seo.ts, PortfolioFooter.astro` | Verified redirect · 301 → 200 · Final https://www.linkedin.com/in/ianwang8585 · Ian Wang - Toronto, Ontario, Canada \| Professional Profile \| LinkedIn. Keep the owner-approved URL. Public profile verified. |
| `https://github.com/IanW000` | GitHub | All 15 footers · `PortfolioFooter.astro` | Verified · 200 · IanW000 (Ian Wang) · GitHub. Keep. |
| `https://ian8585.itch.io/` | itch.io | All 15 footers + UI/UX notes · `PortfolioFooter.astro`, `pages/ui-ux.astro` | Verified · 200 · Ian Wang - itch.io. Keep. |
| `https://www.youtube.com/channel/UCC4-pcFQkhfX-oUhNLsEc9A` | YouTube | All 15 footers · `PortfolioFooter.astro` | Verified · 200 · Ian Wang - YouTube. Keep. |
| `https://ian9807281.wixsite.com/metamental` | View MetaMental | `/graphic/` · `pages/graphic.astro` | Verified · 200 · Home \| MetaMental. Retain pending plan and site confirmation. |
| `https://ian9807281.wixsite.com/cairdrop` | View Caridrop | `/graphic/` · `pages/graphic.astro` | Verified · 200 · Main Terminal \| CairDrop. Retain pending plan and site confirmation. |
| `https://www.yorku.ca/` | York University ↗ | `/about/` · `data/aboutContent.ts` | Verified · 200 · York University \| Toronto, Canada. Keep. |
| `http://www.senecacollege.ca/` | Seneca College ↗ | `/about/` · `data/aboutContent.ts` | Verified redirect · 301 → 301 → 200 · Final https://www.senecapolytechnic.ca/home.html · Home \| Seneca Polytechnic, Toronto, Canada. Propose direct HTTPS landing URL. |
| `https://www.tigercat.com/` | Tigercat Industries Inc. ↗ | `/about/` · `data/aboutContent.ts` | Verified redirect · 301 → 200 · Final https://tigercat.com/ · Logging \| Material Processing \| Off Road Industrial \| Tigercat \| TCi. Keep. |
| `https://oyablackarts.org/` | OYA Black Arts Coalition ↗ | `/about/` · `data/aboutContent.ts` | Verified · 200 · OYA Black Arts Coalition. Keep. |
| `https://visualhawksolutions.com/` | Visualhawk Solutions Inc. ↗ | `/about/` · `data/aboutContent.ts` | Verified · 200 at the exact HTTPS URL. Corporate homepage identifies Visualhawk Solutions Inc. and names Scotty among its projects. Opens in a new tab. |
| `https://www.scotty.game/` | Official Scotty project site | `/scotty/` · `data/projects/scotty.ts, registry.ts` | Verified in Stage A · 200 · Home :: Scotty.game. Retains same-tab behavior. |
| `https://www.thebentway.ca/` | The Bentway Toronto ↗ | `/about/` · `data/aboutContent.ts` | Verified redirect · 301 → 200 · Final https://thebentway.ca/ · Toronto's shared space - The Bentway. Keep. |
| `https://www.chengpin.ca/graphic-design` | Chengpin Creative Design ↗ | `/about/` · `data/aboutContent.ts` | Verified redirect · 301 → 301 → 200 · Final https://chengpin.ca/graphic-design-services · Graphic Design Services in Toronto. Keep. |
| `mailto:ian980728@gmail.com` | ian980728@gmail.com | `/about/` · `pages/about.astro` | Valid address, visible text matches. Keep. |
| `https://github.com/IanW000/UbisoftNEXT2023` | GitHub - IanW000/UbisoftNEXT2023 · GitHub | `/other/` · `data/projects/representative.ts, registry.ts` | Verified · 200 · GitHub - IanW000/UbisoftNEXT2023 · GitHub. Keep. |
| `https://github.com/IanW000/UE4MultiplayerGamePong-` | GitHub - IanW000/UE4MultiplayerGamePong- · GitHub | `/other/` · `data/projects/representative.ts` | Verified · 200 · GitHub - IanW000/UE4MultiplayerGamePong- · GitHub. Keep. |
| `https://github.com/IanW000/UnityVRInjectionSimulator` | GitHub - IanW000/UnityVRInjectionSimulator · GitHub | `/other/` · `data/projects/representative.ts` | Verified · 200 · GitHub - IanW000/UnityVRInjectionSimulator · GitHub. Keep. |
| `https://github.com/IanW000/UnityOpenEndedKidGame` | GitHub - IanW000/UnityOpenEndedKidGame · GitHub | `/other/` · `data/projects/representative.ts` | Verified · 200 · GitHub - IanW000/UnityOpenEndedKidGame · GitHub. Keep. |
| `https://www.tigercat.com/feature/virtual-operator-training/` | Virtual Operator Training \| Tigercat Simulator \| Tigercat CTL | `/tigercat-simulator/` · `data/projects/representative.ts` | Verified redirect · 301 → 200 · Final https://tigercat.com/feature/virtual-operator-training/ · Virtual Operator Training \| Tigercat Simulator \| Tigercat CTL. Keep. |
| `https://ian8585.itch.io/neon-flash` | Neon Flash | `/neon-flash/` · `data/projects/representative.ts` | Verified · 200 · Neon Flash by Ian Wang. Keep. |
| `https://ian8585.itch.io/dreadarmilla` | DreadArmilla | `/dreadarmilla/` · `data/projects/dreadarmilla.ts` | Verified · 200 · DreadArmilla by Ian Wang. Keep. |
| `https://avanic-insanity.itch.io/neon-break` | Neon Break | `/neon-break/` · `data/projects/neon-break.ts` | Verified · 200 · Neon Break by Avanic_Insanity, LukasRad, Ian Wang, doyouwantpoweryoungman, EpicNicks. Keep. |
| `https://avanic-insanity.itch.io/dummy-insomnia` | Dummy Insomnia | `/dummy-insomnia/` · `data/projects/dummy-insomnia.ts` | Verified · 200 · Dummy Insomnia by Avanic_Insanity, doyouwantpoweryoungman, LukasRad, EpicNicks, Ian Wang. Keep. |
| `https://avanic-insanity.itch.io/toy-mania` | Toy Mania | `/toy-mania/` · `data/projects/toy-mania.ts` | Verified · 200 · Toy Mania by Avanic_Insanity, EpicNicks, doyouwantpoweryoungman, LukasRad, Ian Wang. Keep. |
| `https://ian8585.itch.io/traffic-jam` | Traffic Jam | `/traffic-jam/` · `data/projects/traffic-jam.ts` | Verified · 200 · Traffic Jam by Ian Wang, dch789, stephenlee, JulyanK_P, Ousmanda, Jdas123. Keep. |
| `https://ian8585.itch.io/yell-out-for-survivial` | Yell Out for Survival | `/yell-out-for-survival/` · `data/projects/yell-out-for-survival.ts` | Verified · 200 · Yell Out for Survival by Ian Wang. Keep. |

## YouTube inventory and live playback

The 25 placements reference 24 unique videos. Neon Flash 3rd Demo is shared by Neon Flash and UI/UX. Native direct-view URLs use `https://www.youtube.com/watch?v={ID}` and add `&t=48s` for Maxverse. On-demand embeds use `https://www.youtube-nocookie.com/embed/{ID}?autoplay=1&playsinline=1` and add `&start=48` for Maxverse. The other start times remain zero. The shared components provide matching native or error-state fallbacks.

All 24 oEmbed responses matched the intended content. Chromium opened real players on the local preview origin, with playback verified by decoded video and advancing media time. The first bounded pass verified 18 videos. One targeted retry of each remaining video verified all six. Maxverse was activated in the actual Graphic gallery and advanced from 48.000 to 48.671 seconds. No embedding restriction was observed under these conditions.

The player exposed 13 automatic caption tracks across 24 videos, 12 English and one Spanish. Availability and accuracy of all other tracks and audio-description versions remain unconfirmed. This is point-in-time playback and caption metadata evidence. The 8.4 local-media and document limitations carry forward.

| Video ID | Verified YouTube title | Placement | Source | Cue | Live | Observed captions |
| --- | --- | --- | --- | --- | --- | --- |
| `7DVVuTpVoNA` | [Day'DREAm] 3D Animation created by Maya | `/graphic/` | `data/mainGalleryArtwork.ts` | 0 s | Played | Track data unconfirmed |
| `VEuda9mUihQ` | [Maxverse] Procedural 3D Art created by Max Cycling 74 | `/graphic/` | `data/mainGalleryArtwork.ts` | 48 s | Played | English (auto-generated) |
| `f89uDmCZOBY` | Megalovania in Max Cycling 74 | `/graphic/` | `data/mainGalleryArtwork.ts` | 0 s | Played | Spanish (auto-generated) |
| `Pe-1NXfmNVI` | [Surviving] Procedural 3D Art created by Max Cycling 74 | `/graphic/` | `data/mainGalleryArtwork.ts` | 0 s | Played | English (auto-generated) |
| `Wn5V3RLolu0` | [Neon Flash] 3rd Demo - Sci-fi ARPG Game - UE5 | `/ui-ux/`, `/neon-flash/` | `data/mainGalleryArtwork.ts`, `data/projects/representative.ts` | 0 s | Played | Track data unconfirmed |
| `oexk9rBuHZE` | UbisoftNext2023 | `/other/` | `data/projects/representative.ts` | 0 s | Played | English (auto-generated) |
| `B54pHLkNOaY` | UE4 Multiplayer Pong Demo | `/other/` | `data/projects/representative.ts` | 0 s | Played | Track data unconfirmed |
| `c95t8LrHFD8` | [Injection Simulator] Demo - VR Educational Envionment made by Unity | `/other/` | `data/projects/representative.ts` | 0 s | Played | Track data unconfirmed |
| `9lszSbRoZkc` | [Neon Flash] 8th Demo Block, Counter, Debuffs - Sci-fi ARPG Game - UE5 | `/neon-flash/` | `data/projects/representative.ts` | 0 s | Played | English (auto-generated) |
| `JyuiuuWe2SE` | [Sago Theatre] Demo - Open-ended Puzzle Game made by Unity | `/other/` | `data/projects/representative.ts` | 0 s | Played | English (auto-generated) |
| `SFgXHdv3vm4` | [Neon Flash] 6th Demo Berserker Boss Fight - Sci-fi ARPG Game - UE5 | `/neon-flash/` | `data/projects/representative.ts` | 0 s | Played | Track data unconfirmed |
| `25TtR5Rruyo` | [Neon Flash] 7th Demo Countess Boss Fight - Sci-fi ARPG Game - UE5 | `/neon-flash/` | `data/projects/representative.ts` | 0 s | Played | English (auto-generated) |
| `GF64oGV88Js` | [Neon Flash] 4th Demo Optimized Main Menu - Sci-fi ARPG Game - UE5 | `/neon-flash/` | `data/projects/representative.ts` | 0 s | Played | Track data unconfirmed |
| `BA-5tbcLYWc` | [Neon Flash] 5th Demo Skill Tree - Sci-fi ARPG Game - UE5 | `/neon-flash/` | `data/projects/representative.ts` | 0 s | Played | English (auto-generated) |
| `dJekIXABMRE` | [Neon Flash] 1st Demo - Sci-fi ARPG Game - UE5 | `/neon-flash/` | `data/projects/representative.ts` | 0 s | Played | English (auto-generated) |
| `W_xDH9f73EM` | [Neon Flash] 2nd Demo - Sci-fi ARPG Game - UE5 | `/neon-flash/` | `data/projects/representative.ts` | 0 s | Played | Track data unconfirmed |
| `rk_W1LkyN-Y` | FPS survival game [DreadArmilla] Tech Demo | `/dreadarmilla/` | `data/projects/dreadarmilla.ts` | 0 s | Played | Track data unconfirmed |
| `Ox38NjEjYQs` | FPS survival game [DreadArmilla] Gameplay | `/dreadarmilla/` | `data/projects/dreadarmilla.ts` | 0 s | Played | Track data unconfirmed |
| `aTfgXNHmhX8` | Hack and Slash Game [Neon Break] GamePlay | `/neon-break/` | `data/projects/neon-break.ts` | 0 s | Played | English (auto-generated) |
| `Q2oCWBzJa80` | Stealth Horror Game [Dummy Insomnia] Gameplay | `/dummy-insomnia/` | `data/projects/dummy-insomnia.ts` | 0 s | Played | English (auto-generated) |
| `qYtz482rUQ4` | Traffic Jam Game trailer 2022 | `/traffic-jam/` | `data/projects/traffic-jam.ts` | 0 s | Played | English (auto-generated) |
| `rDxqJJxJcxc` | 2D Puzzle Game [Toy Mania] Gameplay | `/toy-mania/` | `data/projects/toy-mania.ts` | 0 s | Played | Track data unconfirmed |
| `fqcF2I2a-cc` | Multi-genre Sound-driven Game [Yell Out For Survival] Gameplay | `/yell-out-for-survival/` | `data/projects/yell-out-for-survival.ts` | 0 s | Played | English (auto-generated) |
| `dRedzKVfGTg` | Chaotic Couch Co-op Crossing Guard Game [Traffic Jam] Gameplay | `/traffic-jam/` | `data/projects/traffic-jam.ts` | 0 s | Played | English (auto-generated) |

## Wix Web Design showcases

| Showcase | Observed public evidence | Recommendation |
| --- | --- | --- |
| [MetaMental](https://ian9807281.wixsite.com/metamental) | 200 and self-canonical at its Wix URL. The browser showed the MetaMental concept, including its mental-health product narrative and Solutions, Vision and Blog navigation. The Wix banner and public site identifier ending in `a682` were present. | Retain the external site pending the owner's confirmation of site and plan assignment. |
| [CairDrop](https://ian9807281.wixsite.com/cairdrop) | 200 and self-canonical at its Wix URL. The browser showed the CairDrop parcel concept and Main Terminal, Launch, COVID-19 and Blog navigation. The Wix banner and a different public site identifier ending in `a48` were present. The local link label currently says “Caridrop”. | Retain the external site pending the same confirmation. Approve the label spelling correction separately. |

Distinct site identifiers establish separate Wix site instances in the
public metadata. The current custom-domain portfolio returned its own
identifier ending in `49ec`, distinct from both showcases. The two
entry pages and their primary navigation links contained no link or
captured resource on `ianwang.info`.
Each showcase itself requested Wix assets and services. The browser
rendered the entry pages, with purchase, signup and contact actions
left untouched. Internal subpage functionality and premium feature
requirements remain unverified.

Wix documents that plans are assigned separately per site and that a
published site can remain available at its free Wix URL after expiry.
These observations support retaining both showcase links if the owner
confirms publication, plan assignment and the continuity of the intended
showcase features. The public pages cannot establish account-level plan
assignment or guarantee access after April 8, 2027.
[Wix plan assignment and expiry](https://support.wix.com/en/article/upgrading-your-site-to-premium-3066683)
[Wix cancellation and public site availability](https://support.wix.com/en/article/canceling-a-wix-premium-or-studio-plan)

## Remediation priorities and acceptance gate

- **Release blockers.** The audit found none in the new portfolio's
  runtime or published outbound destinations. No mandatory production
  changes are recommended on the observed evidence.
- **Confirmed broken inbound destination.** The public LinkedIn profile
  links to `/toy-mania-1` on the current portfolio domain, and that exact
  project-title URL returned 404. The release has `/toy-mania/`. This
  is an external profile backlink, outside the 25 outbound HTTP URLs.
  Recommend an owner update to the canonical project URL once it is
  live. Consider a static compatibility alias only with separate
  approval if preserving that old inbound URL is desirable.
- **Optional changes requiring approval.** Use the verified HTTPS
  Seneca destination directly to remove the initial HTTP hop.
  Correct the Graphic label from Caridrop to CairDrop while retaining
  the working URL. Confirm whether About's Visualhawk employer label
  intentionally leads to its Scotty project site. That URL resolves to
  the approved Scotty destination and remains appropriate on the project
  page. A different About destination would need owner evidence.
- **Continuity decision.** Keep both Wix showcase links if the owner
  confirms that the work remains published and its essential features
  can run at the free URLs. If an essential showcase cannot remain
  available, review an approved screenshot or recording first.
  A separate reconstruction is an option only if preservation
  through the existing site or approved evidence proves insufficient.
- **Accepted accessibility limits and follow-up.** Verify caption quality
  and other media alternatives separately where speech, sound or visual
  action conveys information. Live playback success and automatic caption
  metadata support access checks, with caption accuracy, manual caption
  coverage and audio-description availability still open. Keep the
  approved Maxverse cue and all existing video placements and controls.

### Minimal owner verification

1. In the Wix site list, match the two published free URLs to MetaMental
   and CairDrop. In Premium Subscriptions, compare the Core plan's
   assigned site with those two sites and the main portfolio. Confirm
   the intended showcase features will remain available without another
   subscription or dependency on the portfolio's custom domain.
2. Reopen each public free URL after DNS pointing and again after the
   Core expiry. Spot-check the design and one representative subpage.
   Preserve the existing publication settings.
3. If caption coverage matters for release review, check one captioned
   clip with essential sound such as Yell Out For Survival and one
   unconfirmed example such as Neon Flash 3rd Demo. Check the actual
   caption language and usefulness in the player. Confirm the stale
   LinkedIn Toy Mania backlink plan as part of cutover.

At the end of Stage A, Stage B required explicit approval of the selected changes or approval
to close with the current production links. For any approved changes,
validate the rendered URLs and names, rerun the focused affected
navigation and release checks, and preserve the Wix-blocked baseline,
cue and fallback behavior. The audit used the accepted release
artifact. No source, production media, hosting, DNS or subscription
changes were made. The full regression and build baselines are reused
from 8.4. The owner's later decisions and the Stage C evidence are below.

## Stage B owner decisions and implementation

Stages B and C started at the same `442042c` revision on
`feature/website-foundation`, with Stage A documentation already in
the working tree and an empty Git index.

The owner confirmed in the Wix dashboard that MetaMental and CairDrop
are separate, independently published Wix Free Sites. Their public
URLs are accessible and their intended showcase functionality works.
Both sites can present the work without the portfolio's Premium Core
plan or another paid plan. Retain both links. Wix-hosted resources on
these external sites are intentional. Future availability depends on
the independently hosted sites remaining published and functional.
The dashboard confirmation resolves the Stage A continuity decision.

| Production file | Approved change |
| --- | --- |
| `src/pages/toy-mania-1.astro` | Static alias using the Other alias's HTML refresh and native link pattern. Its canonical refresh target and fallback use the existing Toy Mania project route. |
| `src/data/aboutContent.ts` | Seneca College links directly to `https://www.senecapolytechnic.ca/home.html`. The historical name, icon, education detail and new-tab behavior remain. |
| `src/data/mainGalleryArtwork.ts` | CairDrop title and image alternative text use the correct spelling, giving the existing anchor the accessible name “View CairDrop”. The existing artwork, Wix URL and new-tab behavior remain. |

The owner revised the Visualhawk destination during final acceptance.
About links to the employer's corporate site in a new tab. Scotty keeps
its same-tab project link. The Stage A inventory records the original
Seneca target and former CairDrop label as historical evidence.

## Stage C verification

The final release emits 17 HTML pages, comprising
15 canonical portfolio pages and two static aliases. Both aliases
remain outside the canonical sitemap. All six verification routes
and their fixture assets remain excluded.

- **Five release artifact checks passed on the final release.** The
  targeted Visualhawk runtime check passed during implementation, and
  the four remaining artifact checks passed in the closure run. Chromium verified
  `/toy-mania-1` and `/toy-mania-1/` both reaching `/toy-mania/`
  without JavaScript, the canonical destination, the native fallback
  with refresh suppressed, and Toy Mania's reciprocal navigation.
  The alias emits `dist/toy-mania-1/index.html` and serves an HTML
  refresh. GitHub Pages handling of both requested forms still needs
  a deployed check.
- **Four earlier Stage C focused Chromium checks passed.** Home and Game
  routing, the Other alias, Graphic's video-selector interaction,
  and reciprocal navigation on all ten detail pages passed.
- The targeted runtime test blocked all nonlocal requests while
  checking About, Graphic, Scotty and the Toy Mania alias and
  destination. Graphic's video selector also hydrated in this test.
  No external request attempts, missing local responses or page errors
  were observed.
- Seneca and Visualhawk are the approved outbound URL changes.
  All 25 YouTube placements
  matched Stage A exactly, including Maxverse's cue. Stage A's 24
  live playbacks and 13 observed automatic caption tracks remain
  reference evidence. Caption accuracy, additional caption coverage,
  audio description, local-media alternatives and résumé accessibility
  remain documented limitations.

Stage A's complete Wix-blocked check on 15 routes, nine interactions
and 513 local requests was reused. Stage C used only the focused
checks above and did not repeat the complete external-link, media,
accessibility or browser audits. Git whitespace checks passed. The
index is empty and the raw verification evidence remains ignored.

## Final manual acceptance and Milestone 9 follow-up

1. Open the locally served `/toy-mania-1` and `/toy-mania-1/` URLs
   with JavaScript disabled. Confirm they reach Toy Mania and
   `/copy-of-scotty/` still reaches Other.
2. Check About shows “Seneca College” and that its link opens the
   verified HTTPS destination in a new tab. Confirm the Visualhawk
   link opens the corporate site in a new tab.
3. In Graphic, verify the “View CairDrop” accessible name and confirm
   both showcase links open their accepted free sites.

After GitHub Pages deployment, verify both legacy aliases, including
both historical Toy Mania URL forms on the canonical domain. The owner will update the LinkedIn
backlink to `https://www.ianwang.info/toy-mania/` after deployment
verification. Reopen both Wix showcases after DNS pointing and again
after Premium Core expires on April 8, 2027. Preserve Wix domain
registration, DNS management, domain auto-renewal and the old Wix site
and account. Use DNS pointing and retain the canonical www origin.
Complete the Maintenance Guide after deployment and maintenance
procedures are established.

### Final Visualhawk correction

The owner accepted the corrected employer link in About. The only
production change in this refinement was the employer URL in
`src/data/aboutContent.ts`, with the matching assertion updated in
`tests/public-artifact.release.ts`.

A fresh GET returned HTTP 200 at `https://visualhawksolutions.com/`.
The page identifies Visualhawk Solutions Inc. as the company and
references Scotty as a project. A fresh rendered inventory counted
26 unique outbound HTTP(S) destinations plus the existing mailto.
Scotty remains among those 26, now solely as the project website.

Strict Astro and TypeScript checks and one targeted Playwright test
passed. The test verified both rendered destinations and their
respective new-tab and same-tab behavior. The fresh release contains
**838 files and 342,374,723 bytes**. Git whitespace checks passed and the
index is empty. The retired Taoyou URL was excluded from the audit
requests and remains plain text. Caption accuracy and additional
coverage, audio description, local-media and document alternatives,
automatic motion limits, and point-in-time third-party availability
remain documented. Comprehensive regression is reserved for 8.6.
