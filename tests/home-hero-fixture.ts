import type { Page } from '@playwright/test';

export const heroGateway = 'https://portfolio-media-gateway.ian980728.workers.dev/home-hero.mp4';

// Replay the approved MP4 from the local build, preserving native range and
// decode behavior without making the normal test suite depend on Cloudflare.
export function useLocalHeroMedia(page: Page, beforeResponse?: Promise<void>) {
  return page.route(heroGateway, async (route) => {
    await beforeResponse;
    const url = new URL('/videos/home-hero.mp4', page.url()).href;
    await route.fulfill({ status: 302, headers: { location: url } });
  });
}
