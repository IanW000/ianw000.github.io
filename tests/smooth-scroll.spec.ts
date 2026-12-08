import { expect, test, type Page } from '@playwright/test';
import { easeInOutCubic, scrollDuration } from '../src/navigation/smoothScroll';
import { expectContactPosition } from './contact-position';
import { useLocalHeroMedia } from './home-hero-fixture';

const contact = (page: Page) => page.getByRole('heading', { name: 'GET IN TOUCH WITH ME!' });
const contactLink = (page: Page) => page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'CONTACT' });
const position = (page: Page) => page.evaluate(() => scrollY);

test('the shared easing uses an 800ms symmetric cubic curve', () => {
  expect(scrollDuration).toBe(800);
  expect([0, 0.25, 0.5, 0.75, 1].map(easeInOutCubic)).toEqual([0, 0.0625, 0.5, 0.9375, 1]);
});

test('Home logo and HOME animate without replacing the document or hero', async ({ page }) => {
  await useLocalHeroMedia(page);
  await page.goto('/');
  const video = page.locator('[data-hero-video]');
  await expect(video).toHaveAttribute('data-playing', '');
  const identity = await page.evaluate(() => {
    const media = document.querySelector<HTMLVideoElement>('[data-hero-video]')!;
    return { history: history.length, mediaTime: media.currentTime };
  });
  const hero = await video.elementHandle();
  const header = page.getByRole('banner');
  for (const link of [header.getByRole('link', { name: /Ian Wang/ }), header.getByRole('link', { name: 'HOME', exact: true })]) {
    await page.evaluate(() => scrollTo(0, 500));
    await link.click();
    await expect.poll(() => position(page)).toBeLessThan(500);
    expect(await position(page)).toBeGreaterThan(0);
    await expect.poll(() => position(page)).toBe(0);
  }
  expect(await hero?.evaluate((element) => element === document.querySelector('[data-hero-video]'))).toBe(true);
  expect(await page.evaluate(() => history.length)).toBe(identity.history);
  expect(await video.evaluate((element: HTMLVideoElement) => element.currentTime)).toBeGreaterThan(identity.mediaTime);
});

for (const [width, height] of [[1024, 768], [1280, 720], [1440, 900], [1920, 1080], [3440, 1440], [390, 844]]) {
  test(`Contact animates once per activation and settles at the expected offset at ${width}px`, async ({ page, browserName }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/about/');
    await page.evaluate(() => document.fonts.ready);
    const initialHistory = await page.evaluate(() => history.length);
    await contactLink(page).focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL('/about/#contact');
    await expect.poll(() => position(page)).toBeGreaterThan(0);
    expect((await contact(page).boundingBox())!.y).toBeGreaterThan(width >= 1024 ? 199 : 16);
    if (width >= 1024) await contactLink(page).click();
    await expectContactPosition(page);
    expect(await page.evaluate(() => history.length)).toBe(initialHistory + 1);
    await expect(contact(page)).toBeFocused();
    await expect(contact(page)).toHaveCSS('outline-style', 'none');
    const email = page.locator('a[href^="mailto:"]');
    if (browserName === 'webkit') await email.focus();
    else await page.keyboard.press('Tab');
    await expect(email).toBeFocused();
    await expect(email).toHaveCSS('outline-style', 'solid');
  });
}

test('cross-page Contact starts at the top and waits for delayed fonts before scrolling', async ({ page }) => {
  await page.goto('/game/');
  let releaseFont!: () => void;
  const waitForFont = new Promise<void>((resolve) => { releaseFont = resolve; });
  await page.route('**/*.woff2', async (route) => {
    await waitForFont;
    await route.continue();
  });
  await contactLink(page).click({ noWaitAfter: true });
  try {
    await expect(page).toHaveURL(/\/about\/\?scroll-to=contact$/);
    await expect.poll(() => position(page)).toBe(0);
    expect(await page.evaluate(() => document.fonts.status)).toBe('loading');
  } finally {
    releaseFont();
  }
  await expect(page).toHaveURL('/about/#contact');
  await expect(contact(page)).toBeFocused();
  await expect.poll(() => position(page)).toBeGreaterThan(0);
  expect((await contact(page).boundingBox())!.y).toBeGreaterThan(199);
  await expectContactPosition(page);
  await page.goBack();
  await expect(page).toHaveURL('/game/');
  await page.goForward();
  await expect(page).toHaveURL('/about/#contact');
  await expectContactPosition(page);
});

test('scroll input interrupts Contact and Back to Top replaces the motion', async ({ page }) => {
  await page.goto('/about/');
  await contactLink(page).click();
  await expect.poll(() => position(page)).toBeGreaterThan(100);
  await page.mouse.wheel(0, -200);
  await page.waitForTimeout(150);
  const interrupted = await position(page);
  await page.waitForTimeout(scrollDuration);
  expect(await position(page)).toBe(interrupted);
  expect((await contact(page).boundingBox())!.y).toBeGreaterThan(199);
  await contactLink(page).click();
  await expectContactPosition(page);
  const back = page.getByRole('link', { name: 'BACK TO TOP' });
  await back.click();
  await expect(page).toHaveURL('/about/#top');
  expect(await position(page)).toBeGreaterThan(0);
  await expect.poll(() => position(page)).toBe(0);
  await expect(page.locator('main')).toBeFocused();
});

test('reduced motion and direct Contact links use immediate placement', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/about/');
  await contactLink(page).click();
  await expectContactPosition(page);
  expect(await page.evaluate(() => location.search)).toBe('');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/about/#contact');
  await expectContactPosition(page);
  await page.reload();
  await expectContactPosition(page);
});

test('Contact keeps the natural page end through portrait and landscape resizing', async ({ page, browser }) => {
  const layout = async (target: Page) => {
    // The no-script Firefox context can read font status without awaiting an in-page promise.
    await expect.poll(() => target.evaluate(() => document.fonts.status)).toBe('loaded');
    return target.evaluate(() => {
      const footer = document.querySelector('footer')!.getBoundingClientRect();
      const cards = document.querySelector('.contact-options')!.getBoundingClientRect();
      const height = document.documentElement.scrollHeight;
      return { height, footerHeight: footer.height, gap: footer.top - cards.bottom,
        belowFooter: Math.abs(Math.round(height - footer.bottom - scrollY)), maximum: height - innerHeight };
    });
  };

  await page.setViewportSize({ width: 1080, height: 1920 });
  await page.goto('/about/');
  const manual = await layout(page);
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  // scrollY can be fractional even though scrollHeight is rounded to a CSS pixel.
  expect(Math.round(await position(page))).toBe(manual.maximum);
  await contactLink(page).click();
  await expectContactPosition(page);
  expect(Math.round(await position(page))).toBe(manual.maximum);
  expect(await layout(page)).toEqual(manual);
  expect(manual.belowFooter).toBe(0);
  await expect(contact(page)).toBeFocused();
  await page.goto('/game/');
  await contactLink(page).click();
  await expect(page).toHaveURL('/about/#contact');
  await expectContactPosition(page);
  expect(Math.round(await position(page))).toBe(manual.maximum);
  expect(await layout(page)).toEqual(manual);

  const noScript = await browser.newContext({ javaScriptEnabled: false });
  try {
    const native = await noScript.newPage();
    for (const viewport of [{ width: 1440, height: 2560 }, { width: 1920, height: 1080 }]) {
      await page.setViewportSize(viewport);
      await native.setViewportSize(viewport);
      await native.goto('/about/#contact');
      await expectContactPosition(native);
      const natural = await layout(native);
      await contactLink(page).click();
      await expectContactPosition(page);
      expect(await layout(page)).toEqual(natural);
      expect(natural.belowFooter).toBe(0);
    }
  } finally {
    await noScript.close();
  }
});
