# Asset manifest

## Inventory status

Asset names, dimensions, sizes, and counts are pending. The owner has access to original assets locally or through Wix Media Manager. Candidate inventory groups include logo, resume PDF, three font families and licenses, original hero MP4 and poster, project thumbnails, approved gallery and lightbox artwork, diagrams, and existing YouTube IDs. For each asset, track stable ID, source, rights and approval, page usages, metadata, dimensions or duration, format, derivatives, and byte sizes.

## Processing and publication

Keep raw source files such as PSD, Illustrator files, raw recordings, uncompressed assets, duplicates, and confidential commercial files outside public Git. Publish approved, website-ready derivatives only. Review references for rights, privacy, and repository size. Git history retains previously committed blobs.

Use Astro Image and Sharp for responsive outputs, thumbnails, quality lightbox versions, and dimension extraction where practical. Plan duplicate detection, stable names, automated manifests, and output-size reporting. Avoid upscaling and tune formats and compression per asset, especially artwork with small text. Use WebP where appropriate and retain PNG, JPEG, SVG, or other formats where useful. Use FFmpeg for the original hero video and provide an approved poster. Serve the approved PDF at a stable URL. Keep gameplay on YouTube with deferred loading considered, correct aspect ratio, and autoplay off by default.

Measure the generated deployment directory independently of Git and source size. Provisional budgets are below 300 MB preferred, 300–500 MB acceptable, above 500 MB optimization warning, above 750 MB mandatory asset review, and at or above 1 GB block deployment. Consider external object storage only if measured need warrants review.
