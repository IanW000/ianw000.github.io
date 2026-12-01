import { expect, test } from '@playwright/test';

test('hydrates the counter and navigates without browser errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });

  expect((await page.goto('/foundation-state-check/'))?.ok()).toBe(true);
  await expect(page.getByRole('heading', { name: 'Portfolio foundation' })).toBeVisible();
  await expect(page.getByText('Static React rendering is available.')).toBeVisible();

  await expect(page.locator('astro-island')).not.toHaveAttribute('ssr', '');
  await page.getByRole('button', { name: 'Count: 0' }).click();
  await expect(page.getByRole('button', { name: 'Count: 1' })).toBeVisible();

  await page.getByRole('link', { name: 'Open the foundation check' }).click();
  await expect(page).toHaveURL('/foundation-check/');
  await expect(page.getByRole('heading', { name: 'Foundation route check' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('serves the nested URL directly and on refresh', async ({ page }) => {
  expect((await page.goto('/foundation-check'))?.ok()).toBe(true);
  const heading = page.getByRole('heading', { name: 'Foundation route check' });
  await expect(heading).toBeVisible();
  expect((await page.reload())?.ok()).toBe(true);
  await expect(heading).toBeVisible();
});

test.describe('static HTML with JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false });

  test('renders Astro and React content and follows a regular link', async ({ page }) => {
    expect((await page.goto('/foundation-state-check/'))?.ok()).toBe(true);
    await expect(page.getByRole('heading', { name: 'Portfolio foundation' })).toBeVisible();
    await expect(page.getByText('Static React rendering is available.')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Count: 0' })).toBeVisible();
    await page.getByRole('link', { name: 'Open the foundation check' }).click();
    await expect(page.getByRole('heading', { name: 'Foundation route check' })).toBeVisible();
  });
});
