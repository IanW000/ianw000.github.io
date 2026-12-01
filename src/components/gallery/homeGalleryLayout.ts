type Layout = number | { direction: 'row' | 'stack'; children: readonly Layout[] };
type Box = { x: number; y: number; width: number; height: number };

const row = (...children: Layout[]): Layout => ({ direction: 'row', children });
const stack = (...children: Layout[]): Layout => ({ direction: 'stack', children });
const gap = 20;

// Ratios come from the occupied Wix boxes, including the occasional crop.
// Each band keeps one DOM order and uses the observed arrangement for its width.
const layouts = {
  compact: {
    tree: stack(row(0, 1, 2), row(3, 4), 5, row(6, 7),
      row(stack(row(8, 9), 10), stack(11, row(12, 13))), 14),
    ratios: [[300,399],[275,399],[309,399],[478,639],[426,639],[924,1043],
      [337,757],[567,757],[194,259],[182,259],[396,191],[508,292],[217,158],[271,158],[924,406]],
  },
  medium: {
    tree: stack(row(0, 1, 2), row(3, 4), row(5, 6, 7),
      row(stack(row(8, 9), 10), stack(11, 12)), 13, 14),
    ratios: [[385,513],[359,513],[396,513],[615,818],[545,818],[487,550],
      [240,550],[413,550],[311,415],[292,415],[623,301],[537,313],[537,403],[1180,688],[1180,521]],
  },
  large: {
    tree: stack(row(0, 1, 2), row(3, 4, 5), row(6, 7, 8),
      row(stack(row(9, 10), 11), stack(12, 13)), 14),
    ratios: [[439,584],[410,584],[451,584],[425,566],[377,566],[498,566],
      [298,670],[500,670],[502,670],[192,273],[564,273],[776,452],[544,408],[544,317],[1340,593]],
  },
  wide: {
    tree: stack(row(0, 1, 2), row(3, 4, 5), row(6, 7, 8, stack(9, 10)),
      row(stack(row(11, 12), 13), 14)),
    ratios: [[599,798],[565,798],[616,798],[580,773],[515,773],[685,773],
      [319,717],[538,717],[538,717],[365,520],[365,177],[314,183],[243,183],[577,336],[1223,539]],
  },
};

type Band = keyof typeof layouts;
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

function cssLength({ scale, offset }: SizeRule, viewport = false) {
  const constant = offset - (viewport ? scale * 100 : 0);
  const unit = viewport ? 'vw' : 'cqw';
  return `calc(${(100 * scale).toFixed(6)}${unit} ${constant < 0 ? '-' : '+'} ${Math.abs(constant).toFixed(4)}px)`;
}

const bands = Object.keys(layouts) as Band[];
const minimumWidths = { compact: 768, medium: 1152, large: 1360, wide: 1680 };

export function getHomeGalleryLayout() {
  const heights: Record<string, string> = {};
  const items = Array.from({ length: 15 }, () => ({ lengths: {} as Record<string, string>, sizes: ['calc(100vw - 32px)'] }));

  for (const band of bands) {
    const { tree, ratios } = layouts[band];
    const measured = measure(tree, ratios);
    const start = arrange(measured, 1000);
    const end = arrange(measured, 2000);
    heights[`--${band}-height`] = cssLength(formula(start.height, end.height));
    for (const [index, item] of items.entries()) {
      const from = start.items[index];
      const to = end.items[index];
      for (const key of ['x', 'y', 'width', 'height'] as const) {
        item.lengths[`--${band}-${key}`] = cssLength(formula(from[key], to[key]));
      }
      item.sizes.unshift(`(min-width: ${minimumWidths[band]}px) ${cssLength(formula(from.width, to.width), true)}`);
    }
  }
  return { heights, items: items.map(({ lengths, sizes }) => ({ lengths, sizes: sizes.join(', ') })) };
}
