import { expect, test } from '@playwright/test';

test('Game project cards expose their visible project and role in their link name', async ({ page }) => {
  await page.goto('/game/');
  const cards = page.getByRole('main').getByRole('link');
  await expect(cards).toHaveCount(10);
  for (const card of await cards.all()) {
    const text = (await card.innerText()).replace(/\s+/g, ' ').trim();
    await expect(card).toHaveAccessibleName(text);
  }
});

test('gallery landmarks are distinct and app poster descriptions complement visible captions', async ({ page }) => {
  await page.goto('/graphic/');
  await expect(page.getByRole('region', { name: /^commercial artworks$/i })).toHaveCount(1);
  await page.goto('/ui-ux/');
  await expect(page.getByRole('region', { name: /^game ui$/i })).toHaveCount(1);
  const apps = page.getByRole('region', { name: /^mobile app ui$/i });
  await expect(apps).toHaveCount(1);
  await expect(apps.getByRole('link', { name: 'View EasyLife' }).getByRole('img')).toHaveAccessibleName(/choosing, customizing, and placing furniture/);
  await expect(apps.getByRole('link', { name: 'View Best Taste' }).getByRole('img')).toHaveAccessibleName(/recipe, nutrition, and meal-planning/);
});

test('video selectors expose a named group and a selected button', async ({ page }) => {
  for (const route of ['/graphic/', '/neon-flash/']) {
    await page.goto(route);
    const selector = page.getByRole('group', { name: 'Select video' });
    await expect(selector.getByRole('button', { pressed: true })).toHaveCount(1);
  }
});

test('About project-based experience text uses the approved contrast colors', async ({ page }) => {
  await page.goto('/about/');
  const legend = page.locator('.legend').getByText('Project-Based Experience', { exact: true });
  await expect(legend).toHaveCSS('color', 'rgb(89, 89, 89)');
  await expect(legend).toHaveCSS('background-color', 'rgb(231, 213, 180)');
});

test.describe('native keyboard bypass', () => {
  test.use({ javaScriptEnabled: false });

  test('skip link reveals without reflow and focuses main content', async ({ page, browserName }) => {
    const pages = [
      ['/', 'RESUME', 1440], ['/game/', 'Tigercat Simulator Software Developer', 1440],
      ['/about/', 'York University ↗', 390], ['/neon-flash/', 'https://ian8585.itch.io/neon-flash', 1440],
    ] as const;
    for (const [path, next, width] of pages) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      await expect.poll(() => page.evaluate(() => document.fonts.status)).toBe('loaded');
      const skip = page.getByRole('link', { name: 'Skip to Main Content' });
      const main = page.getByRole('main');
      const before = await main.boundingBox();
      await expect(skip).toHaveCSS('clip-path', 'inset(50%)');
      await page.keyboard.press('Tab');
      await expect(skip).toBeFocused();
      await expect(skip).toHaveCSS('clip-path', 'none');
      expect(await main.boundingBox()).toEqual(before);
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(`${path}#main-content`);
      await expect(main).toBeFocused();
      if (browserName !== 'webkit') {
        await page.keyboard.press('Tab');
        await expect(main.getByRole('link', { name: next, exact: true })).toBeFocused();
      }
    }
  });
});
