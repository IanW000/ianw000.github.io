import { expect, test } from '@playwright/test';
import { projects, projectNeighbors, scottyOfficial } from '../src/data/projects/registry';
import { mediaTitle } from '../src/components/gallery/mediaTitle';

test('project registry wraps and preserves reciprocal neighbors', () => {
  expect(new Set(projects.map(([id]) => id)).size).toBe(10);
  expect(projectNeighbors('other').previous[0]).toBe('yell-out-for-survival');
  expect(projectNeighbors('other').next[0]).toBe('tigercat-simulator');
  for (const [id] of projects) expect(projectNeighbors(projectNeighbors(id).next[0]).previous[0]).toBe(id);
  expect(scottyOfficial).toBe('https://www.scotty.game/');
});

test('media titles strip only recognized trailing extensions', () => {
  expect([
    'Neon Flash Attack.gif', 'DreadArmilla Level 2.PNG', 'Gameplay Demo.mp4',
    'Demo v1.3.mp4', 'Concept. Detail.webp', 'Specimen.JpEg',
    'Demo v1.2', 'Episode 3.final', 'C++ example.txt', 'Map.png – daytime',
  ].map(mediaTitle)).toEqual([
    'Neon Flash Attack', 'DreadArmilla Level 2', 'Gameplay Demo',
    'Demo v1.3', 'Concept. Detail', 'Specimen',
    'Demo v1.2', 'Episode 3.final', 'C++ example.txt', 'Map.png – daytime',
  ]);
});

test('Other renders its corrected repository, canonical alias, and exclusive offset-free playback', async ({ page, request }) => {
  const alias = await request.get('/copy-of-scotty/');
  expect(await alias.text()).toContain('https://www.ianwang.info/other/');
  expect(await alias.text()).toContain('href="/other/"');
  await page.route('https://www.youtube-nocookie.com/**', (route) => route.fulfill({ body: 'fixture' }));
  await page.goto('/other/');
  const name = 'https://github.com/IanW000/UbisoftNEXT2023';
  await expect(page.getByRole('link', { name })).toHaveAttribute('href', name);
  expect(await page.getByRole('heading', { level: 2 }).allTextContents()).toEqual([
    'C++ Bomberman-like Game', 'UE4 Local Multiplayer Pong-like Game',
    'Unity VR Injecton Simulator', 'Unity 2D Open-ended Puzzle Game',
  ]);
  expect(await page.locator('main a[href^="https://github.com/"]').evaluateAll((links) =>
    links.map((link) => link.getAttribute('href')))).toEqual([
      name, 'https://github.com/IanW000/UE4MultiplayerGamePong-',
      'https://github.com/IanW000/UnityVRInjectionSimulator', 'https://github.com/IanW000/UnityOpenEndedKidGame',
    ]);
  const demos = page.locator('.project-video-gallery');
  await demos.first().scrollIntoViewIfNeeded();
  await demos.first().getByRole('button', { name: /^Play/ }).click();
  await expect(page.locator('iframe')).toHaveCount(1);
  await demos.nth(1).scrollIntoViewIfNeeded();
  await demos.nth(1).getByRole('button', { name: /^Play/ }).click();
  await expect(page.locator('iframe')).toHaveCount(1);
  await expect(page.locator('iframe')).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/B54pHLkNOaY?autoplay=1&playsinline=1');
  await expect(demos.nth(1).getByRole('button')).toHaveCount(0);
  await expect(demos.nth(1).getByRole('link')).toHaveCount(0);
});

test('Neon Flash preserves ordered tasks and bounded eight-video overlay lifecycle', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const requests: string[] = [];
  await page.route('https://www.youtube-nocookie.com/**', (route) => {
    requests.push(route.request().url());
    return route.fulfill({ body: 'fixture' });
  });
  await page.goto('/neon-flash/');
  const tasks = page.locator('.project-done-list');
  await expect(tasks.locator('li')).toHaveCount(56);
  await expect(tasks.locator('li').first()).toHaveText('Setup Project (GDD, Github, Plug-ins)');
  await expect(tasks.locator('li').last()).toHaveText('Added root motion jump');
  await expect(tasks).toHaveCSS('column-count', '2');
  const videos = page.getByRole('region', { name: 'Gameplay videos' });
  await videos.scrollIntoViewIfNeeded();
  await expect(videos.locator('.project-video-rail button')).toHaveCount(8);
  expect(requests).toEqual([]);
  const previous = videos.getByRole('button', { name: 'Previous video' });
  const next = videos.getByRole('button', { name: 'Next video' });
  await expect(previous).toHaveText('');
  await expect(next).toHaveText('');
  await expect(previous).toHaveCSS('position', 'absolute');
  await expect(videos.getByRole('link')).toHaveCount(0);
  await expect(videos.getByRole('button', { name: /fullscreen/i })).toHaveCount(0);
  await expect(previous).toBeDisabled();
  await next.click();
  await expect(videos.locator('[aria-pressed="true"]')).toHaveAccessibleName(/7th Demo/);
  await videos.locator('.project-video-rail').getByRole('button', { name: /5th Demo/ }).click();
  const play = videos.getByRole('button', { name: /^Play .*5th Demo/ });
  await expect(play).toHaveText('');
  await expect(play).toHaveCSS('border-radius', '50%');
  await play.click();
  await expect(page.locator('iframe')).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/BA-5tbcLYWc?autoplay=1&playsinline=1');
  await expect(page.locator('iframe')).toHaveAttribute('allowfullscreen', '');
  await expect(videos.locator('.project-video-stage').getByRole('button')).toHaveCount(2);
  await expect(videos.getByRole('link')).toHaveCount(0);
  await next.press('Enter');
  await expect(page.locator('iframe')).toHaveCount(0);
  await expect(next).toBeFocused();
  await expect(videos.locator('[aria-pressed="true"]')).toHaveAccessibleName(/4th Demo/);
  await videos.locator('.project-video-rail button').last().click();
  await expect(next).toBeDisabled();
  await expect(previous).toBeEnabled();
  for (const url of requests) expect(new URL(url).searchParams.has('start') || new URL(url).searchParams.has('t')).toBe(false);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(tasks).toHaveCSS('column-count', '1');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test('native project video links are available without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/gallery-check/project-video/');
    await expect(page.getByRole('link', { name: /2nd Demo.*YouTube/ })).toHaveAttribute('href', 'https://www.youtube.com/watch?v=W_xDH9f73EM');
    await expect(page.locator('iframe')).toHaveCount(0);
  } finally {
    await context.close();
  }
});

test('Tigercat professional carousel shows adjacent photos and opens the shared viewer', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/tigercat-simulator/');
  const gallery = page.getByRole('region', { name: 'Project screenshots' });
  await gallery.scrollIntoViewIfNeeded();
  await expect(gallery.locator('xpath=..')).not.toHaveAttribute('ssr');
  await expect(gallery.getByRole('link', { name: 'View My last day at Tigercat' })).toBeInViewport();
  await expect(gallery.getByRole('link', { name: 'View My name tags and badges' })).toBeInViewport();
  const track = gallery.locator('[data-professional-carousel]');
  const position = () => track.evaluate((element) => element.scrollLeft);
  const initial = await position();
  await expect(track).toHaveCSS('scrollbar-width', 'none');
  await page.waitForTimeout(400);
  expect(await position()).toBe(initial);
  await gallery.getByRole('button', { name: 'Next screenshots' }).click();
  expect(await position()).not.toBe(initial);
  await gallery.getByRole('button', { name: 'Previous screenshots' }).click();
  expect(await position()).toBeCloseTo(initial, 0);
  const trigger = gallery.getByRole('link', { name: 'View Tigercat Simulator 2' });
  await trigger.click();
  await expect(page.getByRole('dialog').getByRole('heading', { name: 'Tigercat Simulator 2' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});

test('professional carousel scrolls automatically, pauses under pointer, and wraps', async ({ page }) => {
  await page.goto('/tigercat-simulator/');
  const track = page.locator('[data-professional-carousel]');
  await track.scrollIntoViewIfNeeded();
  await expect(track.locator('xpath=../..').locator('xpath=..')).not.toHaveAttribute('ssr');
  const position = () => track.evaluate((node) => node.scrollLeft);
  const initial = await position();
  await expect.poll(position).toBeGreaterThan(initial + 3);
  await track.hover();
  const paused = await position();
  await page.waitForTimeout(400);
  expect(await position()).toBe(paused);
  const gallery = page.getByRole('region', { name: 'Project screenshots' });
  const next = gallery.getByRole('button', { name: 'Next screenshots' });
  for (let i = 0; i < 6; i++) {
    await next.click();
    await page.waitForTimeout(360);
  }
  const width = await track.locator('[data-photo-set="0"]').evaluate((node) => (node as HTMLElement).offsetWidth);
  expect(await position()).toBeGreaterThanOrEqual(Math.floor(width / 2));
  expect(await position()).toBeLessThanOrEqual(Math.ceil(width * 1.5));
  await expect(gallery.getByRole('link')).toHaveCount(5);
});

test('project section bands are full width and navigation preserves destinations', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/neon-flash/');
  const bands = page.locator('.project-section > h2');
  for (const heading of await bands.all()) {
    expect(await heading.boundingBox()).toMatchObject({ x: 0, width: 1280 });
    await expect(heading).toHaveCSS('border-top-width', '1px');
    await expect(heading).toHaveCSS('border-bottom-width', '1px');
  }
  const nav = page.getByRole('navigation', { name: 'Project navigation' });
  const previous = nav.getByRole('link', { name: 'Previous Game: Scotty' });
  await expect(previous).toHaveAttribute('href', '/scotty/');
  await expect(previous).toHaveCSS('font-style', 'italic');
  await expect(previous).toHaveCSS('text-decoration-line', 'none');
  const arrow = previous.locator('[data-directional-arrow]');
  await expect(arrow).toHaveText('');
  expect(await arrow.evaluate((element) => {
    const circle = getComputedStyle(element, '::after');
    const stem = getComputedStyle(element.firstElementChild!);
    return [circle.borderTopWidth, circle.borderRadius, stem.backgroundColor, getComputedStyle(element).transform];
  })).toEqual(['1px', '50%', 'rgb(250, 78, 208)', 'matrix(-1, 0, 0, 1, 0, 0)']);
  await expect(nav.getByRole('link', { name: 'Next Game: DreadArmilla' })).toHaveAttribute('href', '/dreadarmilla/');
});

test('Scotty renders the audited professional content, official link and registry neighbors', async ({ page }) => {
  await page.goto('/scotty/');
  await expect(page.getByRole('heading', { level: 1, name: 'SCOTTY' })).toBeVisible();
  await expect(page.getByText('Gameplay Programmer', { exact: true })).toBeVisible();
  await expect(page.getByText('Visualhawk Studio', { exact: true })).toBeVisible();
  await expect(page.getByText('Visualhawk Solution Inc.', { exact: true })).toBeVisible();
  await expect(page.getByText('Sep 11th, 2022', { exact: true })).toBeVisible();
  const official = page.getByRole('link', { name: 'https://www.scotty.game/', exact: true });
  await expect(official).toHaveAttribute('href', 'https://www.scotty.game/');
  await expect(page.locator('main a[href*="itch.io"]')).toHaveCount(0);
  const navigation = page.getByRole('navigation', { name: 'Project navigation' });
  const previous = navigation.getByRole('link', { name: 'Previous Game: Tigercat Simulator' });
  const next = navigation.getByRole('link', { name: 'Next Game: Neon Flash' });
  await expect(previous).toHaveAttribute('href', '/tigercat-simulator/');
  await expect(next).toHaveAttribute('href', '/neon-flash/');
  await expect(navigation.locator('a > [data-directional-arrow]')).toHaveCount(2);
  await previous.click();
  await expect(page.getByRole('link', { name: 'Next Game: Scotty' })).toHaveAttribute('href', '/scotty/');
  await page.goBack();
  await expect(next).toBeVisible();
});

test('project introduction text distinguishes body copy from headings and links', async ({ page }) => {
  for (const route of ['/scotty/', '/tigercat-simulator/', '/neon-flash/']) {
    await page.goto(route);
    const intro = page.locator('.project-introduction');
    await expect(intro.getByRole('heading').first()).toHaveCSS('color', 'rgb(246, 243, 237)');
    await expect(intro.getByRole('heading').first()).toHaveCSS('font-weight', '700');
    await expect(intro.locator('p').first()).toHaveCSS('color', 'rgb(204, 204, 204)');
    await expect(intro.getByRole('link').first()).toHaveCSS('color', 'rgb(246, 243, 237)');
  }
  await page.goto('/scotty/');
  await expect(page.locator('.project-introduction li').first()).toHaveCSS('color', 'rgb(204, 204, 204)');
  await page.goto('/other/');
  await expect(page.locator('.project-other-intro p').first()).toHaveCSS('color', 'rgb(204, 204, 204)');
  await expect(page.locator('.mini-project p').first()).toHaveCSS('color', 'rgb(246, 243, 237)');
});

test('Scotty shares the three-photo carousel and preserves the audited lightbox order', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/scotty/');
  const gallery = page.getByRole('region', { name: 'Project screenshots' });
  await gallery.scrollIntoViewIfNeeded();
  await expect(gallery.locator('xpath=..')).not.toHaveAttribute('ssr');
  const titles = ['Level1 Preview', 'Level3 Preview', 'Level2 Preview'];
  await expect(gallery.getByRole('link')).toHaveCount(titles.length);
  const items = gallery.getByRole('link');
  for (const [index, title] of titles.entries()) {
    await expect(items.nth(index)).toHaveAccessibleName(`View ${title}`);
  }
  const track = gallery.locator('[data-professional-carousel]');
  await expect(track).toHaveCSS('scrollbar-width', 'none');
  await expect(items.first()).toHaveCSS('height', '540px');
  await expect(items.first().locator('img')).toHaveCSS('border-radius', '0px');
  const initial = await track.evaluate((element) => element.scrollLeft);
  await gallery.getByRole('button', { name: 'Next screenshots' }).click();
  await expect.poll(() => track.evaluate((element) => element.scrollLeft)).not.toBe(initial);
  const trigger = gallery.getByRole('link', { name: 'View Level3 Preview' });
  await trigger.click();
  const viewer = page.getByRole('dialog');
  await expect(viewer.getByRole('heading', { name: 'Level3 Preview' })).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(viewer.getByRole('heading', { name: 'Level2 Preview' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});

test('Neon Flash shares the introduction midpoint and keeps four mixed groups on a wide display', async ({ page }) => {
  await page.setViewportSize({ width: 2560, height: 1440 });
  await page.goto('/neon-flash/');
  await page.evaluate(() => document.fonts.ready);
  const geometry = await page.evaluate(() => {
    const intro = document.querySelector('.project-introduction')!;
    const columns = Array.from(intro.children).map((node) => node.getBoundingClientRect());
    const heading = intro.lastElementChild!.querySelector('h2')!.getBoundingClientRect();
    const item = Array.from(document.querySelectorAll('.project-done-list li')).find((node) =>
      node.getBoundingClientRect().left > innerWidth / 2)!;
    const text = document.createRange();
    text.selectNodeContents(item);
    const tiles = [...document.querySelectorAll('[data-measured-gallery] [data-gallery-item]')].map((n) =>
      n.getBoundingClientRect().toJSON());
    return { columns: columns.map((box) => box.width), center: columns[1].x,
      right: text.getClientRects()[0].x, heading: heading.x, tiles };
  });
  expect(geometry.columns[0]).toBeCloseTo(geometry.columns[1], 0);
  expect(geometry.center).toBe(1280);
  expect(geometry.right).toBeCloseTo(geometry.heading, 0);
  expect(geometry.tiles).toHaveLength(9);
  const [first, second, third, fourth, fifth, sixth, seventh, eighth, ninth] = geometry.tiles;
  expect(first.y).toBeCloseTo(second.y, 0);
  expect(third.y).toBeGreaterThan(first.y);
  expect(fifth.y).toBeGreaterThan(fourth.y);
  expect(seventh.y).toBeGreaterThan(sixth.y);
  expect(eighth.y).toBeCloseTo(seventh.y, 0);
  expect(ninth.x).toBeGreaterThan(eighth.x);
  expect(ninth.height).toBeGreaterThan(sixth.height);
});

test('animated gallery media loops automatically without controls and pauses outside the active view', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const manual: string[] = [];
  page.on('request', (request) => {
    if (/youtube(?:-nocookie)?\.com|\.mp4$/.test(request.url()) && !request.url().includes('/p04-animation-')) manual.push(request.url());
  });
  await page.goto('/neon-flash/');
  const tile = page.getByRole('link', { name: 'View Neon Flash Opening Movie', exact: true });
  await expect(tile.locator('video')).toHaveCount(0);
  await tile.scrollIntoViewIfNeeded();
  const video = tile.locator('video');
  await expect.poll(() => video.evaluate((node: HTMLVideoElement) =>
    node.currentTime > 0 && !node.paused && node.muted && node.loop && !node.controls)).toBe(true);
  const firstBox = await tile.boundingBox();
  await tile.click();
  const viewer = page.getByRole('dialog');
  await expect(viewer.getByRole('heading', { name: 'Neon Flash Opening Movie', exact: true })).toBeVisible();
  const animation = viewer.locator('[data-animated-artwork]');
  const box = await animation.boundingBox();
  await expect.poll(() => animation.locator('video').evaluate((node: HTMLVideoElement) =>
    node.currentTime > 0 && !node.controls && node.muted && node.loop)).toBe(true);
  expect(await animation.boundingBox()).toEqual(box);
  await expect(viewer.getByRole('button', { name: /play|pause|stop|reset/i })).toHaveCount(0);
  await expect.poll(() => page.locator('[data-gallery-item="p04-animation-01"]').evaluate((node) =>
    node.querySelector('video')?.paused ?? true)).toBe(true);
  await page.keyboard.press('Escape');
  await expect(tile).toBeFocused();
  expect(await tile.boundingBox()).toEqual(firstBox);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(video).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await tile.scrollIntoViewIfNeeded();
  await expect(video).toHaveCount(0);
  await tile.click();
  await expect(viewer.locator('video')).toHaveCount(0);
  expect(manual).toHaveLength(0);
});

test('Neon Flash screenshot derivatives are responsive and capped at source resolution', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  try {
    const page = await context.newPage();
    await page.goto('/neon-flash/');
    const gallery = page.getByRole('region', { name: 'Project screenshots' });
    await expect(gallery.locator('[data-gallery-item]')).toHaveCount(9);
    const still = gallery.locator('[data-gallery-item="p04-image-01"] img');
    await still.scrollIntoViewIfNeeded();
    await expect.poll(() => still.evaluate((image: HTMLImageElement) => image.complete && image.currentSrc !== '')).toBe(true);
    const candidate = await still.evaluate((image: HTMLImageElement) => {
      const entries = image.srcset.split(',').map((entry) => entry.trim().split(' '));
      const widths = entries.map(([, size]) => Number.parseInt(size, 10));
      const selected = entries.find(([path]) => new URL(path, location.href).href === image.currentSrc);
      return { max: Math.max(...widths), selected: Number.parseInt(selected?.[1] ?? '', 10),
        cssWidth: image.getBoundingClientRect().width };
    });
    expect(candidate.max).toBe(1664);
    expect(candidate.selected).toBeGreaterThanOrEqual(Math.ceil(candidate.cssWidth * 2));
  } finally {
    await context.close();
  }
});
