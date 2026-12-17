import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { resumePreviewUrl } from '../src/data/homeIntroduction';
import { expect, test } from '@playwright/test';
import { projectPath, projects } from '../src/data/projects/registry';

const origin = 'https://www.ianwang.info';
const routes = ['/', '/game/', '/graphic/', '/ui-ux/', '/about/', ...projects.map(([id]) => projectPath(id))];
const excluded = [
  '/foundation-check/', '/foundation-state-check/', '/gallery-check/',
  '/gallery-check/media/', '/gallery-check/synthetic/', '/gallery-check/project-video/',
  '/gallery-check/sample-1-display.svg',
];

test('the Home title font is inline and About still uses Kelly Slab', async ({ page, request }) => {
  const requests: string[] = [];
  page.on('request', (entry) => requests.push(entry.url()));
  await page.goto('/');
  const title = page.getByRole('heading', { name: 'Ian Wang', level: 1 });
  await expect(title).toHaveCSS('font-family', /^["']?Portfolio Display["']?,/);
  const home = await request.get('/');
  expect(await home.text()).toMatch(/data:font\/woff2;base64,[A-Za-z0-9+/]{1120}/);
  expect(requests.some((url) => /\/fonts\/kelly-slab-/.test(url))).toBe(false);
  const about = await request.get('/about/');
  expect(await about.text()).not.toContain('Portfolio Display');
  await page.goto('/about/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCSS('font-family', /^["']?Kelly Slab["']?,/);
  expect(requests.some((url) => /\/fonts\/kelly-slab-/.test(url))).toBe(true);
});

test('the release sitemap lists canonical pages and excludes both legacy aliases', async ({ request, page }) => {
  const robots = await request.get('/robots.txt');
  expect(robots.ok()).toBe(true);
  expect(await robots.text()).toBe(`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  const locations = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc);
  expect(locations).toEqual(routes.map((path) => origin + path));
  for (const path of excluded) {
    expect(existsSync(resolve('dist', path.slice(1))), path).toBe(false);
    expect((await request.get(path)).status(), path).toBe(404);
  }
  for (const [aliasPath, canonicalPath] of [['/copy-of-scotty/', '/other/'], ['/toy-mania-1/', '/toy-mania/']]) {
    const alias = await request.get(aliasPath);
    expect(alias.status()).toBe(200);
    const html = await alias.text();
    expect(html).toContain(`href="${origin}${canonicalPath}"`);
    expect(html).not.toMatch(/name="robots"[^>]*noindex/);
    await page.goto(aliasPath);
    await expect(page).toHaveURL(canonicalPath);
  }
});

test('Toy Mania supports both historical URL forms and a native fallback', async ({ page, request }) => {
  expect(existsSync(resolve('dist/toy-mania-1/index.html'))).toBe(true);
  const html = await (await request.get('/toy-mania-1/')).text();
  expect(html).toContain('http-equiv="refresh" content="0;url=/toy-mania/"');

  for (const path of ['/toy-mania-1', '/toy-mania-1/']) {
    await page.goto(path);
    await expect(page).toHaveURL('/toy-mania/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/toy mania/i);
  }

  // Suppress refresh to exercise the native link with JavaScript still disabled.
  await page.route('**/toy-mania-1/', (route) => route.fulfill({
    contentType: 'text/html',
    body: html.replace(/<meta http-equiv="refresh"[^>]+>/, ''),
  }));
  await page.goto('/toy-mania-1/');
  await page.getByRole('link', { name: 'Continue to Toy Mania' }).click();
  await expect(page).toHaveURL('/toy-mania/');
  const nav = page.getByRole('navigation', { name: 'Project navigation' });
  await expect(nav.getByRole('link', { name: /^Previous Game:/ })).toHaveAttribute('href', '/dummy-insomnia/');
  await expect(nav.getByRole('link', { name: /^Next Game:/ })).toHaveAttribute('href', '/traffic-jam/');
});

test.describe('targeted runtime isolation', () => {
  test.use({ javaScriptEnabled: true });

  test('approved external links render without outbound resource requests', async ({ page }) => {
    const external: string[] = [];
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
    });
    await page.route('**/*', (route) => {
      const url = new URL(route.request().url());
      if (url.hostname !== '127.0.0.1') {
        external.push(url.href);
        return route.abort();
      }
      return route.continue();
    });
    const check = async (label: string, href: string) => {
      const link = page.getByRole('link', { name: label, exact: true });
      await expect(link).toHaveAttribute('href', href);
      await expect(link).toHaveAttribute('target', '_blank');
    };
    await page.goto('/about/');
    await check('Seneca College ↗', 'https://www.senecapolytechnic.ca/home.html');
    await check('Visualhawk Solutions Inc. ↗', 'https://visualhawksolutions.com/');
    await page.goto('/graphic/');
    await check('View MetaMental', 'https://ian9807281.wixsite.com/metamental');
    await check('View CairDrop', 'https://ian9807281.wixsite.com/cairdrop');
    const selector = page.getByRole('region', { name: '3D Animation and Procedural Art' });
    await selector.scrollIntoViewIfNeeded();
    await expect(selector.getByRole('button', { name: 'Next video' })).toBeEnabled();
    await page.goto('/scotty/');
    const scotty = page.getByRole('main').getByRole('link', { name: 'https://www.scotty.game/', exact: true });
    await expect(scotty).toHaveAttribute('href', 'https://www.scotty.game/');
    await expect(scotty).toHaveJSProperty('target', '');
    await page.goto('/toy-mania-1/');
    await expect(page).toHaveURL('/toy-mania/');
    expect(external).toEqual([]);
    expect(errors).toEqual([]);
  });
});

test('all fifteen canonical pages emit distinct, complete metadata and resolve local resources', async ({ page, request }) => {
  const titles = new Set();
  const descriptions = new Set();
  const projectImages = new Set();
  const localReferences = new Set<string>();
  for (const path of routes) {
    expect((await page.goto(path))?.ok(), path).toBe(true);
    const resume = page.getByRole('link', { name: 'RESUME', exact: true });
    await expect(resume).toHaveCount(path === '/' ? 1 : 0);
    if (path === '/') {
      await expect(resume).toHaveAttribute('href', resumePreviewUrl);
      await expect(resume).toHaveAttribute('target', '_blank');
      await expect(resume).toHaveAttribute('rel', 'noopener noreferrer');
    }
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('main')).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    const title = await page.title();
    const meta = (key: string) => page.locator(`meta[property="${key}"], meta[name="${key}"]`);
    const description = await meta('description').getAttribute('content');
    expect(title.trim(), path).not.toBe('');
    expect(description?.trim(), path).toBeTruthy();
    titles.add(title);
    descriptions.add(description);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', origin + path);
    await expect(meta('robots')).toHaveAttribute('content', 'index, follow');
    await expect(meta('og:url')).toHaveAttribute('content', origin + path);
    await expect(meta('og:title')).toHaveAttribute('content', title);
    await expect(meta('og:description')).toHaveAttribute('content', description!);
    await expect(meta('og:type')).toHaveAttribute('content', path === '/about/' ? 'profile' : 'website');
    await expect(meta('og:site_name')).toHaveAttribute('content', 'Ian Wang');
    await expect(meta('twitter:card')).toHaveAttribute('content', 'summary_large_image');
    const image = new URL((await meta('og:image').getAttribute('content'))!);
    expect(image.origin).toBe(origin);
    const alt = (await meta('og:image:alt').getAttribute('content'))!;
    expect(alt.trim()).not.toBe('');
    for (const [name, value] of [['title', title], ['description', description!], ['image', image.href], ['image:alt', alt]]) {
      await expect(meta(`twitter:${name}`)).toHaveAttribute('content', value);
    }
    const card = await request.get(image.pathname);
    expect(card.ok(), image.pathname).toBe(true);
    expect(card.headers()['content-type']).toContain('image/jpeg');
    const dimensions = await page.evaluate(async (path) => {
      const image = new Image();
      image.src = path;
      await image.decode();
      return [image.naturalWidth, image.naturalHeight];
    }, image.pathname);
    await expect(meta('og:image:width')).toHaveAttribute('content', String(dimensions[0]));
    await expect(meta('og:image:height')).toHaveAttribute('content', String(dimensions[1]));
    if (routes.indexOf(path) >= 5) projectImages.add(image.pathname);
    else expect(image.pathname).toBe('/images/social/portfolio-preview.jpg');
    const refs = await page.evaluate(() => ({
      resources: [...document.querySelectorAll('[src], [srcset], [poster]')].flatMap((element) => [
        element.getAttribute('src'), element.getAttribute('poster'),
        ...(element.getAttribute('srcset') ?? '').split(',').map((entry) => entry.trim().split(/\s+/)[0]),
      ]).filter(Boolean),
      links: [...document.querySelectorAll('a[href], link[rel="stylesheet"]')].map((element) => element.getAttribute('href')),
    }));
    for (const ref of refs.resources) expect(ref, path).toMatch(/^(?:\/[^/]|data:)/);
    for (const ref of [...refs.resources, ...refs.links]) {
      if (!ref?.startsWith('/') || ref.startsWith('//')) continue;
      const { pathname } = new URL(ref, origin);
      localReferences.add(pathname.endsWith('/') ? `${pathname}index.html` : pathname);
    }
  }
  expect(titles.size).toBe(15);
  expect(descriptions.size).toBe(15);
  expect(projectImages.size).toBe(10);
  for (const path of localReferences) expect(existsSync(resolve('dist', path.slice(1))), path).toBe(true);
});

test('the Home and About graphs identify the same person and use the approved professional title', async ({ page }) => {
  for (const path of ['/', '/about/']) {
    await page.goto(path);
    const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').innerText());
    expect(graph['@context']).toBe('https://schema.org');
    const [person, entity] = graph['@graph'];
    expect(person).toMatchObject({
      '@type': 'Person', '@id': `${origin}/about/#ian-wang`, name: 'Ian Wang',
      jobTitle: 'Game Developer & Software Developer', sameAs: ['https://www.linkedin.com/in/ianwang8585/'],
    });
    expect(entity['@type']).toBe(path === '/' ? 'WebSite' : 'ProfilePage');
    expect(entity[path === '/' ? 'author' : 'mainEntity']['@id']).toBe(person['@id']);
  }
});
