import { expect, test } from '@playwright/test';

const route = '/gallery-check/synthetic/';

test('lightbox fades in place and synchronizes rapid navigation with the title', async ({ page }) => {
  await page.goto(route);
  await page.addStyleTag({ content: '[role="dialog"] { --lightbox-crossfade-duration: 800ms }' });
  const release = Promise.withResolvers<void>();
  await page.route('**/sample-2-display.svg', async (route) => {
    await release.promise;
    await route.continue();
  });
  const region = page.getByRole('region', { name: 'Mixed artwork' });
  await expect(region.locator('xpath=..')).not.toHaveAttribute('ssr');
  await region.getByRole('link', { name: 'View Sample 1', exact: true }).click();
  const dialog = page.getByRole('dialog');
  const outgoing = dialog.locator('img[alt="Abstract test artwork 1"]');
  const settled = dialog.locator('[data-lightbox-frame="settled"]');
  const pending = dialog.locator('[data-lightbox-frame="pending"]');
  const crossfade = dialog.locator('[data-lightbox-frame="incoming"]');
  await expect(outgoing).toHaveCSS('opacity', '1');
  const initial = await outgoing.boundingBox();
  await dialog.getByRole('button', { name: 'Next' }).click();
  try {
    await expect(pending).toHaveCSS('opacity', '0');
    await expect(settled).toHaveCSS('opacity', '1');
    await expect(dialog.getByRole('heading', { name: 'Sample 1' })).toBeVisible();
  } finally {
    release.resolve();
  }
  await expect.poll(() => crossfade.evaluate((node) => {
    const opacity = Number(getComputedStyle(node).opacity);
    return opacity > 0.05 && opacity < 0.95;
  })).toBe(true);
  await expect(crossfade.locator('img')).toHaveAttribute('alt', 'Abstract test artwork 2');
  await expect(settled).toHaveCSS('opacity', '1');
  await expect(crossfade).toHaveCSS('background-color', 'rgb(1, 1, 39)');
  await expect(crossfade).toHaveCSS('transform', 'none');
  expect(await outgoing.boundingBox()).toEqual(initial);
  await expect(dialog.getByRole('heading', { name: 'Sample 2' })).toBeVisible();
  await page.keyboard.press('ArrowRight');
  // Separate user inputs by a browser paint while keeping both inside the outgoing fade.
  await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  await page.keyboard.press('ArrowRight');
  const incoming = dialog.getByRole('img', { name: 'Abstract test artwork 4' });
  await expect(incoming).toBeVisible();
  await expect(dialog.getByRole('heading', { name: 'Sample 4' })).toBeVisible();
  await expect(settled.locator('img')).toHaveAttribute('alt', 'Abstract test artwork 4');
  await expect(dialog.locator('[data-lightbox-frame]')).toHaveCount(1);
  await expect(outgoing).toHaveCount(0);
});

test('crossfades transparent portrait and wide artwork and recovers from a failed incoming image', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/gallery-check/');
  const region = page.getByRole('region', { name: 'Mixed artwork' });
  await expect(region.locator('xpath=..')).not.toHaveAttribute('ssr');
  const display = await region.getByRole('link', { name: 'View Procedural Modern Art' }).getAttribute('href');
  await page.route(`**${display}`, (route) => route.abort());
  await region.getByRole('link', { name: 'View Gradient Mesh Pepper' }).click();
  const dialog = page.getByRole('dialog');
  const settled = dialog.locator('[data-lightbox-frame="settled"]');
  await expect.poll(() => settled.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  const transitions = await dialog.evaluateHandle((viewer) => {
    function bounds(image: Element) {
      const { x, y, width, height } = image.getBoundingClientRect();
      return { x, y, width, height };
    }
    const frames: { alt: string; outgoing: ReturnType<typeof bounds>; incoming: ReturnType<typeof bounds> }[] = [];
    // Capture both rectangles in the same frame, even if browser automation misses the short fade.
    new MutationObserver(() => {
      const outgoing = viewer.querySelector('[data-lightbox-frame="settled"] img');
      const incoming = viewer.querySelector<HTMLImageElement>('[data-lightbox-frame="incoming"] img');
      if (!outgoing || !incoming || frames.at(-1)?.alt === incoming.alt) return;
      frames.push({ alt: incoming.alt, outgoing: bounds(outgoing), incoming: bounds(incoming) });
    }).observe(viewer, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-lightbox-frame'] });
    return frames;
  });
  await page.keyboard.press('ArrowRight');
  await expect(settled.locator('img')).toHaveAttribute('alt', /Cairdrop/);
  const [first] = await transitions.jsonValue();
  expect(first?.alt).toMatch(/Cairdrop/);
  const { outgoing: portrait, incoming: wide } = first;
  expect(portrait.height).toBeGreaterThan(portrait.width);
  expect(wide.width).toBeGreaterThan(wide.height);
  expect(wide.x + wide.width / 2).toBeCloseTo(portrait.x + portrait.width / 2, 0);
  expect(wide.y + wide.height / 2).toBeCloseTo(portrait.y + portrait.height / 2, 0);
  await page.keyboard.press('ArrowLeft');
  await expect(settled.locator('img')).toHaveAttribute('alt', /bell pepper/);
  expect((await transitions.jsonValue())[1]?.alt).toMatch(/bell pepper/);
  await transitions.dispose();
  for (let step = 0; step < 3; step++) {
    await page.keyboard.press('ArrowRight');
    await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  }
  await expect(dialog.getByRole('heading', { name: 'Procedural Modern Art' })).toBeVisible();
  await expect(settled.getByRole('status')).toHaveText('Image could not be loaded.');
  await page.keyboard.press('ArrowLeft');
  await expect(dialog.getByRole('heading', { name: 'Photography' })).toBeVisible();
  await expect(settled.locator('img')).toHaveAttribute('alt', /Railway tracks/);
  await expect(dialog.locator('[data-lightbox-frame]')).toHaveCount(1);
});

test('superseded loading slides cannot replace the latest settled slide', async ({ page }) => {
  const release = Promise.withResolvers<void>();
  await page.route('**/sample-2-display.svg', async (route) => {
    await release.promise;
    await route.continue();
  });
  try {
    await page.goto(route);
    const region = page.getByRole('region', { name: 'Mixed artwork' });
    await expect(region.locator('xpath=..')).not.toHaveAttribute('ssr');
    await region.getByRole('link', { name: 'View Sample 1', exact: true }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('button', { name: 'Next' }).click();
    await expect(dialog.locator('[data-lightbox-frame="pending"] img')).toHaveAttribute('alt', 'Abstract test artwork 2');
    await page.keyboard.press('ArrowRight');
    await expect(dialog.locator('[data-lightbox-frame="settled"] img')).toHaveAttribute('alt', 'Abstract test artwork 3');
    release.resolve();
    await expect(dialog.getByRole('heading', { name: 'Sample 3' })).toBeVisible();
    await expect(dialog.locator('[data-lightbox-frame]')).toHaveCount(1);
    await expect(dialog.locator('img[alt="Abstract test artwork 2"]')).toHaveCount(0);
  } finally {
    release.resolve();
  }
});

test('artwork replays its entry fade and resets only after complete exit', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto(route);
  const region = page.getByRole('region', { name: 'Mixed artwork' });
  await expect(region.locator('xpath=..')).not.toHaveAttribute('ssr');
  const link = region.getByRole('link', { name: 'View Sample 1', exact: true });
  const image = link.locator('img');
  await expect(link).toHaveAttribute('data-gallery-reveal', 'visible');
  const placeAt = (top: number) => link.evaluate((node, target) => {
    window.scrollBy(0, node.getBoundingClientRect().top - target);
  }, top);
  await placeAt(-40);
  await expect(image).toHaveCSS('opacity', '1');
  await expect(link).toHaveAttribute('data-gallery-reveal', 'visible');
  await placeAt(-600);
  await expect(link).toHaveAttribute('data-gallery-reveal', 'waiting');
  await expect(image).toHaveCSS('opacity', '0');
  await expect(image).toHaveCSS('animation-name', 'none');
  await placeAt(-40);
  await expect(link).toHaveAttribute('data-gallery-reveal', 'entering');
  await expect.poll(async () => Number(await image.evaluate((node) => getComputedStyle(node).opacity))).toBeLessThan(1);
  await expect(image).toHaveCSS('opacity', '1');
  await placeAt(-600);
  await expect(link).toHaveAttribute('data-gallery-reveal', 'waiting');
  await placeAt(-40);
  await expect(link).toHaveAttribute('data-gallery-reveal', 'entering');
  await expect.poll(async () => Number(await image.evaluate((node) => getComputedStyle(node).opacity))).toBeLessThan(1);
  await link.evaluate((node: HTMLAnchorElement) => node.focus({ preventScroll: true }));
  await expect(image).toHaveCSS('opacity', '1');
});

test('reduced motion bypasses both gallery and lightbox animations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(route);
  const region = page.getByRole('region', { name: 'Mixed artwork' });
  await expect(region.locator('xpath=..')).not.toHaveAttribute('ssr');
  const link = region.getByRole('link', { name: 'View Sample 1', exact: true });
  await expect(link.locator('img')).toHaveCSS('animation-name', 'none');
  await link.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.locator('[data-lightbox-frame]')).toHaveCSS('animation-name', 'none');
  await page.keyboard.press('ArrowRight');
  await expect(dialog.getByRole('heading', { name: 'Sample 2' })).toBeVisible();
  await expect(dialog.getByRole('img', { name: 'Abstract test artwork 2' })).toBeVisible();
});
