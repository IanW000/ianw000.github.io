import { expect, test } from '@playwright/test';
import { projectPath, projects } from '../src/data/projects/registry';

const routes = [
  ['/', 'HOME'], ['/game/', 'GAME'], ['/graphic/', 'GRAPHIC'],
  ['/ui-ux/', 'UI/UX'], ['/about/', 'ABOUT'],
  ...projects.map(([id]) => [projectPath(id), 'GAME'] as const),
] as const;
const desktopSizes = [[1920, 1080], [1440, 900], [1280, 720], [1024, 768]];

test.describe('browser compatibility', () => {
  for (const [index, [route, label]] of routes.entries()) {
    test(`${route} renders with usable navigation`, async ({ page }) => {
      const [width, height] = desktopSizes[index % desktopSizes.length];
      await page.setViewportSize({ width, height });
      const response = await page.goto(route);
      expect(response?.ok()).toBe(true);
      await expect(page.getByRole('main')).toBeVisible();
      const nav = page.getByRole('navigation', { name: 'Primary' });
      await expect(nav.locator('[aria-current="page"]')).toHaveText(label);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await page.evaluate(() => scrollTo(0, 240));
      await expect(page.getByRole('banner')).not.toHaveAttribute('data-at-top');
      expect(Math.abs((await page.getByRole('banner').boundingBox())!.y)).toBeLessThan(1);

      const projectIndex = projects.findIndex(([id]) => projectPath(id) === route);
      if (projectIndex !== -1) {
        const count = projects.length;
        for (const [label, offset] of [['Previous Game', -1], ['Next Game', 1]] as const) {
          const [id, name] = projects[(projectIndex + offset + count) % count];
          await expect(page.getByRole('link', { name: `${label}: ${name}`, exact: true }))
            .toHaveAttribute('href', projectPath(id));
        }
      }
    });
  }

  for (const width of [768, 390, 360]) {
    test(`wrapping navigation stays accessible at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/dreadarmilla/');
      await page.evaluate(() => document.fonts.ready);
      const nav = page.getByRole('navigation', { name: 'Primary' });
      await expect(nav.getByRole('link')).toHaveCount(6);
      const heading = page.getByRole('heading', { level: 1 });
      const bounds = (await nav.boundingBox())!;
      expect(bounds.y + bounds.height).toBeLessThan((await heading.boundingBox())!.y);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      const contact = nav.getByRole('link', { name: 'CONTACT' });
      await contact.focus();
      await expect(contact).toBeFocused();
    });
  }
});
