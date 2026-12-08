import { expect, test } from '@playwright/test';
const routes = [
  { path: '/', title: 'Ian Wang | Game Developer & Software Developer', description: "Explore Ian Wang's portfolio of game development, software development, industrial simulation, technical art, and interactive experiences using Unity, Unreal Engine, C#, and C++.", islands: 1 },
  {
    path: '/foundation-check/',
    title: 'Foundation route check',
    description: 'Technical preview of the portfolio design system.',
    islands: 0,
  },
];

test('both routes share accessible document defaults and preserve island counts', async ({ page }) => {
  for (const route of routes) {
    await page.goto(route.path);
    await expect(page).toHaveTitle(route.title);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('meta[charset]')).toHaveAttribute('charset', 'utf-8');
    await expect(page.locator('meta[name="viewport"]')).toHaveAttribute('content', 'width=device-width, initial-scale=1');
    const descriptions = page.locator('meta[name="description"]');
    if (route.description) {
      await expect(descriptions).toHaveCount(1);
      await expect(descriptions).toHaveAttribute('content', route.description);
    } else {
      await expect(descriptions).toHaveCount(0);
    }
    await expect(page.getByRole('main')).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('astro-island')).toHaveCount(route.islands);
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(1, 1, 39)');
    await expect(page.locator('body')).toHaveCSS('color', 'rgb(246, 243, 237)');
    await expect(page.locator('body')).toHaveCSS('font-family', /^Montserrat,/);
    expect(await page.evaluate(() => document.doctype?.name)).toBe('html');
    const fontFamilies = await page.evaluate(() => Array.from(document.styleSheets)
      .flatMap((sheet) => Array.from(sheet.cssRules))
      .filter((rule): rule is CSSFontFaceRule => rule instanceof CSSFontFaceRule)
      .map((rule) => rule.style.getPropertyValue('font-family').replace(/['"]/g, '')));
    const sharedFaces = ['Kelly Slab', 'Kelly Slab', 'Mitr', 'Mitr', ...Array(4).fill('Montserrat')];
    const expectedFaces = route.path === '/' ? [...sharedFaces, 'Portfolio Display'] : sharedFaces;
    expect(fontFamilies.sort()).toEqual(expectedFaces.sort());
  }
});

test('measured tokens and the scoped override resolve on the built page', async ({ page }) => {
  await page.goto('/foundation-check/');
  const tokens = {
    '--color-surface': '#010127',
    '--color-accent': '#fa4ed0',
    '--color-text': '#f6f3ed',
    '--color-divider': '#f6f3ed',
    '--color-nav-text': '#fff',
    '--font-display': 'Kelly Slab, Georgia, serif',
    '--font-nav': 'Mitr, system-ui, sans-serif',
    '--font-body': 'Montserrat, system-ui, sans-serif',
    '--desktop-gutter': '40px',
    '--header-height': '109px',
    '--logo-size': '79px',
    '--logo-radius': '10px',
    '--nav-font-size': '16px',
    '--nav-line-height': '37px',
    '--nav-rule-width': '1px',
  };
  expect(await page.evaluate((names) => {
    const style = getComputedStyle(document.documentElement);
    return Object.fromEntries(names.map((name) => [name, style.getPropertyValue(name).trim().replace(/['"]/g, '')]));
  }, Object.keys(tokens))).toEqual(tokens);
  expect(await page.evaluate(() => {
    const probe = document.createElement('span');
    document.body.append(probe);
    return ['--header-transition', '--nav-color-transition'].map((name) => {
      probe.style.transition = `color var(${name})`;
      const css = getComputedStyle(probe);
      return [css.transitionDuration, css.transitionTimingFunction];
    });
  })).toEqual([['0.3s', 'ease'], ['0.4s', 'ease']]);

  const alternate = page.getByRole('region', { name: 'Local surface and text override' });
  await page.addStyleTag({ content: ':root { --color-surface: #010127; --color-text: #f6f3ed; }' });
  expect(await alternate.evaluate((element) => {
    const css = getComputedStyle(element);
    return ['--color-surface', '--color-text'].map((name) => css.getPropertyValue(name).trim());
  })).toEqual(['#f6f3ed', '#010127']);
  await expect(alternate).toHaveCSS('background-color', 'rgb(246, 243, 237)');
  await expect(alternate.getByRole('heading')).toHaveCSS('color', 'rgb(1, 1, 39)');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(1, 1, 39)');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCSS('color', 'rgb(246, 243, 237)');
});

test('keyboard focus is visible and preview motion respects user preferences', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/foundation-check/');
  const returnLink = page.getByRole('link', { name: 'Return to the foundation' });
  const sample = page.getByRole('link', { name: 'Back to the palette' });
  const headerLinks = await page.getByRole('banner').getByRole('link').count();
  for (let index = 0; index <= headerLinks; index++) await page.keyboard.press('Tab');
  await expect(returnLink).toBeFocused();
  await expect(returnLink).toHaveCSS('outline-color', 'rgb(250, 78, 208)');
  await page.keyboard.press('Tab');
  await expect(sample).toBeFocused();
  await expect(sample).toHaveCSS('outline-style', 'solid');
  await expect(sample).toHaveCSS('outline-width', '2px');
  await expect(sample).toHaveCSS('outline-offset', '3px');
  await expect(sample).toHaveCSS('outline-color', 'rgb(1, 1, 39)');
  await expect(sample).toHaveCSS('transition-duration', '0.4s');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(sample).toHaveCSS('transition-duration', '0s');
});

const viewports = [
  [1920, 1080], [1440, 900], [1280, 720], [1024, 768], [768, 1024], [390, 844], [360, 800],
];

for (const [width, height] of viewports) {
  test(`both routes fit ${width} × ${height} without clipping`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const { path } of routes) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const geometry = await page.evaluate(() => {
        const viewport = document.documentElement.clientWidth;
        const elements = document.querySelectorAll('main, main h1, main a, main button, .palette, .swatch, .logo, .display, .nav-sample, .body-sample, .alternate, .reading-sample');
        const outOfBounds: string[] = [];
        for (const element of elements) {
          const range = document.createRange();
          range.selectNodeContents(element);
          const rects = [element.getBoundingClientRect(), ...range.getClientRects()];
          if (rects.some((rect) => rect.left < -1 || rect.right > viewport + 1)) {
            outOfBounds.push(element.className || element.tagName);
          }
        }
        return {
          viewport,
          documentWidth: document.documentElement.scrollWidth,
          bodyWidth: document.body.scrollWidth,
          outOfBounds,
        };
      });
      expect(geometry, path).toEqual({ viewport: width, documentWidth: width, bodyWidth: width, outOfBounds: [] });
    }
    if (width >= 1440) await expect(page.locator('.synthetic')).toHaveCSS('font-size', '155px');
  });
}
