import type { APIRoute, GetStaticPaths } from 'astro';
import { galleryCheckItems } from '../../data/galleryCheck';

export const getStaticPaths = (() => galleryCheckItems.flatMap((item, index) =>
  [...(item.thumbnailVariants ?? []), item.display].map(({ src, width, height }) => ({
    params: { sample: src.split('/').at(-1)?.replace(/\.svg$/, '') },
    props: { item, index, width, height },
  })),
)) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => {
  const { item, index, width, height } = props as ReturnType<typeof getStaticPaths>[number]['props'];
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${item.sourceDimensions.width} ${item.sourceDimensions.height}"><rect width="100%" height="100%" fill="hsl(${index * 32 + 125},42%,31%)"/><circle cx="50%" cy="50%" r="22%" fill="white" opacity=".18"/><text x="50%" y="55%" font-size="90" fill="white" text-anchor="middle">${index + 1}</text></svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
};
