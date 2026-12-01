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
