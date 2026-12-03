import type { APIRoute } from 'astro';
import { publicMetadata } from '../data/seo';

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('The sitemap requires a canonical site origin.');
  const entries = [...publicMetadata.keys()].map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`);
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
