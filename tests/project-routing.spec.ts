import { expect, test } from '@playwright/test';

test('Home and Game project links support reload, history and modified clicks', async ({ page, context }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('link', { name: 'View Tigercat Simulator thumbnail', exact: true }).click();
  await expect(page).toHaveURL(/\/tigercat-simulator\/$/);
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Tigercat Forestry Simulator');
  await page.goBack();
  await expect(page).toHaveURL((url) => url.pathname === '/');
  await page.goForward();
  await expect(page).toHaveURL(/\/tigercat-simulator\/$/);

  await page.goto('/game/');
  const other = page.getByRole('link', { name: 'Other Solo-dev', exact: true });
  const opened = context.waitForEvent('page');
  await other.click({ modifiers: ['ControlOrMeta'] });
  const tab = await opened;
  await expect(tab).toHaveURL(/\/other\/$/);
  await tab.close();
  await expect(page).toHaveURL(/\/game\/$/);
  await other.click();
  await expect(page).toHaveURL(/\/other\/$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/game\/$/);
  await page.goForward();
  await expect(page).toHaveURL(/\/other\/$/);
});

test('the static Other alias redirects without JavaScript and keeps a native fallback', async ({ browser, request }) => {
  const response = await request.get('/copy-of-scotty/');
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toContain('rel="canonical" href="https://www.ianwang.info/other/"');
  expect(html).toContain('http-equiv="refresh" content="0;url=/other/"');
  expect(html).toContain('<a href="/other/">Continue to Other</a>');

  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/copy-of-scotty/');
    await expect(page).toHaveURL(/\/other\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('OTHER');
  } finally {
    await context.close();
  }
});
