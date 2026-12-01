import type { GalleryItem } from '../components/gallery/galleryTypes';

const dimensions = [[840, 1080], [1200, 520], [790, 1200], [960, 960], [1150, 620],
  [1200, 700], [1100, 760], [890, 820], [1050, 600], [1100, 850]];

export const galleryCheckItems: GalleryItem[] = dimensions.map(([width, height], index) => {
  const id = `sample-${index + 1}`;
  const thumbnailVariants = [480, Math.min(960, width)].map((candidateWidth) => ({
    src: `/gallery-check/${id}-thumb-${candidateWidth}.svg`,
    width: candidateWidth,
    height: Math.round(height * candidateWidth / width),
  }));
  return {
    id,
    title: `Sample ${index + 1}`,
    alt: `Abstract test artwork ${index + 1}`,
    description: index % 2 === 0 ? 'Synthetic artwork for gallery verification.' : undefined,
    thumbnail: thumbnailVariants[0],
    thumbnailVariants,
    display: { src: `/gallery-check/${id}-display.svg`, width, height },
    sourceDimensions: { width, height },
  };
});
