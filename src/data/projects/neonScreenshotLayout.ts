import { mixedGalleryLayout, row, stack } from '../../components/gallery/mixedGalleryLayout';

// Use the source aspect ratios. The desktop bands retain the first-pair and
// landscape stacks visible in Wix. Ultrawide uses the owner's four-group reference.
const ratios = [[600,338], [800,450], [600,338], [600,308], [600,338], [1,1], [1,1], [1,1], [1,1]];
const landscapePair = row(0, 1);
const landscapeGroup = stack(landscapePair, 2);
const landscapeStack = stack(3, 4);
const squareGroup = stack(5, row(6, 7));

export const neonScreenshotLayout = mixedGalleryLayout({
  compact: { tree: stack(landscapePair, row(2, landscapeStack), row(squareGroup, 8)), ratios },
  medium: { tree: stack(row(landscapeGroup, landscapeStack), row(squareGroup, 8)), ratios },
  large: { tree: stack(row(landscapeGroup, landscapeStack), row(stack(5, 6), 7, 8)), ratios },
  wide: { tree: row(landscapeGroup, landscapeStack, squareGroup, 8), ratios },
});
