# Portfolio maintenance guide

The production site is [www.ianwang.info](https://www.ianwang.info/). The last accepted deployment at this handoff is `bc3a686` on `main`. This guide is for maintaining the Astro site, publishing an approved change, and recovering from a problem without affecting the Wix backup.

## Contents

[Quick reference](#quick-reference)

- [A. Architecture and repository overview](#a-architecture-and-repository-overview)
- [B. Local development](#b-local-development)
- [C. Routine content edits](#c-routine-content-edits)
- [D. Add a game project](#d-add-a-game-project)
- [E. Galleries and media](#e-galleries-and-media)
- [F. Design system and fonts](#f-design-system-and-fonts)
- [G. SEO and URLs](#g-seo-and-urls)
- [H. R2 and the media Worker](#h-r2-and-the-media-worker)
- [I. Wix domain and DNS](#i-wix-domain-and-dns)
- [J. Publishing](#j-publishing)
- [K. Troubleshooting and recovery](#k-troubleshooting-and-recovery)
- [L. AI-assisted maintenance](#l-ai-assisted-maintenance)
- [M. Periodic maintenance and limitations](#m-periodic-maintenance-and-limitations)

## Quick reference

| Task | Start here |
| --- | --- |
| Home introduction | [`src/data/homeIntroduction.ts`](../src/data/homeIntroduction.ts) |
| Featured projects | [`src/data/homeProjects.ts`](../src/data/homeProjects.ts), `featuredProjects` |
| About content and contact | [`src/data/aboutContent.ts`](../src/data/aboutContent.ts) and the contact block in [`src/pages/about.astro`](../src/pages/about.astro) |
| Update the résumé | Edit the original Google Doc and [check the public preview](#résumé) |
| Add a game project | [Section D](#d-add-a-game-project) |
| Edit Graphic or UI/UX galleries | [`src/data/mainGalleryArtwork.ts`](../src/data/mainGalleryArtwork.ts) and [Section E](#e-galleries-and-media) |
| Update design tokens | [`src/styles/tokens.css`](../src/styles/tokens.css) |
| Update SEO | [`src/data/seo.ts`](../src/data/seo.ts) and [Section G](#g-seo-and-urls) |
| Replace the hero video | [Section H](#h-r2-and-the-media-worker) |
| Publish an update | [Section J](#j-publishing) |
| Roll back | [Publishing](#j-publishing) for the site, [Section H](#h-r2-and-the-media-worker) for media, and [Section I](#i-wix-domain-and-dns) for DNS |

## A. Architecture and repository overview

Astro generates static documents from [src/pages](../src/pages). One `.astro` file normally produces one route. The frontmatter runs during the build, while a client script or a hydrated React island runs in the browser. Use Astro and CSS for content and layout. Use existing React islands for interactive widgets. `client:visible` delays gallery and project video hydration until the island approaches the viewport. There is no portfolio application server. Strict TypeScript checks content and component contracts.

| Location | Responsibility |
| --- | --- |
| [BaseLayout](../src/layouts/BaseLayout.astro) and [PortfolioLayout](../src/layouts/PortfolioLayout.astro) | HTML shell, global styles, SEO, header and navigation behavior |
| [ProjectPageLayout](../src/components/projects/ProjectPageLayout.astro) | Project shell, heading, Previous/Next and footer |
| [Project data](../src/data/projects) and [registry](../src/data/projects/registry.ts) | Facts, media and the typed order of project routes |
| [Content data](../src/data) and [components](../src/components) | Listings, captions, shared galleries and page sections |
| [Styles](../src/styles) | Tokens, fonts, shared CSS and project conventions |
| [src/assets](../src/assets) | Approved production inputs imported by Astro and processed into responsive variants |
| [public](../public) | Stable paths copied directly. Includes MP4s, fonts, the fallback résumé PDF and branding |
| `asset-library/` | Ignored original media, inventory, review captures and scratch tools. Keep an independent backup |
| [Astro config](../astro.config.mjs) and [verification config](../astro.verification.config.mjs) | Public `dist/` and verification-only `dist-verification/` builds |
| [Deployment workflow](../.github/workflows/deploy-pages.yml) | Builds on Ubuntu, runs release checks and publishes only `dist/` to GitHub Pages |
| [Worker source and runbook](../infrastructure/cloudflare/media-gateway/README.md) | Separate Cloudflare deployment. The Pages workflow does not deploy it |

GitHub Pages serves the portfolio HTML and assets. Wix registers the domain and answers DNS. Cloudflare Workers reads the Home video from private R2 and serves it over HTTP. The local poster and normal site content remain usable when that service is unavailable. The production artifact must build from repository files and installed dependencies alone.

## B. Local development

Install Git or GitHub Desktop, Node **26.13.1** from [.node-version](../.node-version), and npm **12.2.3** as used by CI. Use the lockfile. FFmpeg and FFprobe are needed only when preparing video. Playwright browser downloads are separate from npm dependencies.

From PowerShell at the repository root:

```powershell
node --version
npm.cmd --version
npm.cmd ci
npm.cmd run dev
```

If needed, install npm at the pinned version with `npm.cmd install --global npm@12.2.3`. On macOS or Linux, use `npm` and `npx` in place of their `.cmd` shims. Open the URL Astro prints. Stop a local server with Ctrl+C.

| Task | Command |
| --- | --- |
| Astro and TypeScript | `npm.cmd run check` |
| Release build and preview | `npm.cmd run build`, then `npm.cmd run preview` |
| Verification build and preview | `npm.cmd run build:verification`, then `npm.cmd run preview:verification` |
| Install browsers for local tests | `npx.cmd playwright install chromium firefox webkit` |
| Target a spec | `npm.cmd run build:verification`, then `npx.cmd playwright test tests/home.spec.ts` |
| Full Chromium regression | `npm.cmd run test:e2e` |
| Browser compatibility | After the verification build, `npx.cmd playwright test --config playwright.compat.config.ts --project firefox --project edge` |
| Production artifact checks | `npm.cmd run test:release`, or run `npx.cmd playwright test --config playwright.release.config.ts` against a freshly built `dist/` |

The dev and verification configs inject fixtures from [src/verification](../src/verification). The default release build excludes them. Playwright starts its own preview on port 4323 for the default suite, 4324 for compatibility and 4325 for release tests. Stop a conflicting preview if the port is in use. Branded Edge or Chrome tests require those executables. Browser-engine results do not establish native Safari results.

For a copy or link edit, run strict checks, inspect the changed page in preview and run the relevant spec if it covers the change. Run release checks before publishing. Use the broader Chromium suite and targeted desktop browser coverage when changing shared navigation, media, SEO, layout, hydration or dependencies. Reuse existing evidence for untouched functionality.

## C. Routine content edits

- **Home.** Edit `introduction` in [homeIntroduction.ts](../src/data/homeIntroduction.ts). Edit `featuredProjects` in [homeProjects.ts](../src/data/homeProjects.ts) for the hero cards, and `homeProjects` for the longer Game Development highlights. Preserve complete data and per-image framing settings. Layout is in [HomeHero](../src/components/HomeHero.astro), [HomeProject](../src/components/HomeProject.astro) and [index.astro](../src/pages/index.astro).
- **About.** Edit `introduction`, `education`, `work` and `skills` in [aboutContent.ts](../src/data/aboutContent.ts). Edit the contact block in [about.astro](../src/pages/about.astro). Keep the `contact` element ID and update both the visible email and `mailto:` destination together. Check the Contact shortcut from another route.
- **Links.** Shared navigation lives in [siteNavigation.ts](../src/data/siteNavigation.ts), social destinations in [PortfolioFooter](../src/components/PortfolioFooter.astro) and the shared LinkedIn value in [seo.ts](../src/data/seo.ts). Graphic's Wix showcase destinations are `webLinks` in [graphic.astro](../src/pages/graphic.astro), indexed against `webDesign`. Keep that order aligned. For project links, check the project's data and the rendered destination. Use `projectPath(id)` for internal project links.
- **Existing projects.** Start with the file in [src/pages](../src/pages) and follow its imports to the source data. Some projects use [representative.ts](../src/data/projects/representative.ts). Change copy, imports, gallery records or video records at the source. Keep the old slug unless a URL migration is intentional.

### Favicon

Export the gold symbol on a transparent background to `public/favicon.png` (32×32) and `public/apple-touch-icon.png` (180×180). Use the larger PNG for the 16×16 and 48×48 sizes and the smaller PNG for 32×32. Package all three sizes into `public/favicon.ico` with transparency preserved. Keep these names so the shared links in [BaseLayout.astro](../src/layouts/BaseLayout.astro) continue to work. Check `/favicon.ico` and the browser tab in a fresh browser profile before publishing.

### Résumé

Once the Google Docs link is published, edit the original résumé in Google Docs and wait for it to save. Visitors who open **RESUME** on Home see the latest saved version in a new tab. Content updates require no local PDF replacement, Git commit, build or website deployment.

Keep sharing set to **Anyone with the link — Viewer**. Check the [public preview](https://docs.google.com/document/d/1bLa8whdpVapn2c7ZE9kra6tlgxfY4iQ1VsqmoUhjJRI/preview) in a signed-out window after editing. If access becomes restricted, restore viewer sharing. If the document ID changes, update `resumePreviewUrl` in [homeIntroduction.ts](../src/data/homeIntroduction.ts) and the expected preview URL in [home.spec.ts](../tests/home.spec.ts), then test and publish the link change through the manual workflow.

Keep [public/resume.pdf](../public/resume.pdf) until the owner approves removal. It remains publicly accessible at `/resume.pdf` as a manual fallback. It does not track Google Docs edits or open automatically if Google Docs is unavailable.

## D. Add a game project

This worked example is hypothetical. It uses **Signal Drift**, slug `signal-drift`, and assumes a screenshot and card image you own. Nothing in this example exists in production.

1. Store original captures privately under `asset-library/signal-drift/`. Prepare approved `card.webp` and `bridge.webp` in a new `src/assets/signal-drift/` folder using the guidance in [Galleries and media](#e-galleries-and-media). Check crop and readable UI at display size.
2. Add `['signal-drift', 'Signal Drift'],` to the `projects` array in [registry.ts](../src/data/projects/registry.ts) in the desired Previous/Next position. This extends `ProjectId`. [ProjectNavigation](../src/components/projects/ProjectNavigation.astro) derives circular neighbors from that array, so there are no manual neighbor links to edit.
3. Create `src/data/projects/signal-drift.ts` following the existing [Neon Break data](../src/data/projects/neon-break.ts).

```ts
import type { GallerySource } from '../../components/gallery/galleryTypes';
import bridge from '../../assets/signal-drift/bridge.webp';

export const overview = [
  { label: 'ROLE', lines: ['Gameplay Programmer'] },
  { label: 'BRIEF DESCRIPTION', lines: ['A prototype about repairing a drifting station.'] },
] as const;

export const metadata = [
  { label: 'GENRE', lines: ['Exploration'] },
  { label: 'PLATFORM', lines: ['PC'] },
] as const;

export const screenshots: readonly GallerySource[] = [
  { id: 'signal-drift-bridge', image: bridge, title: 'Station bridge',
    alt: 'A dim spacecraft bridge with orange navigation screens.' },
];

// Substitute the ID of your actual, embeddable upload before using this.
export const videos = [{ id: 'YOUR_VIDEO_ID', title: 'Signal Drift gameplay' }];
```

4. Create `src/pages/signal-drift.astro`. Use the optional video section only after replacing the placeholder with an approved video ID. This example uses the default screenshot layout. Only use measured layout data when you have verified geometry for that exact collection.

```astro
---
import ProjectPageLayout from '../components/projects/ProjectPageLayout.astro';
import ProjectIntroduction from '../components/projects/ProjectIntroduction.astro';
import ProjectVideos from '../components/projects/ProjectVideos.astro';
import ProjectScreenshots from '../components/projects/ProjectScreenshots.astro';
import { overview, metadata, videos, screenshots } from '../data/projects/signal-drift';
---
<ProjectPageLayout id="signal-drift" title="SIGNAL DRIFT">
  <ProjectIntroduction {overview} {metadata} />
  <ProjectVideos items={videos} title="GAMEPLAY VIDEO" />
  <ProjectScreenshots sources={screenshots} />
</ProjectPageLayout>
```

5. In [gameListing.ts](../src/data/gameListing.ts), import `signalDrift` from `'../assets/signal-drift/card.webp'`. Add the following entry to `sideGames`, or use `professionalGames` for a professional project. The Game page builds its cards from these arrays. This order is independent of the registry navigation order.

```ts
{ title: 'Signal Drift', role: 'Gameplay Programmer', id: 'signal-drift', artwork: signalDrift },
```

6. In [seo.ts](../src/data/seo.ts), add this entry inside `projectMetadata`. The registry supplies the title and URL, and SEO uses the Game card artwork. The sitemap picks up the new path automatically.

```ts
'signal-drift': {
  description: 'Explore a gameplay prototype about repairing a drifting spacecraft station.',
  imageAlt: 'Signal Drift title over the illuminated station bridge.',
},
```

7. Optionally replace one of the two featured cards in `featuredProjects` in [homeProjects.ts](../src/data/homeProjects.ts) using `id`, `title`, `year`, `category`, an imported `image` and `alt`. Preserve the accepted two-card layout unless you intend to redesign it. A long-form Home preview is separate and requires a full `HomeProject` record.
8. Run strict and release checks. The current [public artifact tests](../tests/public-artifact.release.ts) include fixed release counts or assumptions, so review them and related [route smoke tests](../tests/portfolio.compat.ts) for intentional expansion. Verify the new direct URL and refresh, Game card, adjacent Previous/Next in both directions, image and video interactions, sitemap, title and social card. Check the four desktop widths and a narrow-width spot check. Publish using [the checklist](#j-publishing). Leave shared layout, the Worker, DNS, and workflow untouched for an ordinary project addition.

## E. Galleries and media

[mainGalleryArtwork.ts](../src/data/mainGalleryArtwork.ts) holds Graphic `commercial`, `graphicSide`, `animation` and `webDesign`, and UI/UX `mobileApp` and `gameUI`. Add an import and a record, remove both if unused, or reorder the array. Where a measured gallery supplies `commercialGeometry`, `graphicSideGeometry` or `gameUIGeometry`, its boxes correspond to item order at each measurement width. Update and reverify that geometry with the collection. Inspect the page's actual gallery props before changing a layout.

A [GallerySource](../src/components/gallery/galleryTypes.ts) uses a stable unique `id`, imported `image`, readable `title` and descriptive `alt`. `description` is optional. Use `displayFormat: 'png'` for important sharp UI/alpha when appropriate, and `displayLongEdge` only when a larger display source is justified. Write extension-free titles. The [shared title utility](../src/components/gallery/mediaTitle.ts) normalizes legacy filenames. `Gallery.astro` generates thumbnails and display assets through Astro Image and Sharp. Inspect selected variants in Network and the image at lightbox scale.

### Prepare an image for import

- **PNG** suits interface screenshots, fine line art and exact transparency. Keep a lossless derivative when labels, thin strokes or alpha edges matter.
- **JPEG** suits opaque photos or textured artwork when broad file compatibility matters. Inspect gradients and edges at the intended display size before choosing the quality level.
- **WebP** is a good compact source for opaque artwork and can carry transparency. Use lossless WebP or PNG when lossy output makes UI text harder to read. Compare transparent edges against the site background.

Start from the approved original. Choose dimensions from the largest intended display, including the lightbox and any high-density variants the component actually generates. For example, a 1,200 CSS-pixel image shown at 2? may justify a 2,400-pixel source. Preserve the aspect ratio and avoid upscaling. Crop deliberately only when approved, fix orientation, and remove unnecessary metadata or oversized source pixels before importing. Avoid repeatedly recompressing derivatives. Compare both file size and appearance at thumbnail, desktop and lightbox sizes.

For an opaque screenshot, try this from the repository root after `npm.cmd ci`. Create the input under the ignored library first. The example uses Sharp, which is already installed through the project's Astro image tooling. Standalone tools such as ImageMagick are optional.

```powershell
node -e "const fs=require('node:fs'); const sharp=require('sharp'); sharp('asset-library/signal-drift/bridge-original.png').autoOrient().resize({width:2400,height:2400,fit:'inside',withoutEnlargement:true}).webp({quality:85}).toBuffer().then(bytes=>fs.writeFileSync('asset-library/signal-drift/bridge-review.webp',bytes,{flag:'wx'})).catch(error=>{console.error(error);process.exitCode=1})"
```

Quality 85 is a starting point for this sample. Review the result before copying it to `src/assets/`. For tiny text or alpha-sensitive artwork, make a PNG derivative with `.png()` in place of `.webp({quality:85})` and use a `.png` output path. The exclusive write protects an existing review copy.

Astro Image and Sharp resize imported sources and produce the formats and widths requested by the component. The gallery builds thumbnail and display variants with responsive image metadata. This processing cannot recover lost text detail or choose editorial framing. Files in `public/` are copied as supplied, so prepare those at their delivery dimensions and compression before adding them.

- **Animated artwork.** Supply a still `image` and `animation: { kind: 'mp4', src: '/videos/…' }`, or `kind: 'image'` for animated images. The gallery preserves decorative playback and reduced-motion fallback. Keep the poster representative.
- **Opt-in video in a mixed collection.** Use `playback: { kind: 'youtube', id: '…', start: 48, width: 1920, height: 1080 }` or `playback: { kind: 'mp4', src: '/videos/…', width: 954, height: 422 }` with the clip’s actual dimensions. Start cues are seconds. Preserve existing approved offsets unless changing them intentionally.
- **Project video section.** [ProjectVideos](../src/components/projects/ProjectVideos.astro) wraps [VideoGallery](../src/components/projects/VideoGallery.astro). Supply YouTube IDs and titles and optionally imported poster `image` values. For explicit playback metadata use `VideoGallery` with its `playback` prop on each item. The island starts video after Play, uses native controls, separates selectors from player controls, and handles switching/cleanup and retry or direct viewing. Check actual YouTube embedding and captions where applicable. A public watch link alone does not prove embedding.
- **Local MP4.** Store approved playback files under `public/videos/`. Use H.264 MP4, preserve orientation and aspect ratio, and inspect streams before and after. This example illustrates the FFmpeg conventions for an approved decorative, silent derivative. Keep audio for genuine video when it is part of the content. Never overwrite an original.

```powershell
ffprobe -v error -show_streams -show_format source.mov
ffmpeg -i source.mov -c:v libx264 -crf 20 -pix_fmt yuv420p -an -movflags +faststart preview.mp4
```

Inspect actual quality and size before importing a derivative. Leave the accepted hero encode alone during routine additions. See the [asset manifest](ASSET_MANIFEST.md) for project-specific image choices and media provenance.

Measure release size after asset changes:

```powershell
Get-ChildItem dist -Recurse -File | Measure-Object Length -Sum
```

Release `bc3a686` was about 342 MB locally, within the acceptable band. Use the total size of built `dist/` in decimal MB for the project budget.

| Production artifact size | Review |
| --- | --- |
| Up to 300 MB | Ideal |
| Over 300 MB through 500 MB | Acceptable |
| Over 500 MB through 750 MB | Review required |
| Above 750 MB | Elevated risk. Prepare a specific mitigation plan before publishing |

GitHub Pages has a separate published site limit of **1 GB**. GitHub warns above **50 MiB** per Git file and blocks files above **100 MiB**. Keep original captures, exports, review kits and generated builds outside Git. The Pages bandwidth limit is soft and documented at 100 GB/month. [GitHub file limits](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github) · [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

## F. Design system and fonts

Start with [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) and [tokens.css](../src/styles/tokens.css). Use the existing color, type and spacing tokens before adding overrides. [fonts.css](../src/styles/fonts.css) declares locally hosted Kelly Slab, Mitr and Montserrat. Preserve notices in [public/fonts](../public/fonts). [SiteHeader](../src/components/SiteHeader.astro), [PortfolioFooter](../src/components/PortfolioFooter.astro) and [NavigationScroll](../src/components/NavigationScroll.astro) own shared navigation and scrolling. Keep the skip link, focus indicators, keyboard navigation, scroll restoration, and normal links working. The desktop targets are 1920, 1440, 1280 and 1024 px. Preserve fluid galleries and basic narrow-width safeguards. Validate lightbox focus return, Escape, controls, and reduced-motion behavior when touching shared UI.

The Home heading uses [portfolio-display-kerned.woff2](../src/assets/home/portfolio-display-kerned.woff2), an 840-byte renamed derivative of [Kelly Slab Latin](../public/fonts/kelly-slab-regular-latin.woff2). Family `Portfolio Display` and PostScript `PortfolioDisplay-Regular` avoid the Reserved Font Names. Coverage is `U+0020,U+0049,U+0057,U+0061,U+0067,U+006E`, enough for “Ian Wang.” [HomeHero](../src/components/HomeHero.astro) imports it with `?inline` and declares `criticalTitleFace`. It is a regular face with the original glyphs and retained kerning. The heading synthesizes bold and italic in CSS. About uses full Kelly Slab. Keep the copyright and [SIL OFL](../public/fonts/kellyslab-OFL.txt) with the derivative.

**Regenerate only when the displayed Home name changes:**

1. Save the validated recipe below as `font-kerned.cjs` in a fresh scratch directory. The same recipe was used in the private experiment. The portfolio build reads the checked-in subset directly.
2. In that scratch directory create `fonts/` and `font-tools/`. Install the three exact tools in the scratch `font-tools/` directory with `npm.cmd init -y` followed by `npm.cmd install --save-exact subset-font@2.5.0 fontverter@2.1.0 fonteditor-core@2.6.3`. Do not change the portfolio lockfile. In the copied script replace the literal `'Ian Wang'` in the `subset(original, …)` call with the new text. Its source path is the repository's full Latin font. If the new title requires characters outside that file, locate and verify the appropriate approved source before subsetting.
3. From the repository root run `node <scratch-path>/font-kerned.cjs`, using a quoted real path. The script creates `<scratch-path>/fonts/portfolio-display-kerned.woff2` exclusively. Its procedure subsets to SFNT, preserves copyright and license name records 0, 13 and 14 when available, maps the original `kern` glyph IDs onto retained glyphs, retains applicable pairs, renames family records, fixes SFNT checksums and encodes WOFF2. The validated recipe assumes the original legacy kern format and retained pairs. Stop and adapt the recipe if the source format or retained pairs differ unexpectedly.
4. Inspect the output names, coverage, copyright, kerning, byte size and SHA-256. Copy the reviewed binary into `src/assets/home/portfolio-display-kerned.woff2`. In `HomeHero.astro` update the name and `unicode-range` to the unique codepoints in the new text. Update the expected base64 length in [public-artifact.release.ts](../tests/public-artifact.release.ts), plus any title or metadata assertions that intentionally change. Check the full ordinary Kelly Slab heading against the subset, including at 1440 and 1920 px, then repeat cold and blocked-font checks on Home and the About full-font check. See [the font verification record](MILESTONE_9_2_INLINE_FONT.md).

<details>
<summary>Exact font subset recipe</summary>

```js
﻿const fs=require('node:fs'),path=require('node:path');
const subset=require('./font-tools/node_modules/subset-font');
const convert=require('./font-tools/node_modules/fontverter').convert;
const nameFor={1:'Portfolio Display',2:'Regular',3:'Portfolio Display Regular 1.0',4:'Portfolio Display Regular',6:'PortfolioDisplay-Regular',16:'Portfolio Display',17:'Regular',18:'Portfolio Display Regular',20:'PortfolioDisplay-Regular',21:'Portfolio Display',22:'Regular',25:'PortfolioDisplay'};
function checksum(b){let n=0;for(let i=0;i<b.length;i+=4){let v=0;for(let j=i;j<i+4;j++)v=(v*256)+(b[j]??0);n=(n+v)>>>0;}return n;}
function table(input,name){
 for(let i=0;i<input.readUInt16BE(4);i++){
  const p=12+i*16;if(input.toString('ascii',p,p+4)!==name)continue;
  const start=input.readUInt32BE(p+8);return input.subarray(start,start+input.readUInt32BE(p+12));
 }
 throw Error('Missing '+name);
}
function kerning(oldFont,newFont){
 const {Font}=require('./font-tools/node_modules/fonteditor-core');
 const glyphs=f=>Font.create(f,{type:'ttf',hinting:true}).get().glyf;
 const oldGlyphs=glyphs(oldFont), newGlyphs=glyphs(newFont), indexes=new Map();
 newGlyphs.forEach((g,n)=>{for(const cp of g.unicode||[])indexes.set(oldGlyphs.findIndex(a=>a.unicode?.includes(cp)),n);});
 const kern=table(oldFont,'kern');
 if(kern.readUInt16BE(0)!==0||kern.readUInt16BE(2)!==1||kern.readUInt16BE(8)!==1)throw Error('Unexpected original kern format');
 const pairs=[];
 for(let i=0,n=kern.readUInt16BE(10);i<n;i++){
  const p=18+i*6,left=indexes.get(kern.readUInt16BE(p)),right=indexes.get(kern.readUInt16BE(p+2));
  if(left!==undefined&&right!==undefined)pairs.push([left,right,kern.readInt16BE(p+4)]);
 }
 pairs.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const count=pairs.length, power=2**Math.floor(Math.log2(count));
 const output=Buffer.alloc(18+6*count);
 [0,1,0,14+6*count,1,count,6*power,Math.log2(power),6*(count-power)].forEach((v,i)=>output.writeUInt16BE(v,i*2));
 pairs.forEach(([l,r,v],i)=>{const p=18+6*i;output.writeUInt16BE(l,p);output.writeUInt16BE(r,p+2);output.writeInt16BE(v,p+4);});
 console.log('Retained kerning pairs:',count);
 return output;
}
function rename(source, kern){
 const rows=[];
 const originalCount=source.readUInt16BE(4);
 for(let i=0;i<originalCount;i++){
  const at=12+16*i,tag=source.toString('ascii',at,at+4),off=source.readUInt32BE(at+8),size=source.readUInt32BE(at+12);
  rows.push({tag,data:Buffer.from(source.subarray(off,off+size))});
 }
 rows.push({tag:'kern',data:kern});
 rows.sort((a,b)=>a.tag<b.tag?-1:a.tag>b.tag?1:0);
 const count=rows.length;
 const name=rows.find(r=>r.tag==='name');
 const old=name.data;
 if(old.readUInt16BE(0)!==0)throw Error('Unexpected name table format');
 const records=old.readUInt16BE(2),oldStrings=old.readUInt16BE(4),start=6+records*12;
 let offset=0;
 const directory=Buffer.alloc(start), strings=[];
 old.copy(directory,0,0,start);
 for(let i=0;i<records;i++){
  const p=6+i*12,id=old.readUInt16BE(p+6),platform=old.readUInt16BE(p),n=old.readUInt16BE(p+8),pos=oldStrings+old.readUInt16BE(p+10);
  const text=nameFor[id];
  const string=text?(platform===0||platform===3?Buffer.from(text,'utf16le').swap16():Buffer.from(text,'ascii')):old.subarray(pos,pos+n);
  directory.writeUInt16BE(string.length,p+8);directory.writeUInt16BE(offset,p+10);
  strings.push(string);offset+=string.length;
 }
 directory.writeUInt16BE(start,4);
 name.data=Buffer.concat([directory,...strings]);
 const head=rows.find(r=>r.tag==='head');
 head.data.writeUInt32BE(0,8);
 let cursor=12+count*16;
 const out=Buffer.alloc(cursor+rows.reduce((n,r)=>n+Math.ceil(r.data.length/4)*4,0));
 source.copy(out,0,0,4);
 const n=2**Math.floor(Math.log2(count));
 [count,16*n,Math.log2(n),16*(count-n)].forEach((v,i)=>out.writeUInt16BE(v,4+i*2));
 let headAt;
 rows.forEach(({tag,data},i)=>{
  const p=12+i*16;
  out.write(tag,p,4,'ascii');out.writeUInt32BE(checksum(data),p+4);
  out.writeUInt32BE(cursor,p+8);out.writeUInt32BE(data.length,p+12);
  data.copy(out,cursor);if(tag==='head')headAt=cursor;
  cursor+=Math.ceil(data.length/4)*4;
 });
 out.writeUInt32BE((0xb1b0afba-checksum(out))>>>0,headAt+8);
 return out;
}
(async()=>{
 const original=fs.readFileSync('public/fonts/kelly-slab-regular-latin.woff2');
 const sfnt=await subset(original,'Ian Wang',{targetFormat:'sfnt',preserveNameIds:[0,13,14]});
 const woff2=await convert(rename(sfnt,kerning(await convert(original,'sfnt'),sfnt)),'woff2');
 fs.writeFileSync(path.join(__dirname,'fonts','portfolio-display-kerned.woff2'),woff2,{flag:'wx'});
 console.log({woff2:woff2.length,base64:Buffer.from(woff2).toString('base64').length});
})().catch(e=>{console.error(e);process.exitCode=1;});
```

</details>

## G. SEO and URLs

[seo.ts](../src/data/seo.ts) is the metadata source. `mainMetadata` supplies main-page titles and descriptions; `projectMetadata` is keyed by `ProjectId` and combines with the registry and Game card art. [SeoHead](../src/components/SeoHead.astro) emits canonical, Open Graph, social card and structured metadata. The default social card is [public/images/social/portfolio-preview.jpg](../public/images/social/portfolio-preview.jpg). If replacing it, preserve the declared dimensions or update the source fields and relevant tests. Test accessible image descriptions and absolute canonical URLs.

The canonical origin is `https://www.ianwang.info` in [astro.config.mjs](../astro.config.mjs). [sitemap.xml.ts](../src/pages/sitemap.xml.ts) enumerates `publicMetadata` and [robots.txt.ts](../src/pages/robots.txt.ts) points there. Registration plus a route file is required for a new canonical project. To add another kind of public page, add the page and its typed SEO entry. Keep experimental pages under `src/verification` and inject them through the verification config; `src/pages` is public.

Keep trailing slashes for internal route URLs. For an intentional slug change, update the registry, filename, links, data references, tests and metadata. Add an alias for the old inbound URL using [toy-mania-1.astro](../src/pages/toy-mania-1.astro) or [copy-of-scotty.astro](../src/pages/copy-of-scotty.astro) as a pattern. These emit a canonical tag, immediate HTML refresh and a usable fallback link. Alias paths stay out of `publicMetadata` and the sitemap. Verify both slash forms on the live host. Update links you control only after the new path works.

## H. R2 and the media Worker

The private Standard bucket `portfolio-media` holds `home-hero.mp4`. The separate `portfolio-media-gateway` Worker reaches it through `MEDIA_BUCKET`. Production requests `https://portfolio-media-gateway.ian980728.workers.dev/home-hero.mp4`. The CORS allowlist is `https://www.ianwang.info` and `https://ianw000.github.io`. A localhost media preview can use native non-CORS video playback. JavaScript fetch with an unapproved Origin cannot read it via CORS. CORS is not an authorization barrier against direct requests.

The [Worker](../infrastructure/cloudflare/media-gateway/worker.mjs) validates path and range locally. GET streams one full or single-range read. HEAD uses one metadata request. OPTIONS and rejected requests avoid storage. Never add read retries, a preliminary HEAD before GET, writes, background storage calls or a public bucket URL. The known `VIDEO_SIZE` makes it possible to answer `416` without a lookup. The Home player uses the local poster while loading, falls back after an 8-second startup opportunity or 5 seconds without playback progress while playback is expected, and releases the source for that document. It pauses offscreen and respects reduced motion. There is no automatic Pages MP4 fallback or application-level retry.

The cost model assumes Workers Free at 100,000 requests per UTC day, at most one Class B operation per invocation and at most 32 daily quota slices in a monthly window. This bounds the gateway at 3.2 million Class B operations against 10 million Class B operations included for Standard R2. The published monthly Standard allowances also include 1 million Class A operations and 10 GB-month of storage. The account shares free allowances, and storage, uploads, other callers and changed plans or quotas can alter billing. Budget alerts notify the owner and do not cap R2 spending. Quota exhaustion can make the hero fall back to its poster. Prefer aggregate Metrics and Billing to persistent logging for routine checks. [Gateway billing and recovery runbook](../infrastructure/cloudflare/media-gateway/README.md) · [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) · [R2 pricing](https://developers.cloudflare.com/r2/pricing/)

**Hero replacement is a coordinated production change.** Preserve the old R2 bytes and SHA-256 independently, plus the checked-in [Pages rollback MP4](../public/videos/home-hero.mp4). Review replacement rights, visual quality, aspect ratio, muted loop and size. Then:

1. Record exact size and hash with `(Get-Item path-to-video.mp4).Length` and `Get-FileHash path-to-video.mp4 -Algorithm SHA256`. Verify the codec, dimensions, frame rate and duration via FFprobe.
2. For the current fixed URL, keep the key `home-hero.mp4`. Update `VIDEO_SIZE` in `worker.mjs`, `SIZE` and size-based range inputs and assertions in `worker.test.mjs`, and the runbook's lengths, hash and probe examples. Run `node --test infrastructure/cloudflare/media-gateway/worker.test.mjs`. If the composition changes, review the Home poster and the rollback media separately. A versioned key requires changing the routed object key and the Home `data-source` together.
3. With approval and a rollback window, upload the approved MP4 to the **private** bucket with `Content-Type: video/mp4`. Deploy matching module code on the same Worker and confirm `MEDIA_BUCKET` still points to `portfolio-media`. With the current fixed key and a changed size, the upload and Worker update cannot be atomic. Plan for the poster during the mismatch. Keep Preview URLs and public bucket access disabled.
4. Test HEAD, bounded/open-ended/suffix range responses, invalid range, canonical CORS, two loops and terminal poster fallback. The success response is browser-private with `max-age=3600`. Use a fresh context to verify new bytes and allow up to that lifetime for previously cached representations. The fixed endpoint rejects query strings, so query cache busting is unavailable. For rollback restore the old bytes and matching Worker size/version together. An old Dashboard version alone does not restore R2 data.

**Emergency shutdown.** Disable the gateway's `workers.dev` route and any Preview URLs, remove the binding in the active Worker and confirm the endpoint no longer serves the object. Leave the site and local poster in place. To recover, review usage, restore matching code and object, active binding and approved route, and repeat the bounded probes. The original `portfolio-media-poc` Static Assets Worker is experimental and has no production role. Review it separately before any retirement.

## I. Wix domain and DNS

Wix remains the registrar and authoritative DNS provider. Current authorities are `ns10.wixdns.net` and `ns11.wixdns.net`. The verified setup is:

| Host | Record | Value |
| --- | --- | --- |
| `ianwang.info` | A, four rows | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| `www.ianwang.info` | CNAME | `ianw000.github.io` |
| `_github-pages-challenge-ianw000.ianwang.info` | TXT | Existing GitHub account verification challenge. Retain its exact value privately in the DNS inventory |

The repository's **Settings → Pages** custom domain is `www.ianwang.info`, with **Enforce HTTPS** enabled. GitHub manages certificates and redirects apex and HTTP traffic to canonical HTTPS. Actions deployment requires no repository `CNAME` file. Preserve all unrelated mail, verification and service records. Do not add Pages wildcard DNS or transfer the domain for routine maintenance.

Keep domain registration, DNS and domain auto-renewal. The recorded two-year registration is prepaid through January 22, 2028, with December 23, 2027 shown as the next payment date. The prior two-year charge was CAD 71.14 including HST. Verify the actual renewal date and price in Wix, since future pricing can change. Wix Premium Core auto-renewal is disabled, with the paid term ending April 8, 2027. The live portfolio does not depend on Wix Premium or Wix hosting. Keep the original Wix site and account for rollback. The two separate Free Site links remain intentional.

For an approved DNS rollback, restore the exact pre-cutover A and www CNAME records and TTLs from the private snapshot. The public pre-cutover snapshot in the [migration plan](MILESTONE_9_3_DOMAIN_MIGRATION_PLAN.md) recorded three Wix apex A records and `cdn3.wixdns.net` for www. Use the full private record for restoration. Retain the verification TXT and the Pages binding while caches still point to Pages. Confirm Wix DNS, certificate and redirects before removing a Pages binding with approval. Propagation and certificate issuance take time. [Live DNS verification](MILESTONE_9_3_9_4_VERIFICATION.md) · [GitHub custom domain guidance](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [Wix DNS guidance](https://support.wix.com/en/article/managing-dns-records-in-your-wix-account)

## J. Publishing

1. Review the local diff and status. Confirm paths, copy, rights and intended public media. Run checks from [Local development](#b-local-development).
2. In GitHub Desktop, review every selected path. Exclude originals, tokens, `asset-library/`, `dist/`, `dist-verification/`, traces and test results. Approved production source inputs under `src/assets` or `public` belong in the commit. Include `package-lock.json` if you intentionally updated dependencies.
3. Commit on the intended branch and push the approved changes. If using a feature branch, integrate the reviewed commit into `main` before publication. Preserve history. **Pushing `main` does not deploy.**
4. In GitHub Actions choose **Deploy portfolio to GitHub Pages → Run workflow**, select `main` and dispatch manually. Match the run SHA to the intended commit. Check **build** and **deploy**. CI checks Node/npm, runs `npm ci` and strict checks, builds `dist`, installs Chromium for the release suite, then uploads only the tested `dist`. Wait for the `github-pages` deployment to succeed.
5. Cold-load the canonical site in Chrome or Edge. Check the changed page and a direct refresh, navigation, relevant media, and no new console or failed asset requests. For Home changes check title, poster, two video wraps and reduced motion. For route/SEO changes check aliases, metadata and sitemap. Record the deployed SHA and results.
6. If the release regresses, use GitHub Desktop **History → Revert Changes in Commit** on the responsible commit, review and push the revert to `main`, then manually dispatch again. Verify the known-good experience. For a bad workflow run, inspect logs before rerunning. Avoid force-pushing. Use the DNS rollback only for domain-routing problems.

An internal documentation-only change needs no deployment when production output is unchanged. A later publication uses the selected `main` revision, including any documentation commits already pushed.

## K. Troubleshooting and recovery

| Symptom | First checks and recovery |
| --- | --- |
| Local build fails | Confirm pinned Node/npm and run `npm.cmd ci`. Read the first Astro or TypeScript error. Check import spelling and case. Windows may accept a case mismatch that Ubuntu rejects. Confirm code and lockfile match the intended commit. |
| Asset missing or wrong crop | Check imported `src/assets` path and case, or leading-root `/…` path for a `public` file. Verify actual request URL, file, `srcset` selection and configured object position. Review the image in the lightbox as well as on its card. |
| Direct route fails | Confirm the exact filename in `src/pages`, registry ID, SEO entry and built `dist/<slug>/index.html`. Test a cold direct load instead of relying on a prior navigation. |
| Gallery or video behaves incorrectly | Inspect island hydration after it enters view, console errors, media kind, dimensions, poster, and IDs. For measured layouts confirm item/box order. For YouTube verify live embedding rather than relying solely on an iframe fixture. |
| Hero shows only poster | Check reduced motion, viewport visibility, autoplay and whether the canonical R2 request returned 206 or a media error. Check Worker and R2 metrics, active binding and object size. Same-document Home navigation does not retry a terminal failure. A fresh reload can make a new attempt. |
| Home title changes shape | Decode the built inline face and check its internal name, coverage, kerning and CSS. Test with full Kelly Slab blocked on Home. On About check the normal local font request. |
| Actions failed | Inspect the first failed step and run SHA. Validate on the pinned runtime with the release build and release tests. Ensure the workflow selected `main` and uploaded `dist` only. A failed build does not publish. |
| DNS or HTTPS fails | Compare Wix authoritative answers and public resolvers against the verified A and CNAME. Check conflict, TTL, custom-domain binding and certificates for both names. Use the [domain plan](MILESTONE_9_3_DOMAIN_MIGRATION_PLAN.md), not an unrelated hosting change. |
| Unexpected stash or private files | Start with `git status --short`, `git stash list`, `git diff --cached --name-only` and `git check-ignore -v -- <path>`. Inspect the stash and verified backup before Restore or Discard. Preserve existing private files. Avoid `git clean`, hard reset and blanket stash operations. An ignore rule does not untrack a committed file. Stop if secrets or private media were committed or pushed and recover deliberately. |

The historical stash was discarded only after [verified backup and recovery](MILESTONE_9_2_VERIFICATION.md). The independent byte-exact archive, extraction, manifests and physical library copy remain in the owner's private backup. Keep them outside version control. Use the [integrated release report](MILESTONE_9_2_INTEGRATED_RELEASE.md) for the previous deployment rollback reference and the [current live record](MILESTONE_9_3_9_4_VERIFICATION.md) for the accepted production baseline.

### Private backup index

Keep a private backup index in an owner-controlled location such as `asset-library/backup-index.md`, which is covered by the repository's `/asset-library/` ignore rule. Keep a copy of the index with the independent backups so it is usable after loss of the working copy. Confirm the rule with `git check-ignore -v -- asset-library/backup-index.md`. Record the actual locations only in the private index.

| Item | What to record privately |
| --- | --- |
| Original asset backups | Storage location, snapshot date, and manifest or inventory reference |
| Pre-cutover DNS export | Export location and date, including original record values and TTLs |
| Stash recovery archive and manifests | Archive, verified extraction and manifest locations, with verification date and archive SHA-256 |
| Original R2 hero video | Backup location, object key, exact byte size, and SHA-256 of the original bytes |

Add the last integrity-check date and the relevant recovery section for each entry. Keep credentials and payment details out of the index. Keep real backup paths, DNS exports, and manifests out of public docs and commits.

## L. AI-assisted maintenance

Have Codex read [AGENTS.md](../AGENTS.md), [project status](PROJECT_STATUS.md), and the affected code before proposing edits. Provide approved copy, assets and paths. Ask for scoped checks and actual results. Review screenshots and behavior yourself. Keep deployment, DNS edits, Worker changes, staging, commits and pushes owner-operated unless separately authorized. Ask the agent to stop at design ambiguity or a destructive recovery step. Reuse past regression findings when unrelated systems are unchanged.

> Add the approved Signal Drift project from the supplied copy and private media. First inspect AGENTS.md, project status and an existing project page, then propose the exact files and asset derivatives for approval. After approval, update the project page, registry, Game card and SEO using existing components. Preserve other routes and interactions. Verify the new direct route, card, Previous/Next, gallery, media and sitemap with focused checks. Report real results and ask for local acceptance. Do not stage, commit, push, deploy or change hosting settings.

## M. Periodic maintenance and limitations

### Recommended schedule

These intervals are reminders for the owner. Follow the actual service deadlines, and check affected items after any material change.

| When | Owner check |
| --- | --- |
| Monthly | Review Cloudflare Worker requests and errors, R2 usage and billing, and whether the budget alert is active. Review current allowances if pricing or usage changes. |
| Quarterly | Review content, résumé sharing and external destinations. Spot-check project embeds and captions, canonical TLS, and both legacy aliases. The owner handles any LinkedIn backlink update. |
| Every six months and before risky changes | Review security and dependency advisories. Keep upgrades focused and verify the build and relevant browsers. Verify backup manifests and hashes and test extraction to a scratch directory. |
| After April 8, 2027 | Reopen MetaMental and CairDrop after the recorded Wix Premium Core expiry and check both showcase links still work. Preserve the original Wix site for rollback. |
| Before the recorded December 23, 2027 payment date | Verify the renewal notice, payment method, and domain auto-renewal in Wix. The recorded registration is prepaid through January 22, 2028. Refer to [Section I](#i-wix-domain-and-dns) for the distinction between domain and Premium renewal. |

Retain rollback media and experimental infrastructure until the owner confirms recoverability and decides what can be retired.

- **Known scope.** Chrome and Edge are full-functionality targets, Firefox and Brave core targets, macOS Safari best effort. Safari previously showed degraded hero and Video Gallery behavior. Dedicated mobile and native iOS verification are deferred. Accepted accessibility limitations include continuous-motion pause controls, caption and audio-description gaps, local media alternatives and PDF accessibility. See [Milestone 8.4](MILESTONE_8_4_VERIFICATION.md). Experimental Worker cleanup remains optional future work.
