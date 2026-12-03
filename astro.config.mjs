import react from '@astrojs/react';
import { defineConfig } from 'astro/config';

const verificationRoutes = [
  ['/foundation-check/', 'foundation-check.astro'],
  ['/foundation-state-check/', 'foundation-state-check.astro'],
  ['/gallery-check/', 'gallery-check.astro'],
  ['/gallery-check/synthetic/', 'gallery-check/synthetic.astro'],
  ['/gallery-check/media/', 'gallery-check/media.astro'],
  ['/gallery-check/project-video/', 'gallery-check/project-video.astro'],
  ['/gallery-check/[sample].svg', 'gallery-check/[sample].svg.ts'],
];

export function portfolioConfig(verification = false) {
  return defineConfig({
    site: 'https://www.ianwang.info',
    output: 'static',
    outDir: verification ? './dist-verification' : './dist',
    build: { format: 'directory' },
    integrations: [react(), {
      name: 'portfolio-verification',
      hooks: {
        'astro:config:setup': ({ command, injectRoute }) => {
          if (verification || command === 'dev') {
            for (const [pattern, file] of verificationRoutes) {
              injectRoute({ pattern, entrypoint: new URL(`./src/verification/${file}`, import.meta.url), prerender: true });
            }
          }
        },
      },
    }],
  });
}

export default portfolioConfig();
