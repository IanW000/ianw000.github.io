import { expect, test } from '@playwright/test';

test('mixed media waits for explicit playback and stops on navigation and close', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await page.route('https://www.youtube-nocookie.com/**', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<title>Video fixture</title>' }));
  await page.goto('/gallery-check/media/');
  const trigger = page.getByRole('link', { name: 'View Sample 2' });
  await expect(page.locator('astro-island')).not.toHaveAttribute('ssr');
  await trigger.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading', { name: 'Sample 2' })).toBeVisible();
  expect(requests.some((url) => url.endsWith('.mp4'))).toBe(false);
  await dialog.getByRole('button', { name: 'Play Sample 2' }).click();
  await expect(dialog.locator('video')).toHaveCount(1);
  await expect.poll(() => requests.some((url) => url.endsWith('.mp4'))).toBe(true);
  await dialog.getByRole('button', { name: 'Next' }).click();
  await expect(dialog.locator('video, iframe')).toHaveCount(0);
  expect(requests.some((url) => url.includes('youtube'))).toBe(false);
  await dialog.getByRole('button', { name: 'Play Sample 3' }).click();
  await expect(dialog.locator('iframe')).toHaveAttribute('src', /testVideo01.*start=12/);
  await expect(dialog.getByRole('button', { name: /^(Play|Pause|Resume|Stop)/ })).toHaveCount(0);
  await expect(dialog.getByRole('link')).toHaveCount(0);
  await dialog.getByRole('button', { name: 'Close' }).click();
  await expect(dialog.locator('video, iframe')).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('failed MP4 can be retried without leaving the gallery', async ({ page }) => {
  await page.route('**/videos/home-hero.mp4', (route) => route.abort());
  await page.goto('/gallery-check/media/');
  await expect(page.locator('astro-island')).not.toHaveAttribute('ssr');
  await page.getByRole('link', { name: 'View Sample 2' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Play Sample 2' }).click();
  await expect(dialog.getByText('Video could not be loaded.')).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Retry Sample 2' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
});
