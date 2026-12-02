# Asset manifest

## Inventory status

Original asset names, dimensions, sizes, and counts are pending. The owner has access to original assets locally or through Wix Media Manager. Candidate inventory groups include logo, resume PDF, three font families and licenses, original hero MP4 and poster, project thumbnails, approved gallery and lightbox artwork, diagrams, and existing YouTube IDs. For each asset, track stable ID, source, rights and approval, page usages, metadata, dimensions or duration, format, derivatives, and byte sizes.

## Milestone 2 assets

### Approved asset layout

- `asset-library/images/` is the private destination for the original tree with paths and bytes preserved. `asset-library/asset-inventory.csv` uses paths relative to that `images/` directory. Neither the library nor its inventory belongs in Git or the build. Keep a separate backup and verify it before relocation. A fresh checkout cannot search the library until it has been restored locally.
- Import approved production image inputs into `src/assets/` for Astro processing. Use `public/` for approved stable URLs and files requiring byte-identical delivery. Generate derivatives into ignored build output. Production builds must use only checked-in production inputs.
- The approved original logo is `Personal Logo Twitter.png`, 338 × 338 PNG, 5,682 bytes, SHA-256 `20a98367add1f031a5ee8bc06e83694dbe48b6f68d311f7367195a5d228174b7`. Its approved production destination is `public/images/branding/personal-logo.png`. Preserve the black background and gold artwork and use the original bytes.

The owner confirmed an independent backup outside the repository. Verification before and after relocation matched all 179 paths and SHA-256 hashes and 670,927,574 source bytes. The separate 32,603-byte inventory is a byte-identical copy and is ignored alongside the originals. The approved permanent logo is installed and byte-identical to the original. The default deployment output is 486,718 bytes across 17 files, with the logo as its only match to the private inventory. A source snapshot built successfully with no private library present.

### Self-hosted fonts

The [official Google Fonts CSS API](https://fonts.googleapis.com/css2?family=Kelly+Slab&family=Mitr&family=Montserrat:ital,wght@0,400..700;1,700&display=swap) identifies families, variants, subset coverage and WOFF2 sources. Each font is distributed under SIL Open Font License 1.1, which permits redistribution and embedding under its terms. Full licenses and copyright notices are retained in `public/fonts/`.

| Face | Google distribution | Latin / Latin Extended bytes | License source revision |
|---|---|---:|---|
| Kelly Slab regular | [Latin](https://fonts.gstatic.com/s/kellyslab/v18/-W_7XJX0Rz3cxUnJC5t6fkQLfg.woff2), [extended](https://fonts.gstatic.com/s/kellyslab/v18/-W_7XJX0Rz3cxUnJC5t6fkoLfq0k.woff2) | 15,804 / 14,068 | [Denis Masharov, 2011](https://github.com/google/fonts/blob/3b3849b44a947a1e30359f254abd983e3cdc6a10/ofl/kellyslab/OFL.txt) |
| Mitr regular | [Latin](https://fonts.gstatic.com/s/mitr/v13/pxiLypw5ucZF-Tw4MQ.woff2), [extended](https://fonts.gstatic.com/s/mitr/v13/pxiLypw5ucZF-TI4Maj_.woff2) | 22,548 / 20,844 | [Mitr Project Authors, 2015](https://github.com/google/fonts/blob/d7917348e4e7f795d9fd9ed6ce91a6d9a1645a7c/ofl/mitr/OFL.txt) |
| Montserrat variable normal 400–700 | [Latin](https://fonts.gstatic.com/s/montserrat/v31/JTUSjIg1_i6t8kCHKm459Wlhyw.woff2), [extended](https://fonts.gstatic.com/s/montserrat/v31/JTUSjIg1_i6t8kCHKm459Wdhyzbi.woff2) | 37,956 / 70,688 | [Montserrat.Git Project Authors, 2024](https://github.com/google/fonts/blob/26975696d3c3e450ebae6be2da3f2b86ad65500e/ofl/montserrat/OFL.txt) |
| Montserrat bold italic 700 | [Latin](https://fonts.gstatic.com/s/montserrat/v31/JTUFjIg1_i6t8kCHKm459Wx7xQYXK0vOoz6jq0N6WXh0pg.woff2), [extended](https://fonts.gstatic.com/s/montserrat/v31/JTUFjIg1_i6t8kCHKm459Wx7xQYXK0vOoz6jq0N6WXZ0poK5.woff2) | 19,560 / 34,980 | Same Montserrat notice |

Latin and Latin Extended cover English, French accents, representative extended Latin characters and the measured Latin specimens. The observed Chinese and Japanese About greeting requires system CJK fallback. Check language-specific rendering when reconstructing About.

The browser observed a 79 × 79 square logo derivative served as AVIF from a Wix URL with a JPG source name. Request the approved original from the owner. FontFace records confirmed Mitr regular, Kelly Slab regular, and Montserrat regular, bold and bold italic loaded in the audit. Before integration, verify the source and redistribution notices for the approved WOFF2 files. The Home display title's italic and bold treatment needs a rendering comparison. No separate desktop navigation rule graphics were identified. See the [visual audit](VISUAL_AUDIT.md).

## Processing and publication

Keep raw source files such as PSD, Illustrator files, raw recordings, uncompressed assets, duplicates, and confidential commercial files outside public Git. Publish approved, website-ready derivatives only. Review references for rights, privacy, and repository size. Git history retains previously committed blobs.

Use Astro Image and Sharp for responsive outputs, thumbnails, quality lightbox versions, and dimension extraction where practical. Plan duplicate detection, stable names, automated manifests, and output-size reporting. Avoid upscaling and tune formats and compression per asset, especially artwork with small text. Use WebP where appropriate and retain PNG, JPEG, SVG, or other formats where useful. Use FFmpeg for the original hero video and provide an approved poster. Serve the approved PDF at a stable URL. Keep gameplay on YouTube with deferred loading considered, correct aspect ratio, and autoplay off by default.

Optimize selected publication inputs while preserving originals permanently. Check UI details, type, transparency and sharp edges at the display and lightbox sizes. Generate only useful variants and preserve meaningful animation. Use the private inventory and Wix observations to match assets, and escalate ambiguous matches and publication rights to the owner.

Measure the generated deployment directory independently of Git and source size. Provisional budgets are below 300 MB preferred, 300–500 MB acceptable, above 500 MB optimization warning, above 750 MB mandatory asset review, and at or above 1 GB block deployment. Consider external object storage only if measured need warrants review.
## Milestone 3 approved gallery artwork

The owner approved optimized publication derivatives for these ten images. Inputs under `src/assets/gallery-check/` are resized lossless WebP, with one input reused wherever the image appears. Sharp matched each original SHA-256 against the private inventory before deriving the input. Originals remain in the private library. The titles use source labels or names visible in the artwork. No artwork descriptions were added. The synthetic fixture supplies the test-only description.

Astro emits two WebP thumbnails at quality 80 and a display image at a 2048px long-edge target, capped at source dimensions. Display WebP uses quality 90. PNG retains text and sharp edges for Cairdrop, the Customer and Deliverer wireframe, the dense EasyLife overview and the DreadArmilla loading screen. The EasyLife original is 1908px wide and is kept at its full pixel dimensions. The pepper retains its alpha channel. The lossless intermediate avoids a second lossy encoding pass on newly processed inputs. The two JPEG sources decode to larger lossless inputs, a source-tree size trade-off for reproducible encoding.

| Input name | Source filename | Original pixels, format, bytes | Input pixels, bytes (WebP) | Generated pixels, format, bytes (two thumbnails, then display) |
| --- | --- | --- | --- | --- |
| gradient-mesh-pepper.webp | AI-Gradient Mesh-Pepper.png | 2094 × 2791 png 1150388 | 1537 × 2048 481884 | 480 × 640 webp 15250<br>960 × 1279 webp 39064<br>1537 × 2048 webp 95586 |
| caridrop.webp | Caridrop.png | 2818 × 1246 png 1149180 | 2048 × 906 440680 | 480 × 212 webp 8410<br>960 × 425 webp 19024<br>2048 × 906 png 755730 |
| railway-photograph.webp | photographing3.jpg | 795 × 1200 jpeg 364232 | 795 × 1200 1149924 | 480 × 725 webp 74048<br>795 × 1200 webp 190176<br>795 × 1200 webp 287096 |
| procedural-modern-art.webp | procedural_modern_art_04.jpg | 2048 × 2048 jpeg 282909 | 2048 × 2048 629506 | 480 × 480 webp 9214<br>960 × 960 webp 18008<br>2048 × 2048 webp 88220 |
| traffic-jam.webp | traffic jam screenshot.png | 1732 × 842 png 1451702 | 1732 × 842 708568 | 480 × 233 webp 18824<br>960 × 467 webp 49280<br>1732 × 842 webp 200576 |
| mobile-app-wireframe.webp | Mobile App Wireframe.png | 1954 × 1068 png 244517 | 1954 × 1068 119178 | 480 × 262 webp 7142<br>960 × 525 webp 16074<br>1954 × 1068 png 247223 |
| mobile-app-mockup.webp | Mobile App Wireframe3.png | 5472 × 3648 png 18928684 | 2048 × 1365 2038048 | 480 × 320 webp 9046<br>960 × 640 webp 21808<br>2048 × 1365 webp 133352 |
| ui-wireframe-overview.webp | page1image66438576.png | 1908 × 1040 png 844348 | 1908 × 1040 548168 | 480 × 262 webp 21896<br>960 × 523 webp 60672<br>1908 × 1040 png 868991 |
| dreadarmilla-level-2.webp | DreadArmilla Level2.png | 1418 × 796 png 2211344 | 1418 × 796 1440186 | 480 × 269 webp 26488<br>960 × 539 webp 82076<br>1418 × 796 webp 302178 |
| dreadarmilla-loading.webp | DreadArmilla Screenshot10 Loading Page.png | 2880 × 1800 png 129070 | 2048 × 1280 8836 | 480 × 300 webp 1528<br>960 × 600 webp 2998<br>2048 × 1280 png 24138 |

Totals for the ten selected files are 26,756,374 original bytes, 7,564,978 approved build-input bytes, and 3,694,116 generated asset bytes across 30 files. The combined collection shares the same asset URLs as the standalone collections.

## Milestone 4.1 Home publication review

The local-only Asset Preparation and Publication Approval Report and ordered contact sheet are under the ignored `asset-library/home-asset-review/` directory. The report identifies the exact Wix sources, private candidates, known response and source metadata, proposed website inputs, and publication approval status. Home artwork approvals are separate from the ten approved Milestone 3 samples. The previously approved shared logo and fonts are available for reuse. The owner subsequently approved all proposed Home sources and their listed usage.

## Milestone 4 Home production inputs

The owner accepted Milestone 4.1, approved the 29 listed assets for public GitHub and website use, confirmed the relevant rights, and authorized Gate B. Approval explicitly includes the unchanged Wix résumé PDF, Creative Resume 2018 artwork, the exact Neon Break export, and DMSA Workshop.png. The local source and rights review remains in the ignored asset review package. The production input inventory follows.

| ID | Home use | Selected source | Production input | Input dimensions and bytes |
| --- | --- | --- | --- | --- |
| H01 | Hero background playback | [Wix export](https://video.wixstatic.com/video/83ccef_324671a7340a4acf8934a1b1cd24ba26/1080p/mp4/file.mp4) | `public/videos/home-hero.mp4` | 1920 × 1080, 60 fps, 28.533 s · 21,614,261 B |
| H02 | Hero poster frame | [Wix export](https://static.wixstatic.com/media/83ccef_324671a7340a4acf8934a1b1cd24ba26f000.jpg) | `src/assets/home/hero-poster.jpg` | 1920 × 1080 · 492,017 B |
| H03 | Hero lower transition artwork | [Wix export](https://static.wixstatic.com/media/c837a6_6a4404bdeeac41c2bf76d3925efd9fb8~mv2.png) | `src/assets/home/hero-transition.png` | 1920 × 1080 · 17,796 B |
| H04 | RESUME button · Ian Wang Resume.pdf | [Wix export](https://www.ianwang.info/_files/ugd/83ccef_2a1d477011b4405490bb75f1e85341a7.pdf) | `public/resume.pdf` | PDF · 136,867 B |
| F01 | DreadArmilla featured thumbnail — TEST300.jpg | `TEST300.jpg` | `src/assets/home/dreadarmilla-feature.webp` | 920 × 518 · 384,480 B |
| F02 | Tigercat Simulator featured thumbnail — Tigercat Simulator2.jpg | [Wix export](https://static.wixstatic.com/media/83ccef_9f99030985214d2b8e883678e7c4c195~mv2.jpg) | `src/assets/home/tigercat-feature.jpg` | 1280 × 720 · 300,166 B |
| P01 | Neon Flash preview | [Wix export](https://static.wixstatic.com/media/83ccef_3f66a12b3c524fb3926abb4d2be5e813~mv2.jpg) | `src/assets/home/neon-flash-preview.jpg` | 1538 × 922 · 331,568 B |
| P02 | Traffic Jam preview | `Loading2.jpg` | `src/assets/home/traffic-jam-preview.webp` | 2304 × 1262 · 365,344 B |
| P03 | Neon Break preview | [Wix export](https://static.wixstatic.com/media/83ccef_95da9f49da01417380722cf809eaa101~mv2.jpg) | `src/assets/home/neon-break-preview.jpg` | 2051 × 1154 · 538,584 B |
| P04 | Dummy Insomnia preview | `Dummy Insomnia Screenshot2 Opening.jpg` | `src/assets/home/dummy-insomnia-preview.webp` | 2304 × 1296 · 1,202,652 B |
| G01 | DMSA Design Campaign Poster1.png | `DMSA Design Campaign Poster1.png` | `src/assets/home/dmsa-design-campaign.webp` | 1923 × 2560 · 1,123,740 B |
| G02 | Projjam 2021.png | `Projjam 2021.png` | `src/assets/home/projjam-2021.webp` | 1587 × 2245 · 304,444 B |
| G03 | DMSA Game Night Event Poster2.png | `DMSA Game Night Event Poster2.png` | `src/assets/home/dmsa-game-night-2.webp` | 1977 × 2560 · 2,064,536 B |
| G04 | DMSA Workshop.png | [Wix export](https://static.wixstatic.com/media/83ccef_1173c654ec7948479122c65719241e88~mv2.png) | `src/assets/home/dmsa-workshop.webp` | 1728 × 2304 · 127,516 B |
| G05 | DMSA Game Night Event Poster1.png | `DMSA Game Night Event Poster1.png` | `src/assets/home/dmsa-game-night-1.webp` | 600 × 900 · 476,456 B |
| G06 | DMSA Workshop Poster.jpg | `DMSA Workshop Poster.jpg` | `src/assets/home/dmsa-workshop-poster.webp` | 2266 × 2560 · 1,414,696 B |
| G07 | Commercial Poster6.png | `Commercial Poster6.png` | `src/assets/home/commercial-poster-6.webp` | 1138 × 2560 · 485,422 B |
| G08 | Commercial Poster2.png | `Commercial Poster2.png` | `src/assets/home/commercial-poster-2.webp` | 1080 × 1440 · 1,509,686 B |
| G09 | Commercial Poster1.png | `Commercial Poster1.png` | `src/assets/home/commercial-poster-1.webp` | 1080 × 1440 · 584,190 B |
| G10 | Creative Resume 2018.png | `Creative Resume 2018.png` | `src/assets/home/creative-resume-2018.webp` | 1801 × 2560 · 2,377,020 B |
| G11 | DMSA Logo 2021.png | `DMSA Logo.png` | `src/assets/home/dmsa-logo-2021.webp` | 2560 × 1238 · 172,534 B |
| G12 | Business Brand Brochure2.png | `Business Brand Brochure2.png` | `src/assets/home/business-brand-brochure-2.webp` | 2400 × 1400 · 2,079,406 B |
| G13 | Business Brand Brochure3.png | `Business Brand Brochure3.png` | `src/assets/home/business-brand-brochure-3.webp` | 2400 × 1800 · 4,622,920 B |
| G14 | Business Brand Brochure1.png | `Business Brand Brochure1.png` | `src/assets/home/business-brand-brochure-1.webp` | 2400 × 1400 · 2,692,136 B |
| G15 | Business Brochure1.png | `Business Brochure1.png` | `src/assets/home/business-brochure-1.webp` | 2560 × 1138 · 1,239,104 B |
| S01 | LinkedIn footer icon | [Wix export](https://static.wixstatic.com/media/48a2a42b19814efaa824450f23e8a253.png) | `public/images/social/linkedin.png` | 200 × 200 · 2,018 B |
| S02 | GitHub footer icon | [Wix export](https://static.wixstatic.com/media/83ccef_7b3a7293383b478a916cb0d0b35ac0d4~mv2.png) · exact byte match to local white github_1.png | `public/images/social/github.png` | 87 × 87 · 1,648 B |
| S03 | itch.io footer icon | [Wix export](https://static.wixstatic.com/media/83ccef_841dcecdfd8b4e4283a29e5a1c78cf40~mv2.png) | `public/images/social/itch-io.png` | 73 × 65 · 2,244 B |
| S04 | YouTube footer icon | [Wix export](https://static.wixstatic.com/media/a1b09fe8b7f04378a9fe076748ad4a6a.png) | `public/images/social/youtube.png` | 200 × 200 · 2,977 B |

The video uses a stream-copy fast-start remux of the video-only 1920 × 1080, 60 fps H.264 source. The tested CRF 19 re-encode was 26,096,824 B (20.7% larger than the remux) and scored 0.991051 SSIM against the source across 1,712 frames. The retained remux preserves the original frames. The 136,867 B résumé matches the approved Wix PDF byte-for-byte. The four small social PNGs preserve their original alpha and artwork.

Sharp produced a 920px lossless DreadArmilla input and lossless gallery inputs capped at a 2560px long edge. The Traffic Jam and Dummy Insomnia private composition matches were cropped to the Wix source proportions. The hero poster and Wix project exports feed responsive Astro WebP generation. The transition is an independent alpha layer. Home gallery thumbnails use 480px, 960px and 1440px candidates capped to source width. Lightbox display images are requested on activation and retain PNG for artwork with dense typography, sharp edges or alpha. The original Wix-shaped crop is applied only to thumbnails where the Home composition requires it.

The retained hero remux and original Wix playback export have identical SHA-256 hashes for their H.264 video packet stream.

## Milestone 5 publication scope

The owner explicitly approved all 70 previously held asset records and the audited public Contact email and telephone. All 70 are integrated. The Git-ignored `asset-library/milestone-5-review/integration-evidence.json` records the chosen Wix or private source, derivative and processing result by ID. Exact downloads and encoding samples stay in ignored staging. Game uses the exact distinct Neon Flash, Neon Break and Dummy Insomnia Wix listing exports. Mad Minutes uses the verified private image. About uses the exact higher-resolution brand asset and approved Contact graphics. Shared artwork is reused where appropriate.

The five local videos use fast-start MP4 remuxes. SHA-256 stream hashes matched for video and any audio tracks. Fourteen-second CRF 18 comparison samples were larger by 28% for EasyLife and 27% for Best Taste, with SSIM 0.995335 and 0.996946 respectively. Retaining the original compressed streams preserves detail and audio without a generation loss. The five YouTube entries use their original IDs and the 48-second Maxverse cue. All video media is gated on explicit Play.

The owner separately cleared four additional Graphic Side Projects photographs discovered during final comparison. No matching private originals were verified. The exact Wix JPEGs are stored in ignored staging. Lossless WebP build inputs in `src/assets/milestone-5/` preserve the source dimensions and feed the existing responsive thumbnail and on-demand display pipeline. The source hashes and four-width boxes are recorded in the ignored `asset-library/milestone-5-review/additional-photographs-integration.json` ledger.

| ID | Title and source | Source dimensions | Source bytes | Build input |
| --- | --- | --- | --- | --- |
| GR-S-28 | [line1 after effect.jpg](https://static.wixstatic.com/media/83ccef_f3a3f30e19b44600b8ea82c721d108d4~mv2.jpg) | 1200 × 800 | 744,039 | `gr-s-28.webp` |
| GR-S-29 | [color2.jpg](https://static.wixstatic.com/media/83ccef_396a750778f74d55a816b4b6ab114c71~mv2.jpg) | 800 × 1200 | 346,348 | `gr-s-29.webp` |
| GR-S-30 | [IMGP4073.JPG](https://static.wixstatic.com/media/83ccef_181264fc56a446b8a86f1675eb6340bf~mv2.jpg) | 1200 × 795 | 575,906 | `gr-s-30.webp` |
| GR-S-31 | [IMGP4233.JPG](https://static.wixstatic.com/media/83ccef_4f2b92c0ba52468b98a70df36b14877e~mv2.jpg) | 1200 × 795 | 227,723 | `gr-s-31.webp` |

### About Contact font

The focused Wix inspection identified TypeTogether Bree Thin Oblique through the `bree-w01-thin-oblique` and `bree-w05-thin-oblique` aliases. The owner approved Arial Italic as the final Contact typeface. The site uses the system font and Bree acquisition is closed.

### Home Tigercat thumbnail framing

F02 remains the exact approved 1280 × 720 Wix JPEG. The archived Wix transform cropped x=18, y=0, width=1119 and height=720. Home now uses a capped left crop and a 390 × 219 desktop WebP candidate for the whole image under cover. The browser clips it into the existing tile. The Game listing continues to use its existing derivative and framing.

### Milestone 6.3 Scotty screenshot inputs

The owner authorized these audited placements during Milestone 6.2. The exact Wix exports were acquired into ignored staging because no matching private originals were verified. The tracked WebP inputs are lossless and pixel-identical to the decoded PNGs. Astro generates existing responsive and on-demand display derivatives without increasing the source dimensions.

| ID | Audited source | Dimensions | PNG bytes | Tracked WebP bytes |
| --- | --- | --- | ---: | ---: |
| P03-image-01 | [obstacle_course.png](https://static.wixstatic.com/media/83ccef_d11aaafd98da4a76a67ea50e09c8c0c2~mv2.png) | 728 × 568 | 952,656 | 494,368 |
| P03-image-02 | [Dungeon_exit.png](https://static.wixstatic.com/media/83ccef_2d25f0c37ad94cdc8bd0f915bcc17c24~mv2.png) | 962 × 575 | 714,135 | 297,566 |
| P03-image-03 | [pool_area.png](https://static.wixstatic.com/media/83ccef_00a11f9444b44f8fa682d4fb284e7dca~mv2.png) | 909 × 567 | 999,924 | 493,948 |

The integration ledger is in the ignored `asset-library/milestone-6-review/scotty-integration.json`.

### Milestone 6.4 side-project placements

The Milestone 6.2 publication clearance covers the following audited
placements and exact sources. The local `side-integration.json` ledger in
the ignored Milestone 6 review directory records all source URLs, hashes,
dimensions, sizes, private matches and production targets. The production
data modules keep the asset IDs in gallery order.

| Project | Screenshot and animation placements | Video posters | YouTube IDs |
| --- | --- | --- | --- |
| DreadArmilla | P05-animation-01–03, P05-image-01–10 | P05-video-poster-01–02 | rk_W1LkyN-Y, Ox38NjEjYQs |
| Neon Break | P06-animation-01–03, P06-image-01–07 | — | aTfgXNHmhX8 |
| Dummy Insomnia | P07-animation-01–02, P07-image-01–05 | — | Q2oCWBzJa80 |
| Toy Mania | P08-animation-01–03, P08-image-01–02 | — | rDxqJJxJcxc |
| Traffic Jam | P09-image-01–07 | P09-video-poster-01–02 | qYtz482rUQ4, dRedzKVfGTg |
| Yell Out For Survival | P10-image-01–07 | — | fqcF2I2a-cc |

All 53 local placements are resolved. Forty-four source exports match their
private original byte-for-byte. Nine existing production inputs were reused
after decoded-pixel comparison, including eight from the UI/UX collections and
one from the Gallery verification assets. The remaining tracked static inputs
are lossless WebP, with responsive thumbnails and on-demand display
derivatives generated by Astro. Eleven opaque GIFs were converted to muted
CRF 16 H.264 loops with static posters. Frame counts and playback durations
match the original GIFs. Paired game-video posters are kept out of screenshot
collections. Standalone gameplay uses poster-less responsive stages.
