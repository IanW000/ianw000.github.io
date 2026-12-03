import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from '@playwright/test';
import { projectPath, projects } from '../src/data/projects/registry';

const origin = 'https://www.ianwang.info';
const routes = ['/', '/game/', '/graphic/', '/ui-ux/', '/about/', ...projects.map(([id]) => projectPath(id))];
const excluded = [
  '/foundation-check/', '/foundation-state-check/', '/gallery-check/',
  '/gallery-check/media/', '/gallery-check/synthetic/', '/gallery-check/project-video/',
  '/gallery-check/sample-1-display.svg',
];

test('the release ships only canonical portfolio pages, plus the Other alias', async ({ request, page }) => {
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
  const alias = await request.get('/copy-of-scotty/');
  expect(await alias.text()).toContain(`href="${origin}/other/"`);
  expect(await alias.text()).not.toMatch(/name="robots"[^>]*noindex/);
  await page.goto('/copy-of-scotty/');
  await expect(page).toHaveURL('/other/');
});

test('all fifteen canonical pages emit distinct, complete metadata and resolve local resources', async ({ page, request }) => {
  const titles = new Set();
  const descriptions = new Set();
  const projectImages = new Set();
  const localReferences = new Set<string>();
  for (const path of routes) {
    expect((await page.goto(path))?.ok(), path).toBe(true);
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
