import { expect, test } from '@playwright/test';
import { projects, projectNeighbors } from '../src/data/projects/registry';

const sideProjects = [
  { id: 'dreadarmilla', role: 'Solo-dev', count: 13, videos: ['rk_W1LkyN-Y', 'Ox38NjEjYQs'], link: 'https://ian8585.itch.io/dreadarmilla' },
  { id: 'neon-break', role: 'UI Artist, UI Programmer', count: 10, videos: ['aTfgXNHmhX8'], link: 'https://avanic-insanity.itch.io/neon-break' },
  { id: 'dummy-insomnia', role: 'UI Artist, UI Programmer, Environment Artist', count: 7, videos: ['Q2oCWBzJa80'], link: 'https://avanic-insanity.itch.io/dummy-insomnia' },
  { id: 'toy-mania', role: 'UI Artist, UI Programmer, 2D Artist', count: 5, videos: ['rDxqJJxJcxc'], link: 'https://avanic-insanity.itch.io/toy-mania' },
  { id: 'traffic-jam', role: 'Lead Programmer, Director', count: 7, videos: ['qYtz482rUQ4', 'dRedzKVfGTg'], link: 'https://ian8585.itch.io/traffic-jam' },
  { id: 'yell-out-for-survival', role: 'Director, Lead Programmer, Level Designer, Environment Artist, UI Artist', count: 7, videos: ['fqcF2I2a-cc'], link: 'https://ian8585.itch.io/yell-out-for-survivial' },
] as const;

for (const project of sideProjects) {
  test(`${project.id} renders the audited project, artwork and offset-free gameplay`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const externalRequests: string[] = [];
    await page.route('https://www.youtube-nocookie.com/**', (route) => {
      externalRequests.push(route.request().url());
      return route.fulfill({ body: 'Player fixture' });
    });
    await page.goto(`/${project.id}/`);
    await expect(page.locator('main h1')).toHaveText(project.id.replaceAll('-', ' ').toUpperCase());
    await expect(page.getByText(project.role, { exact: true })).toHaveCSS('color', 'rgb(204, 204, 204)');
    await expect(page.getByRole('link', { name: project.link, exact: true })).toHaveAttribute('href', project.link);
    const gallery = page.getByRole('region', { name: 'Project screenshots' });
    await expect(gallery.locator('[data-gallery-item]')).toHaveCount(project.count);
    const stages = page.locator('.project-video-gallery');
    await expect(stages).toHaveCount(project.videos.length);
    await stages.first().scrollIntoViewIfNeeded();
    await expect(stages.first().getByRole('button', { name: /^Play / })).toBeVisible();
    expect(externalRequests).toEqual([]);
    for (const [index, video] of project.videos.entries()) {
      const stage = stages.nth(index);
      const geometry = await stage.locator('.project-video-stage').boundingBox();
      await stage.getByRole('button', { name: /^Play / }).click();
      await expect(page.locator('iframe')).toHaveCount(1);
      await expect(page.locator('iframe')).toHaveAttribute('src', `https://www.youtube-nocookie.com/embed/${video}?autoplay=1&playsinline=1`);
      await expect(page.locator('iframe')).toBeFocused();
      await expect(stage.getByRole('button')).toHaveCount(0);
      await expect(stage.getByRole('link')).toHaveCount(0);
      expect(await stage.locator('.project-video-stage').boundingBox()).toMatchObject({
        width: geometry?.width,
        height: geometry?.height,
      });
      expect(await stage.locator('iframe').evaluate((frame) => {
        const { x, y, width, height } = frame.getBoundingClientRect();
        return document.elementFromPoint(x + width / 2, y + height / 2) === frame;
      })).toBe(true);
    }
    const { previous, next } = projectNeighbors(project.id);
    await expect(page.getByRole('link', { name: `Previous Game: ${previous[1]}` })).toHaveAttribute('href', `/${previous[0]}/`);
    await expect(page.getByRole('link', { name: `Next Game: ${next[1]}` })).toHaveAttribute('href', `/${next[0]}/`);
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  });
}

test('all ten detail pages expose local reciprocal navigation in native HTML', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    for (const [id, name] of projects) {
      const response = await page.goto(`/${id}/`);
      expect(response?.ok(), id).toBe(true);
      await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'GAME', exact: true }))
        .toHaveAttribute('aria-current', 'page');
      const previous = page.getByRole('link', { name: /^Previous Game:/ });
      const next = page.getByRole('link', { name: /^Next Game:/ });
      await expect(previous).toHaveAttribute('href', `/${projectNeighbors(id).previous[0]}/`);
      await expect(previous.locator('[data-directional-arrow]')).toHaveCount(1);
      await expect(next.locator('[data-directional-arrow]')).toHaveCount(1);
      const destination = await next.getAttribute('href');
      expect(destination, id).toBe(`/${projectNeighbors(id).next[0]}/`);
      await next.click();
      await expect(page.getByRole('link', { name: `Previous Game: ${name}` })).toHaveAttribute('href', `/${id}/`);
    }
    for (const { id, videos } of sideProjects) {
      await page.goto(`/${id}/`);
      const links = page.locator('.project-video-gallery a');
      expect(await links.evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href'))))
        .toEqual(videos.map((video) => `https://www.youtube.com/watch?v=${video}`));
    }
  } finally {
    await context.close();
  }
});

test('DreadArmilla keeps the audited phase numbering and opens silent animated artwork as an image', async ({ page }) => {
  await page.goto('/dreadarmilla/');
  const phases = page.locator('.project-done-list');
  await expect(phases).toHaveCount(3);
  await expect(phases.locator('li')).toHaveCount(77);
  await expect(phases.nth(1).locator('li[value="15"]')).toHaveCount(2);
  await expect(phases.nth(1).locator('li[value="16"]')).toHaveCount(2);
  await expect(phases.nth(2).locator('li[value="14"]')).toHaveCount(0);
  const tile = page.getByRole('link', { name: 'View DreadArmilla Battle Gif', exact: true });
  await tile.scrollIntoViewIfNeeded();
  const playing = (root: typeof tile) => root.locator('video').evaluate((video: HTMLVideoElement) =>
    video.currentTime > 0 && !video.paused && video.loop && video.muted && !video.controls);
  await expect.poll(() => playing(tile)).toBe(true);
  await tile.click();
  const viewer = page.getByRole('dialog');
  await expect(viewer.getByText('DreadArmilla Battle Gif', { exact: true })).toBeVisible();
  await expect.poll(() => playing(viewer)).toBe(true);
  await expect(viewer.getByRole('button', { name: /play|pause|stop/i })).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(tile).toBeFocused();
});
