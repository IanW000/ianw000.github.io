import react from '@astrojs/react';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ianw000.github.io',
  output: 'static',
  build: { format: 'directory' },
  integrations: [react()],
});
