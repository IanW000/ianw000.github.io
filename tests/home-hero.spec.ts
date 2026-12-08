import { expect, test, type Page } from '@playwright/test';
import { heroGateway, useLocalHeroMedia } from './home-hero-fixture';

const hero = (page: Page) => page.locator('[data-hero-video]');
const paused = (page: Page) => hero(page).evaluate((video: HTMLVideoElement) => video.paused);
const time = (page: Page) => hero(page).evaluate((video: HTMLVideoElement) => video.currentTime);

function trackMedia(page: Page) {
  const requested: string[] = [];
  page.on('request', (request) => {
    const url = request.url();
    if (url === heroGateway || new URL(url).pathname === '/videos/home-hero.mp4') requested.push(url);
  });
  return requested;
}

async function expectTerminalPoster(page: Page, requested: string[]) {
  await expect(hero(page)).not.toHaveAttribute('src');
  await expect(hero(page)).toHaveCSS('opacity', '0');
  await expect.poll(() => paused(page)).toBe(true);
  const poster = page.locator('[data-hero-poster]');
  await expect(poster).toBeVisible();
  await expect.poll(() => poster.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);

  const terminalRequests = [...requested];
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.evaluate(() => window.scrollTo(0, 1400));
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.getByRole('banner').getByRole('link', { name: 'HOME', exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(2);
  await expect(hero(page)).not.toHaveAttribute('src');
  expect(terminalRequests.every((url) => url === heroGateway)).toBe(true);
  expect(requested).toEqual(terminalRequests);
}

test('hero pauses offscreen and resumes the same playback without reattaching the source', async ({ page }) => {
  await useLocalHeroMedia(page);
  await page.goto('/');
  await expect(hero(page)).toHaveAttribute('data-playing', '');
  await expect.poll(() => time(page)).toBeGreaterThan(0.2);
  await page.evaluate(() => window.scrollTo(0, 1800));
  await expect.poll(() => paused(page)).toBe(true);
  const stoppedAt = await time(page);
  await expect(hero(page)).toHaveAttribute('src', heroGateway);
  await page.getByRole('banner').getByRole('link', { name: 'HOME', exact: true }).click();
  await expect.poll(() => time(page)).toBeGreaterThan(stoppedAt);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(hero(page)).not.toHaveAttribute('src');
  await expect(hero(page)).toHaveCSS('opacity', '0');
});

for (const failure of ['gateway quota or unavailable', 'network failure', 'unsupported playback', 'autoplay rejection'] as const) {
  test(`hero terminates on ${failure} and never retries or downloads the backup`, async ({ page }) => {
    const requested = trackMedia(page);
    const browserRejection = failure === 'autoplay rejection' || failure === 'unsupported playback';
    if (browserRejection) {
      await page.addInitScript((name) => {
        HTMLMediaElement.prototype.play = function () {
          this.dataset.playAttempted = '';
          return Promise.reject(new DOMException('', name));
        };
      }, failure === 'autoplay rejection' ? 'NotAllowedError' : 'NotSupportedError');
    }
    await page.route(heroGateway, (route) => {
      if (browserRejection) return route.fulfill({ status: 206, body: '' });
      return failure === 'network failure' ? route.abort('failed') : route.fulfill({ status: 503 });
    });
    await page.goto('/');
    if (!browserRejection) await expect.poll(() => requested.length).toBeGreaterThan(0);
    else await expect(hero(page)).toHaveAttribute('data-play-attempted', '');
    await expectTerminalPoster(page, requested);
  });
}

for (const didPlay of [false, true]) {
  test(`hero bounds ${didPlay ? 'persistent playback stalls' : 'startup without playback'}`, async ({ page }) => {
    const requested = trackMedia(page);
    await page.clock.install();
    await page.addInitScript(() => {
      HTMLMediaElement.prototype.play = () => new Promise<void>(() => {});
    });
    let release!: () => void;
    const pending = new Promise<void>((resolve) => { release = resolve; });
    await page.route(heroGateway, async (route) => {
      await pending;
      await route.abort().catch(() => {});
    });
    try {
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      await expect(hero(page)).toHaveAttribute('src', heroGateway);
      if (didPlay) {
        await hero(page).dispatchEvent('playing');
        await expect(hero(page)).toHaveCSS('opacity', '1');
        await hero(page).dispatchEvent('waiting');
      }
      await page.clock.runFor(3000);
      await expect(hero(page)).toHaveAttribute('src', heroGateway);

      // An offscreen interval longer than either deadline must not make the
      // watchdog fail. The same source becomes eligible when visible again.
      await page.evaluate(() => window.scrollTo(0, 1800));
      await expect.poll(() => hero(page).evaluate((video: HTMLVideoElement) => video.autoplay)).toBe(false);
      await page.clock.runFor(9000);
      await expect(hero(page)).toHaveAttribute('src', heroGateway);
      await page.evaluate(() => window.scrollTo(0, 0));
      await expect.poll(() => hero(page).evaluate((video: HTMLVideoElement) => video.autoplay)).toBe(true);
      await page.clock.runFor(didPlay ? 5500 : 8500);
      await expectTerminalPoster(page, requested);
    } finally {
      release();
    }
  });
}
