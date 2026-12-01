import { expect, test } from '@playwright/test';

const viewports = [[1920, 1080], [1440, 900], [1280, 720], [1024, 768]];

for (const [width, height] of viewports) {
  test(`combined gallery preserves order and proportions at ${width} × ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto('/gallery-check/synthetic/');
    const region = page.getByRole('region', { name: 'Combined collection' });
    await region.scrollIntoViewIfNeeded();
    await expect(region.locator('xpath=..')).not.toHaveAttribute('ssr');
    const rows = region.locator('[data-gallery-row]:visible');
    const links = region.getByRole('link');
    await expect(links).toHaveCount(10);
    const validate = async () => {
      const composition = await rows.evaluateAll((elements) => elements.map((row) => ({
        items: [...row.querySelectorAll<HTMLAnchorElement>('[data-gallery-item]')].map((link) => {
          const image = link.querySelector('img')!;
          const rect = image.getBoundingClientRect();
          return { id: link.dataset.galleryItem, height: rect.height, ratio: rect.width / rect.height };
        }),
      })));
      expect(composition.length).toBeGreaterThan(1);
      expect(composition.flatMap((row) => row.items.map((item) => item.id))).toEqual(
        [...Array(10)].map((_, index) => `sample-${index + 1}`),
      );
      const aspectRatios = [840 / 1080, 1200 / 520, 790 / 1200, 1, 1150 / 620,
        1200 / 700, 1100 / 760, 890 / 820, 1050 / 600, 1100 / 850];
      for (const { items } of composition) {
        for (const item of items) {
          expect(Math.abs(item.height - items[0].height)).toBeLessThan(1);
          expect(Math.abs(item.ratio - aspectRatios[Number(item.id?.split('-')[1]) - 1])).toBeLessThan(0.02);
        }
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      return composition.map(({ items }) => items.length);
    };
    const original = await validate();
    await region.evaluate((element) => {
      element.style.width = 'min(100%, 520px)';
    });
    await expect.poll(async () => rows.evaluateAll((elements) => elements.map((row) => row.querySelectorAll('a').length)))
      .not.toEqual(original);
    await validate();
    for (const index of [1, 2, 4, 5]) {
      await links.nth(index - 1).click();
      const dialog = page.getByRole('dialog');
      const image = dialog.getByRole('img', { name: `Abstract test artwork ${index}` });
      await expect(image).toBeVisible();
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
      const fit = await image.evaluate((element: HTMLImageElement) => {
        const rect = element.getBoundingClientRect();
        return {
          contained: rect.left >= -1 && rect.top >= -1
            && rect.right <= innerWidth * 0.7 + 1 && rect.bottom <= innerHeight + 1,
          aspectError: Math.abs(rect.width / rect.height - element.naturalWidth / element.naturalHeight),
          bounds: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
        };
      });
      expect(fit.contained, JSON.stringify(fit.bounds)).toBe(true);
      expect(fit.aspectError).toBeLessThan(0.02);
      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);
    }
  });
}

test('opens independent galleries and restores focus and scroll on Escape', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto('/gallery-check/synthetic/');
  const first = page.getByRole('region', { name: 'Mixed artwork' });
  const firstTrigger = first.getByRole('link', { name: 'View Sample 1', exact: true });
  await expect(first.locator('xpath=..')).not.toHaveAttribute('ssr');
  await firstTrigger.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Mixed artwork image viewer' });
  await expect(dialog.getByRole('heading', { name: 'Sample 1' })).toBeVisible();
  await expect(dialog.getByRole('img', { name: 'Abstract test artwork 1' })).toBeVisible();
  const focusInside = () => dialog.evaluate((element) => element.contains(document.activeElement));
  await expect.poll(focusInside).toBe(true);
  for (const key of ['Tab', 'Shift+Tab']) {
    for (let step = 0; step < 6; step++) {
      await page.keyboard.press(key);
      expect(await focusInside()).toBe(true);
    }
  }
  await expect(dialog.getByRole('button', { name: 'Previous' })).toBeDisabled();
  const metadataPosition = await dialog.getByRole('complementary').boundingBox();
  await dialog.getByRole('button', { name: 'Next' }).click();
  await expect(dialog.getByRole('heading', { name: 'Sample 2' })).toBeVisible();
  expect(await dialog.getByRole('complementary').boundingBox()).toEqual(metadataPosition);
  await expect(dialog.getByText('Synthetic artwork for gallery verification.')).toHaveCount(0);
  await page.keyboard.press('ArrowLeft');
  await expect(dialog.getByRole('heading', { name: 'Sample 1' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(firstTrigger).toBeFocused();

  const second = page.getByRole('region', { name: 'UI and game detail' });
  const lastTrigger = second.getByRole('link', { name: 'View Sample 10', exact: true });
  await lastTrigger.scrollIntoViewIfNeeded();
  await expect(second.locator('xpath=..')).not.toHaveAttribute('ssr');
  const y = await page.evaluate(() => scrollY);
  expect(y).toBeGreaterThan(0);
  await lastTrigger.click();
  const secondDialog = page.getByRole('dialog', { name: 'UI and game detail image viewer' });
  await expect(secondDialog.getByRole('heading', { name: 'Sample 10' })).toBeVisible();
  await expect(secondDialog.getByRole('button', { name: 'Next' })).toBeDisabled();
  await expect(page.locator('main')).toHaveAttribute('inert', '');
  await page.mouse.wheel(0, 400);
  expect(await page.evaluate(() => scrollY)).toBe(y);
  await secondDialog.getByRole('button', { name: 'Close' }).click();
  await expect(secondDialog).toHaveCount(0);
  await expect(lastTrigger).toBeFocused();
  expect(await page.evaluate(() => scrollY)).toBe(y);
  expect(errors).toEqual([]);
});

test('loads display images only on activation and keeps the dialog usable after an image error', async ({ page }) => {
  const displayRequests: string[] = [];
  page.on('request', (request) => {
    if (request.url().endsWith('-display.svg')) displayRequests.push(request.url());
  });
  const imageFailure = Promise.withResolvers<void>();
  await page.route('**/sample-1-display.svg', async (route) => {
    await imageFailure.promise;
    await route.abort();
  });
  await page.goto('/gallery-check/synthetic/');
  await expect(page.getByRole('region', { name: 'Mixed artwork' }).locator('xpath=..')).not.toHaveAttribute('ssr');
  expect(displayRequests).toEqual([]);
  await page.getByRole('region', { name: 'Mixed artwork' }).getByRole('link', { name: 'View Sample 1', exact: true }).click();
  const dialog = page.getByRole('dialog');
  try {
    await expect(dialog.getByRole('status').filter({ hasText: 'Loading image' })).toBeVisible();
  } finally {
    imageFailure.resolve();
  }
  await expect(dialog.getByRole('status').filter({ hasText: 'Image could not be loaded.' })).toBeVisible();
  expect(displayRequests).toHaveLength(1);
  await dialog.getByRole('button', { name: 'Next' }).click();
  await expect(dialog.getByRole('img', { name: 'Abstract test artwork 2' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
});

test('selects responsive thumbnail candidates for standard and high-density displays', async ({ browser }) => {
  for (const density of [1, 2]) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: density });
    try {
      await page.goto('/gallery-check/synthetic/');
      const image = page.getByRole('region', { name: 'Mixed artwork' })
        .getByRole('link', { name: 'View Sample 2', exact: true }).locator('img');
      await expect(image).toHaveAttribute('srcset', '/gallery-check/sample-2-thumb-480.svg 480w, /gallery-check/sample-2-thumb-960.svg 960w');
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.currentSrc))
        .toMatch(density === 1 ? /-thumb-480\.svg$/ : /-thumb-960\.svg$/);
    } finally {
      await page.close();
    }
  }
});

test.describe('gallery without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('server-rendered images retain native links', async ({ page }) => {
    await page.goto('/gallery-check/synthetic/');
    const link = page.getByRole('region', { name: 'Combined collection' }).getByRole('link', { name: 'View Sample 1', exact: true });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/gallery-check/sample-1-display.svg');
    await expect(link.locator('img')).toBeVisible();
    await expect(link.locator('img')).toHaveCSS('opacity', '1');
    await link.click();
    await expect(page).toHaveURL('/gallery-check/sample-1-display.svg');
  });
});
