import { existsSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { expectContactPosition } from './contact-position';

const routes = [
  ['/', 'Ian Wang', 'HOME'],
  ['/game/', 'Game Development', 'GAME'],
  ['/graphic/', 'Graphic Design', 'GRAPHIC'],
  ['/ui-ux/', 'UI/UX Design', 'UI/UX'],
  ['/about/', 'Ian Wang', 'ABOUT'],
] as const;
const destinations = ['/', '/game/', '/graphic/', '/ui-ux/', '/about/', '/about/#contact'];
const viewports = [
  [1920, 1080], [1440, 900], [1280, 720], [1024, 768], [768, 1024], [390, 844], [360, 800],
];
const header = (page: Page) => page.getByRole('banner');
const nav = (page: Page) => header(page).getByRole('navigation', { name: 'Primary' });
const link = (page: Page, name: string) => nav(page).getByRole('link', { name, exact: true });
const logo = (page: Page) => header(page).getByRole('link', { name: 'Ian Wang — Home' });
const scrollY = (page: Page) => page.evaluate(() => window.scrollY);

async function expectContact(page: Page) {
  await expect(page).toHaveURL(/\/about\/#contact$/);
  await expectContactPosition(page);
  await expect(page.getByRole('heading', { name: 'GET IN TOUCH WITH ME!' })).toBeInViewport();
  await expect(link(page, 'ABOUT')).toHaveAttribute('aria-current', 'page');
  await expect(link(page, 'CONTACT')).not.toHaveAttribute('aria-current');
}

test('static documents open directly, refresh and link back Home', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });

  for (const [path, heading, active] of routes) {
    expect(existsSync(`dist${path}index.html`), path).toBe(true);
    for (const candidate of new Set([path, path.slice(0, -1) || '/'])) {
      expect((await page.goto(candidate))?.ok()).toBe(true);
      await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
      expect((await page.reload())?.ok()).toBe(true);
      await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
    }

    await expect(page.getByRole('main')).toHaveCount(1);
    await expect(nav(page).locator('[aria-current]')).toHaveCount(1);
    await expect(link(page, active)).toHaveAttribute('aria-current', 'page');
    expect(await nav(page).getByRole('link').evaluateAll((links) => links.map((item) => item.getAttribute('href'))))
      .toEqual(destinations);
    const islandCounts = { '/': 1, '/game/': 0, '/graphic/': 3, '/ui-ux/': 2, '/about/': 0 };
    await expect(page.locator('astro-island')).toHaveCount(islandCounts[path]);
    await logo(page).click();
    await expect(page).toHaveURL('/');
    await expect.poll(() => scrollY(page)).toBe(0);
  }
  expect(errors).toEqual([]);
});

test('all five destinations can be reached using the production navigation', async ({ page }) => {
  await page.goto('/');
  for (const [path, heading, active] of [...routes.slice(1), routes[0]]) {
    await link(page, active).click();
    await expect(page).toHaveURL(path);
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
    await expect(link(page, active)).toHaveAttribute('aria-current', 'page');
  }
});

test('same-page Home preserves the document and leaves modified activation native', async ({ page, context }) => {
  await page.goto('/foundation-state-check/?navigation-check=1#sample');
  await expect(page.locator('astro-island')).not.toHaveAttribute('ssr', '');
  await page.getByRole('button', { name: 'Count: 0' }).click();
  const stamp = await page.evaluate(() => {
    Reflect.set(window, 'homeNavigationMarker', 'original document');
    return [location.href, history.length];
  });

  for (const target of [logo(page), link(page, 'HOME')]) {
    for (const y of [620, 0]) {
      await page.evaluate((y) => scrollTo(0, y), y);
      await expect.poll(() => scrollY(page)).toBe(y);
      await target.click();
      await expect.poll(() => scrollY(page)).toBe(0);
      expect(await page.evaluate(() => [location.href, history.length, Reflect.get(window, 'homeNavigationMarker')]))
        .toEqual([...stamp, 'original document']);
      await expect(page.getByRole('button', { name: 'Count: 1' })).toBeVisible();
    }
  }

  const [tab] = await Promise.all([context.waitForEvent('page'), link(page, 'HOME').click({ modifiers: ['ControlOrMeta'] })]);
  await expect(tab).toHaveURL(new URL('/foundation-state-check/', page.url()).href);
  expect(await page.evaluate(() => [location.href, history.length, Reflect.get(window, 'homeNavigationMarker')]))
    .toEqual([...stamp, 'original document']);
  await tab.close();
});

test('Contact works across documents, directly, after reload and returns to About top', async ({ page, context }) => {
  await page.goto('/game/');
  const [tab] = await Promise.all([
    context.waitForEvent('page'),
    link(page, 'CONTACT').click({ modifiers: ['ControlOrMeta'] }),
  ]);
  await expectContact(tab);
  await expect(page).toHaveURL('/game/');
  await tab.close();
  await link(page, 'CONTACT').click();
  await expectContact(page);
  await expect(page.getByRole('heading', { name: 'GET IN TOUCH WITH ME!' })).toBeFocused();
  await page.reload();
  await expectContact(page);
  await page.goto('/game/');
  await page.goto('/about/#contact');
  await expectContact(page);
  await link(page, 'ABOUT').click();
  await expect(page).toHaveURL('/about/');
  await expect.poll(() => scrollY(page)).toBe(0);
  await expect(link(page, 'ABOUT')).toHaveAttribute('aria-current', 'page');
});

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test(`same-document Contact preserves native history and focus with motion ${reducedMotion}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto('/about/');
    const start = await page.evaluate(() => {
      Reflect.set(window, 'contactNavigationMarker', 'same document');
      window.scrollTo(0, 60);
      return history.length;
    });
    await expect.poll(() => scrollY(page)).toBe(60);

    await link(page, 'CONTACT').focus();
    await page.keyboard.press('Enter');
    await expectContact(page);
    const targetY = await scrollY(page);
    await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
    expect(await page.evaluate(() => [history.length, Reflect.get(window, 'contactNavigationMarker')]))
      .toEqual([start + 1, 'same document']);
    await expect(page.getByRole('heading', { name: 'GET IN TOUCH WITH ME!' })).toBeFocused();
    await page.keyboard.press('Tab');
    const email = page.locator('main a[href^="mailto:"]');
    await expect(await email.count() ? email : page.getByRole('contentinfo').getByRole('link', { name: 'HOME PAGE' })).toBeFocused();
    await page.goBack();
    await expect(page).toHaveURL('/about/');
    await expect.poll(() => scrollY(page)).toBe(60);
    await page.goForward();
    await expectContact(page);
    await expect.poll(() => scrollY(page)).toBe(targetY);
    await page.evaluate(() => scrollTo(0, 400));
    await link(page, 'CONTACT').click();
    await expectContact(page);
    expect(await page.evaluate(() => history.length)).toBe(start + 1);
    await expect(page.getByRole('heading', { name: 'GET IN TOUCH WITH ME!' })).toBeFocused();
  });
}

test('cross-document history and refresh restore actual nonzero Home and About scroll', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => scrollTo(0, 620));
  await page.reload();
  await expect.poll(() => scrollY(page)).toBe(620);
  await expect(header(page)).toHaveCSS('background-color', 'rgb(1, 1, 39)');
  await link(page, 'ABOUT').click();
  await expect(page).toHaveURL('/about/');
  await expect.poll(() => scrollY(page)).toBe(0);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => scrollTo(0, 440));
  await expect.poll(() => scrollY(page)).toBe(440);
  await page.goBack();
  await expect(page).toHaveURL('/');
  await expect.poll(() => scrollY(page)).toBe(620);
  await expect(header(page)).toHaveCSS('background-color', 'rgb(1, 1, 39)');
  await page.goForward();
  await expect(page).toHaveURL('/about/');
  await expect.poll(() => scrollY(page)).toBe(440);
  await expect(header(page)).toHaveCSS('background-color', 'rgb(1, 1, 39)');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('native anchors retain Home and Contact navigation', async ({ page, browserName }) => {
    await page.goto('/game/');
    // This WebKit port's default Tab traversal omits links. Exercise keyboard activation directly.
    if (browserName === 'webkit') await logo(page).focus();
    else {
      await page.keyboard.press('Tab');
      await expect(page.getByRole('link', { name: 'Skip to Main Content' })).toBeFocused();
      await page.keyboard.press('Tab');
    }
    await expect(logo(page)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL('/');
    await expect(header(page)).toHaveCSS('background-color', 'rgb(1, 1, 39)');
    await link(page, 'CONTACT').click();
    await expectContact(page);
    await expect(page.getByRole('heading', { name: 'GET IN TOUCH WITH ME!' })).toBeFocused();
    await link(page, 'ABOUT').click();
    await expect.poll(() => scrollY(page)).toBe(0);
  });
});

for (const [width, height] of viewports) {
  test(`production headers and shells fit ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const inset = width === 1024 ? 22 : 40;
    for (const [path] of routes) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const geometry = await page.evaluate(() => {
        const width = document.documentElement.clientWidth;
        const outside = [...document.querySelectorAll('header, header nav, header a, main, main h1, main h2')]
          .map((item) => item.getBoundingClientRect())
          .some((rect) => rect.width === 0 || rect.left < 0 || rect.right > width);
        return [document.documentElement.scrollWidth, document.body.scrollWidth, outside];
      });
      expect(geometry, path).toEqual([width, width, false]);
      await expect(nav(page).getByRole('link')).toHaveCount(6);
      await expect(header(page)).toHaveCSS('position', width >= 1024 ? 'sticky' : 'relative');
      if (width >= 1024) {
        expect(await header(page).boundingBox()).toEqual({ x: 0, y: 0, width, height: 109 });
        expect(await logo(page).boundingBox()).toEqual({ x: inset, y: 13, width: 79, height: 79 });
        expect(await nav(page).boundingBox()).toEqual({ x: width - inset - 631, y: 36, width: 631, height: 37 });
        const items = await nav(page).getByRole('link').all();
        const boxes = await Promise.all(items.map((item) => item.boundingBox()));
        let x = width - inset - 515;
        for (const [index, itemWidth] of [76, 75, 99, 76, 86, 103].entries()) {
          expect(boxes[index]).toEqual({ x, y: 36, width: itemWidth, height: 37 });
          x += itemWidth;
        }
        await expect(link(page, 'CONTACT')).toHaveCSS('font-size', '16px');
        await expect(link(page, 'CONTACT')).toHaveCSS('font-family', /^Mitr,/);
      }
    }
    if (width < 1024) {
      for (const item of [page.getByRole('link', { name: 'Skip to Main Content' }), logo(page), ...await nav(page).getByRole('link').all()]) {
        await page.keyboard.press('Tab');
        await expect(item).toBeFocused();
      }
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL('/about/#contact');
      const contact = page.getByRole('heading', { name: 'GET IN TOUCH WITH ME!' });
      await expect(contact).toBeFocused();
      await expect(contact).toBeInViewport();
      await expectContactPosition(page);
    } else {
      await page.evaluate(() => window.scrollTo(0, 500));
      await expect.poll(() => scrollY(page)).toBe(500);
      expect((await header(page).boundingBox())?.y).toBe(0);
    }
  });
}
