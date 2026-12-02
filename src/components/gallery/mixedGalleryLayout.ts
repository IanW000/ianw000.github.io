type Layout = number | { direction: 'row' | 'stack'; children: readonly Layout[] };
type Box = { x: number; y: number; width: number; height: number };

export const row = (...children: Layout[]): Layout => ({ direction: 'row', children });
export const stack = (...children: Layout[]): Layout => ({ direction: 'stack', children });
const gap = 20;

type SizeRule = { scale: number; offset: number };
type Measured = { index: number; rule: SizeRule } | {
  direction: 'row' | 'stack'; children: Measured[]; rule: SizeRule;
};

// Each group's width is scale × height + offset. The offset keeps every gap
// fixed while the artworks grow or shrink with the available container width.
function measure(layout: Layout, ratios: number[][]): Measured {
  if (typeof layout === 'number') {
    const [width, height] = ratios[layout];
    return { index: layout, rule: { scale: width / height, offset: 0 } };
  }
  const { direction } = layout;
  const children = layout.children.map((child) => measure(child, ratios));
  const gaps = (children.length - 1) * gap;
  let scale = 0;
  let offset = direction === 'row' ? gaps : -gaps;
  for (const { rule } of children) {
    scale += direction === 'row' ? rule.scale : 1 / rule.scale;
    offset += direction === 'row' ? rule.offset : rule.offset / rule.scale;
  }
  const rule = direction === 'row' ? { scale, offset } : { scale: 1 / scale, offset: offset / scale };
  return { direction, children, rule };
}

function arrange(layout: Measured, width: number) {
  const items: Box[] = [];
  function place(node: Measured, x: number, y: number, width: number, height: number) {
    if ('index' in node) {
      items[node.index] = { x, y, width, height };
      return;
    }
    for (const child of node.children) {
      if (node.direction === 'row') {
        const childWidth = child.rule.scale * height + child.rule.offset;
        place(child, x, y, childWidth, height);
        x += childWidth + gap;
      } else {
        const childHeight = (width - child.rule.offset) / child.rule.scale;
        place(child, x, y, width, childHeight);
        y += childHeight + gap;
      }
    }
  }
  const height = (width - layout.rule.offset) / layout.rule.scale;
  place(layout, 0, 0, width, height);
  return { height, items };
}

function formula(start: number, end: number): SizeRule {
  const scale = (end - start) / 1000;
  return { scale, offset: start - 1000 * scale };
}

function cssLength({ scale, offset }: SizeRule, viewportInset?: number) {
  const constant = offset - scale * (viewportInset ?? 0);
  const unit = viewportInset === undefined ? 'cqw' : 'vw';
  return `calc(${(100 * scale).toFixed(6)}${unit} ${constant < 0 ? '-' : '+'} ${Math.abs(constant).toFixed(4)}px)`;
}

const bands = ['compact', 'medium', 'large', 'wide'] as const;
type Band = typeof bands[number];
const minimumWidths = { compact: 768, medium: 1152, large: 1360, wide: 1680 };

export function mixedGalleryBand(band: Band, tree: Layout, ratios: number[][], viewportInset = 100) {
  const measured = measure(tree, ratios);
  const start = arrange(measured, 1000);
  const end = arrange(measured, 2000);
  return {
    height: cssLength(formula(start.height, end.height)),
    items: start.items.map((from, index) => {
      const to = end.items[index];
      const lengths: Record<string, string> = {};
      for (const key of ['x', 'y', 'width', 'height'] as const) {
        lengths[`--${band}-${key}`] = cssLength(formula(from[key], to[key]));
      }
      return {
        lengths,
        sizes: `(min-width: ${minimumWidths[band]}px) ${cssLength(formula(from.width, to.width), viewportInset)}`,
      };
    }),
  };
}

export function mixedGalleryLayout(
  layouts: Record<Band, { tree: Layout; ratios: number[][] }>,
  fallback = 'calc(100vw - 32px)',
) {
  const heights: Record<string, string> = {};
  const items = Array.from({ length: layouts.compact.ratios.length }, () => ({ lengths: {} as Record<string, string>, sizes: [fallback] }));

  for (const band of bands) {
    const { tree, ratios } = layouts[band];
    const layout = mixedGalleryBand(band, tree, ratios);
    heights[`--${band}-height`] = layout.height;
    for (const [index, item] of items.entries()) {
      Object.assign(item.lengths, layout.items[index].lengths);
      item.sizes.unshift(layout.items[index].sizes);
    }
  }
  return { heights, items: items.map(({ lengths, sizes }) => ({ lengths, sizes: sizes.join(', ') })) };
}
