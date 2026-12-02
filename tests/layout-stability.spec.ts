import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

for (const fonts of ['normal', 'delayed', 'unavailable'] as const) {
  test(`the narrow DreadArmilla title stays stable with ${fonts} fonts`, async ({ page }) => {
    let releaseFonts!: () => void;
    const fontGate = new Promise<void>((resolve) => { releaseFonts = resolve; });
    if (fonts !== 'normal') {
      await page.route('**/*.woff2', async (route) => {
        if (fonts === 'unavailable') return route.abort();
        await fontGate;
        await route.continue();
      });
    }
    await page.addInitScript(() => {
      const shifts: number[] = [];
      Reflect.set(window, 'startupLayoutShifts', shifts);
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as (PerformanceEntry & { hadRecentInput: boolean; value: number })[]) {
          if (!entry.hadRecentInput) shifts.push(entry.value);
        }
      }).observe({ type: 'layout-shift', buffered: true });
    });
    const title = page.getByRole('heading', { level: 1, name: 'DREADARMILLA' });
    const height = async () => (await title.boundingBox())!.height;
    let before: number | undefined;
    try {
      await page.goto('/dreadarmilla/', { waitUntil: 'domcontentloaded' });
      await expect(title).toBeVisible();
      if (fonts === 'delayed') {
        expect(await page.evaluate(() => document.fonts.status)).toBe('loading');
        before = await height();
      }
    } finally {
      releaseFonts();
    }
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
    });
    expect(await height()).toBeGreaterThan(150);
    if (before !== undefined) expect(await height()).toBeCloseTo(before, 1);
    const shifts = await page.evaluate(() => Reflect.get(window, 'startupLayoutShifts') as number[]);
    expect(shifts.reduce((total, value) => total + value, 0)).toBeLessThanOrEqual(0.1);
  });
}
