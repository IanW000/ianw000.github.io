import { expect, test, type Locator } from '@playwright/test';
import { projects } from '../src/data/projects/registry';

const mainPages = [
  ['/', '.all-graphic a'],
  ['/game/', 'main section:last-child article:last-child'],
  ['/graphic/', '.banners a:last-child'],
  ['/ui-ux/', '[aria-label="Game UI"]'],
  ['/about/', '.contact-options'],
] as const;

async function gap(before: Locator, after: Locator) {
  const [start, end] = await Promise.all([before.boundingBox(), after.boundingBox()]);
  expect(start).not.toBeNull();
  expect(end).not.toBeNull();
  return end!.y - start!.y - start!.height;
}

for (const [width, height] of [[1024, 768], [1280, 720], [1440, 900], [1920, 1080], [2560, 1440], [3440, 1440], [390, 844]]) {
  test(`portfolio section and footer spacing at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const footer = page.getByRole('contentinfo');
    const section = width < 768 ? 48 : 80;
    const heading = width < 768 ? 36 : 48;
    const settled = () => page.evaluate(() => document.fonts.ready);
    const fits = async () => expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);

    for (const [path, lastContent] of mainPages) {
      await page.goto(path);
      await settled();
      expect(await gap(page.locator(lastContent), footer), path).toBeCloseTo(section, 1);
      await fits();

      if (path === '/game/') {
        const grids = page.locator('.game-grid');
        expect(await gap(page.locator('#professionals'), grids.first().locator('article').first())).toBeCloseTo(heading, 1);
        expect(await gap(grids.first(), page.locator('#side-projects'))).toBeCloseTo(section, 1);
      }
      if (path === '/graphic/') {
        const bodies = page.locator('.collection-body');
        const headings = page.locator('.collection-heading');
        for (let i = 0; i < 4; i++) {
          expect(await gap(headings.nth(i), bodies.nth(i))).toBeCloseTo(heading, 1);
          if (i > 0) expect(await gap(bodies.nth(i - 1), headings.nth(i))).toBeCloseTo(section, 1);
        }
      }
      if (path === '/ui-ux/') {
        const apps = page.getByRole('region', { name: 'Mobile App UI', exact: true });
        expect(await gap(page.locator('#mobile-ui'), apps)).toBeCloseTo(heading, 1);
        expect(await gap(apps, page.locator('#game-ui'))).toBeCloseTo(48, 1);
      }
    }

    for (const [id] of projects) {
      await page.goto(`/${id}/`);
      await settled();
      const navigation = page.getByRole('navigation', { name: 'Project navigation' });
      const finalSection = page.locator('.project-section').last();
      expect(await gap(finalSection, navigation), id).toBeCloseTo(section, 1);
      expect(await gap(navigation, footer), id).toBeCloseTo(section, 1);
      const content = finalSection.locator('.mini-project, [role="region"]').first();
      expect(await gap(finalSection.locator(':scope > h2'), content), id).toBeCloseTo(heading, 1);
      await fits();
    }
  });
}
