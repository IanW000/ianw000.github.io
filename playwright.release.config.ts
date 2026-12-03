import { defineConfig } from '@playwright/test';

const port = 4325;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.release.ts',
  use: { baseURL, javaScriptEnabled: false },
  webServer: {
    command: `node ./node_modules/astro/bin/astro.mjs preview --ignore-lock --host 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: false,
  },
});
