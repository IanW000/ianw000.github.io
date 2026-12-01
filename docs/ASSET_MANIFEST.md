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
