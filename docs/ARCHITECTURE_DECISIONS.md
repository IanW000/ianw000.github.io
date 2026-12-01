# Architecture decisions

| Decision | Status and trade-off |
|---|---|
| Static Astro and file-based routes | Owner approved. Produces independent HTML documents for direct public URLs with no production server. The SPA alternative would require fallback routing and more client JavaScript. |
| React and strict TypeScript with native CSS | Owner approved. Astro handles ordinary content. Use hydration where interactive state benefits. Strict typing helps verify metadata and component contracts. Native CSS offers visual control while requiring deliberate token and responsive conventions. |
| In-place manual setup | Owner approved. Keeps existing Git history, remote, README description, and ignore rules. The small foundation has no template assets or production content. |
| Runtime baseline | Owner approved a machine-readable baseline and unchanged system Node. Pin the locally validated patch in .node-version and document npm. Future CI can consume this file through setup-node. |
| Root base and directory-format HTML | Foundation choice within the approved plan. Both expected origins serve at root. Directory indexes offer normal multipage links, with slash normalization to verify on Pages. |
| Composable project modules | Owner approved. Reuse common fields and sections while retaining individually designed pages. |
| Gallery libraries | React Photo Album and Yet Another React Lightbox are provisional. Evaluate justified reflow, dimensions, custom desktop layout, keyboard, focus, touch, and bundle cost. Compare a custom React lightbox if customization fails the requirements. |
| Media and hosting | Approved direction. Use Astro and Sharp for suitable build-processed images, direct public assets for stable URLs, FFmpeg for the hero, and YouTube for gameplay. GitHub Actions artifact deployment is planned for the separately authorized publishing milestone. |
| Foundation proof | Owner approved static React and hydrated counter verification. The counter and technical route are temporary and should be removed or replaced during reconstruction. |
