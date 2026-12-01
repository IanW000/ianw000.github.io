import { expect, test } from '@playwright/test';

const widths = [[1920, 1080], [1440, 900], [1280, 720], [1024, 768]];
const aspectRatios = [1537 / 2048, 2048 / 906, 795 / 1200, 1, 1732 / 842,
  1954 / 1068, 2048 / 1365, 1908 / 1040, 1418 / 796, 2048 / 1280];

for (const [width, height] of widths) {
  test(`approved artwork reflows and stays contained at ${width} × ${height}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    await page.setViewportSize({ width, height });
    await page.goto('/gallery-check/');
    const region = page.getByRole('region', { name: 'Combined collection' });
    await region.scrollIntoViewIfNeeded();
    await expect(region.locator('xpath=..')).not.toHaveAttribute('ssr');
    const links = region.getByRole('link');
    await expect(links).toHaveCount(10);
    const rows = region.locator('[data-gallery-row]:visible');
    const composition = () => rows.evaluateAll((elements) => elements.map((row) =>
      [...row.querySelectorAll<HTMLAnchorElement>('a')].map((link) => {
        const image = link.querySelector('img')!;
        const rect = image.getBoundingClientRect();
        return { id: link.dataset.galleryItem, height: rect.height, ratio: rect.width / rect.height };
      }),
    ));
    const initial = await composition();
    expect(initial.length).toBeGreaterThan(1);
    let imageIndex = 0;
    for (const row of initial) {
      for (const image of row) {
        expect(Math.abs(image.height - row[0].height)).toBeLessThanOrEqual(1);
        expect(Math.abs(image.ratio - aspectRatios[imageIndex++])).toBeLessThan(0.02);
      }
    }
    await region.evaluate((element: HTMLElement) => { element.style.width = 'min(100%, 620px)'; });
    await expect.poll(async () => (await composition()).map((row) => row.length)).not.toEqual(initial.map((row) => row.length));
    expect((await composition()).flat().map(({ id }) => id)).toEqual(initial.flat().map(({ id }) => id));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);

    const trigger = links.first();
    const alternatives = await links.locator('img').evaluateAll((images) => images.map((image) => (image as HTMLImageElement).alt));
    await trigger.evaluate((element) => window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY - 40));
    await trigger.scrollIntoViewIfNeeded();
    const scroll = await page.evaluate(() => scrollY);
    expect(scroll).toBeGreaterThan(0);
    await trigger.click();
    const dialog = page.getByRole('dialog');
    await expect(page.locator('main')).toHaveAttribute('inert', '');
    for (const key of ['Tab', 'Shift+Tab']) {
      for (let cycle = 0; cycle < 5; cycle++) {
        await page.keyboard.press(key);
        expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true);
      }
    }
    const panel = dialog.getByRole('complementary');
    const panelBounds = await panel.boundingBox();
    expect(panelBounds?.x).toBeCloseTo(width * 0.7, 0);
    const imageArea = dialog.locator('[data-lightbox-image-area]');
    const imageAreaBounds = (await imageArea.boundingBox())!;
    const gutter = Math.min(72, width * 0.07);
    expect(imageAreaBounds.x).toBeCloseTo(gutter, 0);
    expect(imageAreaBounds.width).toBeCloseTo(width * 0.7 - gutter * 2, 0);
    const previous = (await dialog.getByRole('button', { name: 'Previous' }).boundingBox())!;
    const next = (await dialog.getByRole('button', { name: 'Next' }).boundingBox())!;
    expect(previous.x + previous.width).toBeLessThan(imageAreaBounds.x);
    expect(next.x).toBeGreaterThan(imageAreaBounds.x + imageAreaBounds.width);
    for (let index = 0; index < 10; index++) {
      const alt = alternatives[index];
      expect(alt).toBeTruthy();
      const image = dialog.getByRole('img', { name: alt, exact: true });
      await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth)).toBeGreaterThan(0);
      await expect.poll(() => image.evaluate((node: HTMLImageElement) => {
        const rect = node.getBoundingClientRect();
        const area = node.closest('[data-lightbox-image-area]')!.getBoundingClientRect();
        return rect.left >= area.left - 1 && rect.top >= -1 && rect.right <= area.right + 1
          && rect.bottom <= innerHeight + 1
          && Math.abs(rect.width / rect.height - node.naturalWidth / node.naturalHeight) < 0.02;
      })).toBe(true);
      expect(await panel.boundingBox()).toEqual(panelBounds);
      await expect(panel.locator('p')).toHaveCount(0);
      if (index < 9) await page.keyboard.press('ArrowRight');
    }
    await expect(dialog.getByRole('button', { name: 'Next' })).toBeDisabled();
    expect(await imageArea.boundingBox()).toEqual(imageAreaBounds);
    expect(await dialog.getByRole('button', { name: 'Previous' }).boundingBox()).toEqual(previous);
    expect(await dialog.getByRole('button', { name: 'Next' }).boundingBox()).toEqual(next);
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
    expect(await page.evaluate(() => scrollY)).toBe(scroll);
    expect(errors).toEqual([]);
  });
}
