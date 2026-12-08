import { expect, test, type Page } from '@playwright/test';
import { heroGateway, useLocalHeroMedia } from './home-hero-fixture';

const video = (page: Page) => page.locator('[data-hero-video]');
const traffic = (page: Page) => page.locator('[data-home-section="traffic-jam-preview"] img');
const artwork = (page: Page) => page.getByRole('region', { name: 'Graphic Design artwork' });

for (const [width, height] of [
  [1920, 1080], [1440, 900], [1280, 720], [1024, 768], [2560, 1440], [3440, 1440],
]) {
  test(`desktop hero preserves the full frame and clears the intro at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const media = (await video(page).boundingBox())!;
    expect(media).toEqual({ x: 0, y: 0, width, height: width * 9 / 16 });
    await expect(video(page)).toHaveCSS('object-fit', 'contain');
    const poster = page.locator('[data-hero-poster]');
    expect(await poster.boundingBox()).toEqual(media);
    await expect(poster).toHaveCSS('object-fit', 'contain');

    const resume = (await page.getByRole('link', { name: 'RESUME', exact: true }).boundingBox())!;
    const tiles = page.locator('.featured-tile');
    const mediaEnd = media.y + media.height;
    for (const tile of await tiles.all()) {
      const thumbnail = (await tile.locator('.thumbnail').boundingBox())!;
      const title = (await tile.locator('.tile-copy p').boundingBox())!;
      const actions = (await tile.locator('.tile-actions').boundingBox())!;
      expect(thumbnail.height).toBe(219);
      expect(thumbnail.y - resume.y - resume.height).toBeGreaterThanOrEqual(20);
      expect(thumbnail.y).toBeLessThan(mediaEnd);
      // At 1024px the frame ends only 21px after RESUME. Clear the intro first.
      if (width === 1024) expect(title.y).toBeGreaterThan(mediaEnd);
      else expect(title.y + title.height).toBeLessThan(mediaEnd);
      expect(actions.y).toBeGreaterThan(mediaEnd);
      for (const link of await tile.getByRole('link').all()) {
        await expect(link).toHaveAttribute('href', /^\/(dreadarmilla|tigercat-simulator)\/$/);
        const box = (await link.boundingBox())!;
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
      }
    }
    const game = (await page.getByRole('heading', { name: 'GAME DEVELOPMENT' }).boundingBox())!;
    const featured = (await page.locator('.featured').boundingBox())!;
    expect(game.y - featured.y - featured.height).toBeCloseTo(32);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

test('hero and following section hold their positions while the video starts', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  let release = () => {};
  const ready = new Promise<void>((resolve) => { release = resolve; });
  await useLocalHeroMedia(page, ready);
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => document.fonts.ready);
  const boxes = () => page.locator('[data-hero-video], .featured, [data-home-section="games-heading"]')
    .evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().toJSON()));
  let before;
  try {
    await expect(video(page)).toHaveCSS('opacity', '0');
    before = await boxes();
  } finally {
    release();
  }
  await expect(video(page)).toHaveAttribute('data-playing', '');
  expect(await boxes()).toEqual(before);
});

test('hero plays and survives Home and logo activation', async ({ page, browserName }) => {
  await useLocalHeroMedia(page);
  await page.goto('/?home-check=1');
  await expect(video(page)).toHaveAttribute('data-playing', '');
  await expect(page.locator('[data-hero-poster]')).toBeVisible();
  await expect(video(page)).toHaveAttribute('src', heroGateway);
  const playback = await video(page).evaluate((element: HTMLVideoElement) => ({
    muted: element.muted, loop: element.loop, inline: element.hasAttribute('playsinline'),
    width: element.videoWidth, height: element.videoHeight,
  }));
  expect(playback).toMatchObject({ muted: true, loop: true, inline: true });
  expect(playback.width / playback.height).toBeCloseTo(16 / 9, 2);
  if (browserName !== 'webkit' || process.platform !== 'win32') expect(playback.width).toBe(1920);
  await page.evaluate(() => {
    Reflect.set(window, 'heroIdentity', document.querySelector('[data-hero-video]'));
    Reflect.set(window, 'documentIdentity', document);
  });
  const url = page.url();
  const historyLength = await page.evaluate(() => history.length);
  for (const name of ['HOME', 'Ian Wang — Home']) {
    await page.evaluate(() => scrollTo(0, 620));
    const oldTime = await video(page).evaluate((element: HTMLVideoElement) => element.currentTime);
    await page.getByRole('banner').getByRole('link', { name, exact: true }).click();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await expect.poll(() => video(page).evaluate((element: HTMLVideoElement) => element.currentTime)).toBeGreaterThan(oldTime);
    expect(await page.evaluate(() => [
      Reflect.get(window, 'heroIdentity') === document.querySelector('[data-hero-video]'),
      Reflect.get(window, 'documentIdentity') === document,
      history.length,
    ])).toEqual([true, true, historyLength]);
    await expect(page).toHaveURL(url);
  }
});

test('an autoplay rejection keeps the original poster visible', async ({ page }) => {
  await page.route(heroGateway, (route) => route.abort());
  await page.addInitScript(() => {
    Object.defineProperty(HTMLMediaElement.prototype, 'play', {
      configurable: true,
      value(this: HTMLMediaElement) {
        this.autoplay = false;
        return Promise.reject(new DOMException('Autoplay blocked', 'NotAllowedError'));
      },
    });
  });
  await page.goto('/');
  await expect(video(page)).not.toHaveAttribute('src');
  await expect(video(page)).toHaveCSS('opacity', '0');
  await expect.poll(() => page.locator('[data-hero-poster]').evaluate((element: HTMLImageElement) => element.naturalWidth))
    .toBeGreaterThan(0);
});

test('reduced motion requests no hero video and leaves game artwork clear', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await page.goto('/');
  await expect(video(page)).not.toHaveAttribute('src');
  await traffic(page).evaluate((image) => scrollBy(0, image.getBoundingClientRect().top + 360));
  await expect(traffic(page)).toHaveCSS('opacity', '1');
  expect(requests.some((url) => url.endsWith('.mp4'))).toBe(false);
});

test('résumé is an inline PDF and opens in a separate tab', async ({ page, request, context }) => {
  const response = await request.get('/resume.pdf');
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toContain('application/pdf');
  expect(response.headers()['content-disposition'] ?? '').not.toContain('attachment');
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
  await page.goto('/');
  const resume = page.getByRole('link', { name: 'RESUME', exact: true });
  await expect(resume).toHaveAttribute('target', '_blank');
  // The headless shell can hand the PDF to a downloader instead of committing it.
  const [popup, navigation] = await Promise.all([
    page.waitForEvent('popup'),
    context.waitForEvent('request', (request) => request.url().endsWith('/resume.pdf') && request.isNavigationRequest()),
    resume.click(),
  ]);
  expect(navigation.url()).toBe(new URL('/resume.pdf', page.url()).href);
  await expect(page).toHaveURL('/');
  await popup.close();
});

test('all Home project entry points use canonical local destinations', async ({ page }) => {
  await page.goto('/');
  const slugs = ['dreadarmilla', 'tigercat-simulator', 'neon-flash', 'traffic-jam', 'neon-break', 'dummy-insomnia'];
  for (const slug of slugs) {
    const links = page.locator(`main a[href="/${slug}/"]`);
    await expect(links).toHaveCount(3);
    await expect(links.locator('xpath=self::*[@target]')).toHaveCount(0);
  }
  await expect(page.locator('main a[href*="ianwang.info"]')).toHaveCount(0);
  await expect(page.locator('[data-project-fade]')).toHaveCount(4);
  await expect(page.locator('a:has([data-project-fade])')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'VIEW ALL GAMES' })).toHaveAttribute('href', '/game/');
  await expect(page.getByRole('link', { name: 'VIEW ALL GRAPHIC WORKS' })).toHaveAttribute('href', '/graphic/');
});

test('scroll fade follows measured samples in both directions and on reload', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const image = traffic(page);
  const samples = [[80, 1], [0, 1], [-80, 0.817], [-240, 0.445], [-360, 0.214],
    [-480, 0.068], [-600, 0.007], [-660, 0]];
  for (const [top, expected] of [...samples, ...samples.toReversed()]) {
    await image.evaluate((element, top) => scrollBy(0, element.getBoundingClientRect().top - top), top);
    await expect.poll(async () => Math.abs(Number(await image.evaluate((element) => getComputedStyle(element).opacity)) - expected))
      .toBeLessThan(0.006);
  }
  await image.evaluate((element) => scrollBy(0, element.getBoundingClientRect().top + 360));
  await page.reload();
  await expect.poll(async () => Number(await image.evaluate((element) => getComputedStyle(element).opacity))).toBeCloseTo(0.214, 2);
  await page.setViewportSize({ width: 1280, height: 720 });
  await expect.poll(async () => Number(await image.evaluate((element) => getComputedStyle(element).opacity))).toBeCloseTo(0.214, 2);
});

for (const [width, height] of [[1920, 1080], [1440, 900], [1280, 720], [1024, 768]]) {
  test(`mixed gallery and featured tile geometry at ${width}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height });
    await page.goto('/');
    const tiles = await page.locator('.featured-tile a').evaluateAll((links) =>
      links.map((link) => { const box = link.getBoundingClientRect(); return [box.left, box.right]; }));
    expect(tiles).toHaveLength(6);
    expect(tiles.every(([left, right]) => left >= 0 && right <= width && right > left)).toBe(true);
    const collection = artwork(page);
    await expect(collection.getByRole('link')).toHaveCount(15);
    const boxes = await collection.getByRole('link').evaluateAll((links) =>
      links.map((link) => { const { x, y, width, height } = link.getBoundingClientRect(); return { x, y, width, height }; }));
    expect(boxes[0].x).toBe(50);
    expect(boxes[1].x - boxes[0].x - boxes[0].width).toBeCloseTo(20, 0);
    expect(boxes[2].y).toBe(boxes[0].y);
    expect(boxes[6].y).toBeGreaterThan(boxes[3].y);
    expect(boxes[14].width).toBeCloseTo(width === 1920 ? 1223 : width - 100, -1);
    await expect(collection.locator('img').first()).toHaveCSS('border-radius', '20px');
  });
}

test('one lightbox navigates all 15 artworks and restores focus and scroll', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const gallery = artwork(page);
  const links = gallery.getByRole('link');
  const labels = await links.evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('aria-label')!.slice(5)));
  const first = links.first();
  await first.scrollIntoViewIfNeeded();
  await expect(gallery.locator('xpath=..')).not.toHaveAttribute('ssr');
  const scroll = await page.evaluate(() => scrollY);
  await first.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('button', { name: 'Previous' })).toBeDisabled();
  for (const [index, label] of labels.entries()) {
    await expect(dialog.getByRole('heading', { name: label, exact: true })).toBeVisible();
    if (index < 14) await page.keyboard.press('ArrowRight');
  }
  await expect(dialog.getByRole('button', { name: 'Next' })).toBeDisabled();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(first).toBeFocused();
  expect(await page.evaluate(() => scrollY)).toBe(scroll);
});

test('Home requests thumbnail sizes for their slots and defers the display derivative', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const paths: string[] = [];
  page.on('request', (request) => paths.push(request.url()));
  await page.goto('/');
  const first = artwork(page).getByRole('link').first();
  const display = new URL((await first.getAttribute('href'))!, page.url()).href;
  await first.scrollIntoViewIfNeeded();
  const image = first.locator('img');
  await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
  const candidate = await image.evaluate((element: HTMLImageElement) =>
    element.srcset.split(', ').find((entry) => new URL(entry.split(' ')[0], location.href).href === element.currentSrc));
  expect(candidate).toMatch(/ 480w$/);
  expect(paths).not.toContain(display);
  await expect(artwork(page).locator('xpath=..')).not.toHaveAttribute('ssr');
  await first.click();
  await expect.poll(() => paths.includes(display)).toBe(true);
});

test('footer destinations and Back to Top preserve the document', async ({ page }) => {
  await page.goto('/');
  const footer = page.getByRole('contentinfo');
  await expect(footer.getByRole('link', { name: 'HOME PAGE' })).toHaveAttribute('href', '/');
  await expect(footer.getByRole('link', { name: 'ABOUT & CONTACT' })).toHaveAttribute('href', '/about/');
  const icons = footer.getByRole('list', { name: 'Social links' }).getByRole('link');
  expect(await icons.evaluateAll((links) => links.map((link) => link.getAttribute('href')))).toEqual([
    'https://www.linkedin.com/in/ianwang8585/',
    'https://github.com/IanW000',
    'https://ian8585.itch.io/',
    'https://www.youtube.com/channel/UCC4-pcFQkhfX-oUhNLsEc9A',
  ]);
  const back = footer.getByRole('link', { name: 'BACK TO TOP' });
  await back.focus();
  await page.keyboard.press('Enter');
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(page.getByRole('main')).toBeFocused();
  await expect(page).toHaveURL('/');
});

test.describe('Home without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('exposes poster, clear artwork, native gallery links and a native top anchor', async ({ page }) => {
    await page.goto('/');
    await expect(video(page)).not.toHaveAttribute('src');
    await expect(page.locator('[data-hero-poster]')).toBeVisible();
    await expect(traffic(page)).toHaveCSS('opacity', '1');
    await expect(artwork(page).getByRole('link')).toHaveCount(15);
    await expect(artwork(page).getByRole('link').first()).toHaveAttribute('href', /\.png$/);
    await page.getByRole('link', { name: 'BACK TO TOP' }).click();
    await expect(page).toHaveURL(/#top$/);
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  });
});
test('Tigercat featured art preserves its Wix focal crop without changing DreadArmilla', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [width, height] of [[1920, 1080], [1440, 900], [1280, 720], [1024, 768], [2560, 1440]]) {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    const tigercat = page.getByRole('link', { name: 'View Tigercat Simulator thumbnail' });
    await expect(tigercat).toHaveCSS('border-radius', '10px');
    await expect(tigercat.locator('img')).toHaveCSS('object-fit', 'cover');
    await expect(tigercat.locator('img')).toHaveCSS('object-position', 'max(11.2%, -5.475px) 50%');
    await expect(tigercat.locator('img')).toHaveAttribute('srcset', /390w/);
    expect(await tigercat.boundingBox()).toMatchObject({ width: width === 1024 ? 252 : 340, height: 219 });
    const dreadArmilla = page.getByRole('link', { name: 'View DreadArmilla thumbnail' });
    await expect(dreadArmilla.locator('img')).toHaveCSS('object-position', '50% 50%');
  }
});
