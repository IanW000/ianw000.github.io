import { expect, test } from '@playwright/test';

test('Game retains ten linked projects in audited grouping and order', async ({ page }) => {
  await page.goto('/game/');
  const game = page.getByRole('main');
  const titles = ['Tigercat Simulator', 'Scotty', 'Neon Flash', 'DreadArmilla', 'Neon Break', 'Dummy Insomnia',
    'Toy Mania', 'Traffic Jam', 'Yell Out for Survival', 'Other'];
  expect(await game.getByRole('heading', { level: 3 }).allTextContents()).toEqual(titles);
  const destinations = ['/tigercat-simulator/', '/scotty/', '/neon-flash/', '/dreadarmilla/', '/neon-break/',
    '/dummy-insomnia/', '/toy-mania/', '/traffic-jam/', '/yell-out-for-survival/', '/other/'];
  expect(await game.getByRole('link').evaluateAll((links) =>
    links.map((link) => [link.getAttribute('href'), link.getAttribute('target')]))).toEqual(
      destinations.map((href) => [href, null]));
  await expect(game.getByRole('heading', { name: 'PROFESSIONAL PROJECTS' })).toBeVisible();
  await expect(game.getByRole('heading', { name: 'SIDE PROJECTS' })).toBeVisible();
});

test('Graphic collections remain distinct and carousel can select its last slide', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/graphic/');
  await expect(page.getByRole('region', { name: 'Commercial Artworks', exact: true }).locator('[data-gallery-item]')).toHaveCount(19);
  await expect(page.getByRole('region', { name: 'Graphic Side Projects' }).locator('[data-gallery-item]')).toHaveCount(29);
  const animation = page.getByRole('region', { name: '3D Animation and Procedural Art' });
  await animation.scrollIntoViewIfNeeded();
  await expect(animation.locator('xpath=..')).not.toHaveAttribute('ssr');
  const thumbnails = animation.locator('button[aria-pressed]');
  await expect(thumbnails).toHaveCount(4);
  for (const title of [/Day'DREAm/, /Maxverse/, /Megalovania/, /Surviving/]) {
    const thumbnail = animation.getByRole('button', { name: title }).and(thumbnails);
    await thumbnail.click();
    await expect(thumbnail).toHaveAttribute('aria-pressed', 'true');
  }
  await expect(animation.getByRole('button', { name: 'Next video' })).toBeDisabled();
  await animation.getByRole('button', { name: 'Previous video' }).click();
  await expect(thumbnails.nth(2)).toHaveAttribute('aria-pressed', 'true');
  await expect(animation.locator('.project-video-stage')).toHaveCSS('overflow-x', 'visible');
  await expect(page.getByRole('link', { name: 'View CairDrop' })).toHaveAttribute('target', '_blank');
});

test('Graphic lightbox continues from the original photographs through the restored collection end', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/graphic/');
  const sideProjects = page.getByRole('region', { name: 'Graphic Side Projects' });
  const titles = ['Photography3', 'line1 after effect', 'color2', 'IMGP4073', 'IMGP4233'];
  const artwork = sideProjects.locator('[data-gallery-item]');
  expect((await artwork.evaluateAll((tiles) => tiles.map((tile) => tile.getAttribute('aria-label')))).slice(-5))
    .toEqual(titles.map((title) => `View ${title}`));

  const first = sideProjects.getByRole('link', { name: 'View Photography3', exact: true });
  await first.scrollIntoViewIfNeeded();
  await expect(sideProjects.locator('xpath=..')).not.toHaveAttribute('ssr');
  await first.click();
  const viewer = page.getByRole('dialog');
  const settled = viewer.locator('[data-lightbox-frame="settled"]');
  const next = viewer.getByRole('button', { name: 'Next', exact: true });
  for (const title of titles.slice(1)) {
    await next.click();
    await expect(settled.getByRole('img', { name: title, exact: true })).toBeVisible();
    await expect(viewer.getByRole('heading', { name: title, exact: true })).toBeVisible();
  }
  await expect(next).toBeDisabled();
  await viewer.getByRole('button', { name: 'Previous', exact: true }).click();
  await expect(settled.getByRole('img', { name: 'IMGP4073', exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(first).toBeFocused();
});

for (const width of [1024, 1280, 1440, 1920, 2560, 3440]) {
  test(`mobile UI presentations fit at ${width}px without autoplay requests`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    const playback: string[] = [];
    page.on('request', (request) => {
      const url = new URL(request.url());
      if (url.pathname.endsWith('.mp4') || /(^|\.)youtube(?:-nocookie)?\.com$/.test(url.hostname)) playback.push(url.href);
    });
    await page.goto('/ui-ux/');
    const mobile = page.getByRole('region', { name: 'Mobile App UI' });
    const game = page.getByRole('region', { name: 'Game UI' });
    await expect(mobile.locator('[data-gallery-item]')).toHaveCount(2);
    await expect(game.locator('[data-gallery-item]')).toHaveCount(16);
    const mobileTiles = await mobile.locator('[data-gallery-item]').all();
    for (const tile of mobileTiles) {
      const rect = (await tile.boundingBox())!;
      expect(rect.x).toBeGreaterThanOrEqual(0);
      expect(rect.x + rect.width).toBeLessThanOrEqual(width);
    }
    const [left, right] = await Promise.all(mobileTiles.map((tile) => tile.boundingBox()));
    expect(left!.width).toBeCloseTo(right!.width);
    expect(left!.x).toBeCloseTo(40);
    expect(width - right!.x - right!.width).toBeCloseTo(40);
    expect(left!.width + right!.width + 40).toBeCloseTo(width - 80);
    expect(right!.x - left!.x - left!.width).toBeCloseTo(40);
    const nextHeading = (await page.locator('#game-ui').boundingBox())!;
    expect(nextHeading.y - left!.y - left!.height).toBeCloseTo(48);
    const galleryTiles = await game.locator('[data-gallery-item]').all();
    const galleryBoxes = await Promise.all(galleryTiles.map((tile) => tile.boundingBox()));
    const galleryEdges = [
      Math.min(...galleryBoxes.map((box) => box!.x)),
      width - Math.max(...galleryBoxes.map((box) => box!.x + box!.width)),
    ];
    // Chromium quantizes the fractional mixed-layout boxes to 1/64 CSS px.
    expect(galleryEdges[0]).toBeCloseTo(40, 1);
    expect(galleryEdges[1]).toBeCloseTo(40, 1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    expect(playback).toEqual([]);
  });
}

for (const deviceScaleFactor of [1, 2]) {
  test.describe(`UI/UX display density ${deviceScaleFactor}`, () => {
    test.use({ viewport: { width: 1440, height: 900 }, deviceScaleFactor });

    test('the app posters choose a candidate that meets rendered pixel demand', async ({ page }) => {
      await page.goto('/ui-ux/');
      const region = page.getByRole('region', { name: 'Mobile App UI', exact: true });
      for (const name of ['EasyLife', 'Best Taste']) {
        const image = region.getByRole('link', { name: `View ${name}`, exact: true }).getByRole('img');
        await expect.poll(() => image.evaluate((element: HTMLImageElement) => {
          if (!element.complete || !element.naturalWidth) return 0;
          const selected = element.srcset.split(',').map((candidate) => candidate.trim().split(/\s+/))
            .find(([src]) => new URL(src, location.href).href === element.currentSrc);
          return parseInt(selected?.[1] ?? '0', 10);
        })).toBe(deviceScaleFactor === 1 ? 768 : 1440);
      }
    });
  });
}

test('About preserves public section labels and uses a native contact target', async ({ page }) => {
  await page.goto('/about/#contact');
  const linkedin = page.getByRole('link', { name: 'LinkedIn', exact: true });
  await expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/ianwang8585/');
  await expect(linkedin).toHaveAttribute('target', '_blank');
  await expect(page.locator('#contact')).toBeFocused();
  await expect(page.getByRole('link', { name: 'ABOUT', exact: true })).toHaveAttribute('aria-current', 'page');
  for (const label of ['ABOUT ME', 'EDUCATION', 'WORK', 'SKILLS', 'GET IN TOUCH WITH ME!']) {
    await expect(page.getByRole('heading', { name: label, exact: true })).toBeVisible();
  }
  await expect(page.locator('main form')).toHaveCount(0);
  await expect(page.locator('main a[href^="mailto:"]')).toHaveAttribute('href', 'mailto:ian980728@gmail.com');
  await expect(page.getByText('+1(647)893-9024', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'BACK TO TOP' }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test('About corrects company destinations and restores the experience and Contact hierarchy', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto('/about/');
  const work = page.getByRole('region', { name: 'WORK', exact: true });
  const oya = work.getByRole('link', { name: 'OYA Black Arts Coalition ↗' });
  await expect(oya).toHaveAttribute('href', 'https://oyablackarts.org/');
  await expect(oya).toHaveAttribute('target', '_blank');
  await expect(oya).toHaveCSS('color', 'rgb(0, 150, 230)');
  const taoyou = work.getByText('Taoyou Technology Co.,Ltd', { exact: true });
  await expect(taoyou).toHaveCSS('color', 'rgb(204, 204, 204)');
  await expect(taoyou).toHaveCSS('font-size', '16px');
  await expect(work.getByRole('link', { name: /Taoyou/i })).toHaveCount(0);
  await expect(page.locator('a[href*="taoyouwang.com"]')).toHaveCount(0);

  const headings = page.getByRole('heading', { name: /^(EDUCATION|WORK|SKILLS)$/ });
  const top = await headings.evaluateAll((items) => items.map((heading) => heading.getBoundingClientRect().top));
  expect(new Set(top).size).toBe(1);
  for (const heading of await headings.all()) await expect(heading).toHaveCSS('font-style', 'normal');
  await expect(work.getByText('Tianjin, China', { exact: false })).toHaveCSS('color', 'rgb(165, 165, 189)');
  const email = page.getByRole('link', { name: 'ian980728@gmail.com' });
  await expect(email).toHaveAttribute('href', 'mailto:ian980728@gmail.com');
  await expect(email).toHaveCSS('text-decoration-line', 'none');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(1024);
});

test('published UI presentation preserves portrait playback and never preloads its MP4', async ({ page, browserName }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const playback: string[] = [];
  page.on('request', (request) => {
    const path = new URL(request.url()).pathname;
    if (path.endsWith('.mp4')) playback.push(path);
  });
  await page.goto('/ui-ux/');
  const apps = page.getByRole('region', { name: 'Mobile App UI', exact: true });
  await apps.scrollIntoViewIfNeeded();
  await expect(apps.locator('xpath=..')).not.toHaveAttribute('ssr');
  await apps.getByRole('link', { name: 'View EasyLife' }).click();
  const viewer = page.getByRole('dialog');
  await expect(viewer.getByRole('heading', { name: 'EasyLife' })).toBeVisible();
  expect(playback).toEqual([]);
  const play = viewer.getByRole('button', { name: 'Play EasyLife' });
  await expect(play).toHaveText('');
  await play.click();
  const video = viewer.locator('video');
  await expect(video).toHaveAttribute('src', /\/ux-m-02\.mp4$/);
  if (browserName === 'webkit' && process.platform === 'win32') {
    // The Windows WebKit media port can report viewport-scaled video dimensions.
    await expect.poll(() => video.evaluate((e: HTMLVideoElement) => e.currentTime)).toBeGreaterThan(0);
    const { decodedRatio, displayedRatio } = await video.evaluate((e: HTMLVideoElement) => {
      const { width, height } = e.getBoundingClientRect();
      return { decodedRatio: e.videoWidth / e.videoHeight, displayedRatio: width / height };
    });
    expect(decodedRatio).toBeCloseTo(702 / 1522, 2);
    expect(displayedRatio).toBeCloseTo(702 / 1522, 2);
  } else {
    await expect.poll(() => video.evaluate((e: HTMLVideoElement) => [e.videoWidth, e.videoHeight])).toEqual([702, 1522]);
  }
  await expect(video).toHaveJSProperty('controls', true);
  await expect(video).toBeFocused();
  await expect(viewer.getByRole('button', { name: /^(Play|Pause|Resume|Stop)/ })).toHaveCount(0);
  await expect(viewer.getByRole('link')).toHaveCount(0);
  await video.press('ArrowRight');
  await expect(viewer.getByRole('heading', { name: 'EasyLife' })).toBeVisible();
  expect(playback.every((path) => path.endsWith('/ux-m-02.mp4'))).toBe(true);
  await viewer.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(viewer.getByRole('heading', { name: 'Best Taste' })).toBeVisible();
  await expect(viewer.locator('video')).toHaveCount(0);
  expect(playback.some((path) => path.endsWith('/ux-m-04.mp4'))).toBe(false);
  await viewer.getByRole('button', { name: 'Close' }).click();
  await expect(apps.getByRole('link', { name: 'View EasyLife' })).toBeFocused();
});

test('the approved Maxverse embed preserves its start cue and waits for Play', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const embeds: string[] = [];
  await page.route('https://www.youtube-nocookie.com/**', async (route) => {
    embeds.push(route.request().url());
    await route.fulfill({ contentType: 'text/html', body: '<title>Embedded player fixture</title>' });
  });
  await page.goto('/graphic/');
  const carousel = page.getByRole('region', { name: '3D Animation and Procedural Art' });
  await carousel.scrollIntoViewIfNeeded();
  await expect(carousel.locator('xpath=..')).not.toHaveAttribute('ssr');
  await carousel.getByRole('button', { name: /Maxverse/ }).and(carousel.locator('button[aria-pressed]')).click();
  expect(embeds).toEqual([]);
  const play = carousel.getByRole('button', { name: /Play .*Maxverse/ });
  await expect(play).toHaveText('');
  await play.click();
  await expect(carousel.locator('iframe')).toHaveAttribute('src', /VEuda9mUihQ.*start=48/);
  await expect(carousel.locator('iframe')).toHaveAttribute('allowfullscreen', '');
  await expect(play).toHaveCount(0);
  await expect.poll(() => embeds.length).toBe(1);
  await carousel.getByRole('button', { name: 'Next video' }).click();
  await expect(page.locator('iframe')).toHaveCount(0);
});
