import type { GalleryLayout } from './galleryTypes';

type Box = readonly [x: number, y: number, width: number, height: number];

export interface GalleryMeasurement {
  width: number;
  boxes: readonly Box[];
}

export function measuredGalleryLayout(
  measurements: readonly GalleryMeasurement[],
  viewportInset: number,
): GalleryLayout {
  const keys = ['x', 'y', 'width', 'height'] as const;
  const bands = ['compact', 'medium', 'large', 'wide'] as const;
  const viewportStarts = [768, 1152, 1360, 1680];
  const heights: GalleryLayout['heights'] = {};
  const items = measurements[0].boxes.map(() => ({ lengths: {} as Record<string, string>, sizes: ['calc(100vw - 36px)'] }));

  for (const [bandIndex, { width, boxes }] of measurements.entries()) {
    const band = bands[bandIndex];
    const relative = (pixels: number) => (pixels / width * 100).toFixed(6);
    heights[`--${band}-height`] = `${relative(Math.max(...boxes.map(([, y, , height]) => y + height)))}cqw`;
    for (const [index, box] of boxes.entries()) {
      const item = items[index];
      for (const [offset, dimension] of keys.entries()) {
        item.lengths[`--${band}-${dimension}`] = `${relative(box[offset])}cqw`;
      }
      const share = box[2] / width;
      item.sizes.unshift(`(min-width: ${viewportStarts[bandIndex]}px) calc(${relative(box[2])}vw - ${(share * viewportInset).toFixed(3)}px)`);
    }
  }

  return { heights, items: items.map(({ lengths, sizes }) => ({ lengths, sizes: sizes.join(', ') })) };
}
