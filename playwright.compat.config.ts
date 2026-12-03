import { defineConfig, devices } from '@playwright/test';
import baseline from './playwright.config';

const coverage = [
  // Route smoke tests and native navigation.
  'browser compatibility', 'Home and Game project links', 'static Other alias',
  'Game project cards', 'gallery landmarks are distinct', 'video selectors expose',
  'About project-based experience text', 'skip link reveals',
  'native anchors retain Home and Contact', 'portfolio section and footer spacing at 1440px',
  // Home and Contact motion.
  'hero plays and survives', 'autoplay rejection', 'reduced motion requests no hero',
  'Contact animates once.*(?:390|1440)px', 'cross-page Contact starts',
  'scroll input interrupts Contact', 'reduced motion and direct Contact', 'Contact keeps the natural page end',
  // Inline galleries, viewers, and responsive media.
  'combined gallery preserves order and proportions at 1440',
  'opens independent galleries and restores focus and scroll', 'Graphic collections remain distinct',
  'crossfades transparent portrait', 'artwork replays its entry fade', 'reduced motion bypasses both gallery',
  'UI/UX display density', 'mobile UI presentations fit.*(?:1024|3440)px',
  'approved Maxverse embed', 'published UI presentation', 'Other renders its corrected repository',
  'Neon Flash preserves ordered tasks', 'professional carousel scrolls automatically',
  'DreadArmilla keeps the audited phase numbering', 'animated gallery media loops automatically',
];
const sharedCoverage = new RegExp(coverage.join('|'));
const port = 4324;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  ...baseline,
  use: { ...baseline.use, baseURL },
  webServer: {
    command: `node ./node_modules/astro/bin/astro.mjs preview --config astro.verification.config.mjs --ignore-lock --host 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: false,
  },
  testMatch: ['**/*.spec.ts', '**/*.compat.ts'],
  projects: [
    { name: 'chromium', use: devices['Desktop Chrome'], grep: sharedCoverage },
    { name: 'firefox', use: devices['Desktop Firefox'], grep: sharedCoverage },
    { name: 'webkit', use: devices['Desktop Safari'], grep: sharedCoverage },
    { name: 'chrome', use: { ...devices['Desktop Chrome'], channel: 'chrome' }, testMatch: '**/*.compat.ts' },
    { name: 'edge', use: { ...devices['Desktop Edge'], channel: 'msedge' }, testMatch: '**/*.compat.ts' },
  ],
});
