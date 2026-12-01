import { createHash } from 'node:crypto';
import { expect, test } from '@playwright/test';

const preview = '/foundation-check/';
const navy = 'rgb(1, 1, 39)';
const divider = 'rgb(246, 243, 237)';
const pink = 'rgb(250, 78, 208)';
const transparent = 'rgba(0, 0, 0, 0)';
const labels = ['HOME', 'GAME', 'GRAPHIC', 'UI/UX', 'ABOUT', 'CONTACT'];
const widths = [76, 75, 99, 76, 86, 103];

for (const [width, height, inset] of [[1920, 1080, 40], [1440, 900, 40], [1280, 720, 40], [1024, 768, 22]]) {
  test(`desktop header matches measured geometry at ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(preview);
    await page.evaluate(() => document.fonts.ready);
    const header = page.getByRole('banner');
    const logo = header.getByRole('link', { name: 'Ian Wang — Home' });
    const nav = header.getByRole('navigation', { name: 'Primary' });
    const links = nav.getByRole('link');
    expect(await header.boundingBox()).toEqual({ x: 0, y: 0, width, height: 109 });
    expect(await logo.boundingBox()).toEqual({ x: inset, y: 13, width: 79, height: 79 });
    expect(await nav.boundingBox()).toEqual({ x: width - inset - 631, y: 36, width: 631, height: 37 });
    expect(await nav.getByRole('list').boundingBox()).toEqual({ x: width - inset - 515, y: 36, width: 515, height: 37 });
    await expect(links).toHaveText(labels);
    await expect(header).toHaveCSS('border-bottom', `1px solid ${divider}`);
    await expect(logo.locator('img')).toHaveCSS('border-radius', '10px');
    await expect(logo.locator('img')).toHaveAttribute('src', '/images/branding/personal-logo.png');
    expect(await logo.locator('img').evaluate(async (image: HTMLImageElement) => {
      await image.decode();
      return [image.naturalWidth, image.naturalHeight];
    })).toEqual([338, 338]);
    let x = width - inset - 515;
    for (const [index, itemWidth] of widths.entries()) {
      const item = links.nth(index);
      expect(await item.boundingBox()).toEqual({ x, y: 36, width: itemWidth, height: 37 });
      x += itemWidth;
      await expect(item).toHaveCSS('border-left', `1px solid ${divider}`);
      await expect(item).toHaveCSS('font-family', /^Mitr,/);
      await expect(item).toHaveCSS('font-weight', '400');
      await expect(item).toHaveCSS('font-style', 'normal');
      await expect(item).toHaveCSS('font-size', '16px');
      await expect(item).toHaveCSS('line-height', '37px');
    }
  });
}

test('header uses the approved logo bytes and accessible desktop link states', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto(preview);
  const header = page.getByRole('banner');
  const logo = header.getByRole('link', { name: 'Ian Wang — Home' });
  const image = await page.request.get('/images/branding/personal-logo.png');
  expect(createHash('sha256').update(await image.body()).digest('hex')).toBe(
    '20a98367add1f031a5ee8bc06e83694dbe48b6f68d311f7367195a5d228174b7',
  );
  const home = header.getByRole('navigation').getByRole('link', { name: 'HOME', exact: true });
  const game = header.getByRole('link', { name: 'GAME' });
  await expect(header.locator('[aria-current]')).toHaveCount(1);
  await expect(home).toHaveAttribute('aria-current', 'page');
  await expect(home).toHaveCSS('color', pink);
  await expect(home).toHaveCSS('background-color', navy);
  await expect(game).toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(game).toHaveCSS('background-color', transparent);
  await expect(game).toHaveCSS('transition-property', 'color, background-color');
  await expect(game).toHaveCSS('transition-duration', '0.4s, 0.4s');
  await expect(game).toHaveCSS('transition-timing-function', 'ease, ease');
  await game.hover();
  await expect(game).toHaveCSS('color', pink);
  await expect(game).toHaveCSS('background-color', navy);
  await page.keyboard.press('Tab');
  await expect(logo).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(home).toBeFocused();
  await expect(home).toHaveCSS('outline-color', pink);
  await expect(home).toHaveCSS('outline-style', 'solid');
  await expect(home).toHaveCSS('outline-width', '2px');
  await expect(home).toHaveCSS('outline-offset', '3px');
  await expect(page.locator('astro-island')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('header stays pinned and changes background only at the measured threshold', async ({ page }) => {
  await page.goto(preview);
  const header = page.getByRole('banner');
  await expect(header).toHaveAttribute('data-scroll-ready', '');
  await expect(header).toHaveCSS('position', 'sticky');
  await expect(header).toHaveCSS('transition-property', 'background-color');
  await expect(header).toHaveCSS('transition-duration', '0.3s');
  await expect(header).toHaveCSS('transition-timing-function', 'ease');
  for (const [y, color] of [[0, transparent], [1, transparent], [2, navy], [350, navy], [800, navy], [1, transparent], [0, transparent]] as const) {
    await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(y);
    await expect(header).toHaveCSS('background-color', color);
    expect((await header.boundingBox())?.y).toBe(0);
    expect((await page.getByRole('main').boundingBox())?.y).toBe(109 - y);
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(header).toHaveCSS('transition-duration', '0s');
  await expect(header.getByRole('link', { name: 'GAME' })).toHaveCSS('transition-duration', '0s');
});

test('initial fragment and native reload and history restoration synchronize at nonzero scroll', async ({ page }) => {
  const header = page.getByRole('banner');
  const scrollPosition = () => page.evaluate(() => window.scrollY);
  await page.goto(`${preview}#scroll-sample`);
  await expect.poll(scrollPosition).toBeGreaterThan(200);
  await expect(header).toHaveCSS('background-color', navy);
  await page.goto(preview);
  await page.evaluate(() => window.scrollTo(0, 650));
  await expect.poll(scrollPosition).toBe(650);
  await page.reload();
  await expect.poll(scrollPosition).toBe(650);
  await expect(header).toHaveCSS('background-color', navy);
  await header.getByRole('link', { name: 'GAME' }).click();
  await expect(page).toHaveURL(`${preview}?item=game`);
  await expect.poll(scrollPosition).toBe(0);
  await page.evaluate(() => window.scrollTo(0, 300));
  await expect.poll(scrollPosition).toBe(300);
  await page.goBack();
  await expect(page).toHaveURL(preview);
  await expect.poll(scrollPosition).toBe(650);
  await expect(header).toHaveCSS('background-color', navy);
  await page.goForward();
  await expect(page).toHaveURL(`${preview}?item=game`);
  await expect.poll(scrollPosition).toBe(300);
  await expect(header).toHaveCSS('background-color', navy);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('header remains navy and keyboard navigation follows a native link', async ({ page }) => {
    await page.goto(preview);
    const header = page.getByRole('banner');
    await expect(header).toHaveCSS('background-color', navy);
    await page.keyboard.press('Tab');
    await expect(header.getByRole('link', { name: 'Ian Wang — Home' })).toBeFocused();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(header.getByRole('link', { name: 'GAME' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(`${preview}?item=game`);
    await expect(header).toHaveCSS('background-color', navy);
  });
});

test('narrow preview hides the desktop fixture without layout space or tab stops', async ({ page }) => {
  for (const [width, height] of [[768, 1024], [390, 844], [360, 800]]) {
    await page.setViewportSize({ width, height });
    await page.goto(preview);
    await expect(page.locator('[data-site-header]')).toBeHidden();
    expect((await page.getByRole('main').boundingBox())?.y).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Return to the foundation' })).toBeFocused();
  }
});
