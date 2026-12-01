import { expect, test } from '@playwright/test';

test('serves the approved logo and renders self-hosted font specimens', async ({ page }) => {
  const fonts = new Map<string, number>();
  const externalRequests: string[] = [];
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.route('**/*', async (route) => {
    if (new URL(route.request().url()).hostname !== '127.0.0.1') {
      externalRequests.push(route.request().url());
      await route.abort();
    } else {
      await route.continue();
    }
  });
  page.on('response', (response) => {
    if (response.request().resourceType() === 'font') {
      fonts.set(new URL(response.url()).pathname, response.status());
    }
  });

  await page.goto('/foundation-check/');
  await page.evaluate(() => document.fonts.ready);
  const logo = page.getByRole('img', { name: 'Ian Wang’s gold personal logo on black' });
  await expect(logo).toHaveAttribute('src', '/images/branding/personal-logo.png');
  expect(await logo.evaluate(async (image: HTMLImageElement) => {
    await image.decode();
    return [image.naturalWidth, image.naturalHeight, image.width, image.height];
  })).toEqual([338, 338, 79, 79]);

  const specimens = [
    ['.regular', 'Kelly Slab', '400', 'normal'],
    ['.synthetic', 'Kelly Slab', '700', 'italic'],
    ['.nav-sample', 'Mitr', '400', 'normal'],
    ['.body-sample:not(.bold, .italic)', 'Montserrat', '400', 'normal'],
    ['.bold', 'Montserrat', '700', 'normal'],
    ['.italic', 'Montserrat', '700', 'italic'],
  ];
  const session = await page.context().newCDPSession(page);
  await session.send('DOM.enable');
  await session.send('CSS.enable');
  const { root } = await session.send('DOM.getDocument');
  for (const [selector, family, weight, style] of specimens) {
    const specimen = page.locator(selector);
    expect(await specimen.evaluate((element) => {
      const css = getComputedStyle(element);
      return [css.fontFamily.split(',')[0].replaceAll('"', '').trim(), css.fontWeight, css.fontStyle];
    })).toEqual([family, weight, style]);
    const { nodeId } = await session.send('DOM.querySelector', { nodeId: root.nodeId, selector });
    const { fonts: rendered } = await session.send('CSS.getPlatformFontsForNode', { nodeId });
    expect(
      rendered.some((font) => font.isCustomFont && font.glyphCount > 0
        && (font.familyName === family || (family === 'Montserrat' && font.familyName === 'Montserrat Thin'))),
      `${selector}: ${JSON.stringify(rendered)}`,
    ).toBe(true);
  }

  for (const file of [
    'kelly-slab-regular-latin.woff2', 'mitr-regular-latin.woff2',
    'montserrat-normal-variable-latin.woff2', 'montserrat-normal-variable-latin-ext.woff2',
    'montserrat-bold-italic-latin.woff2',
  ]) {
    expect(fonts.get(`/fonts/${file}`)).toBe(200);
  }
  expect(externalRequests).toEqual([]);
  expect(errors).toEqual([]);
});
