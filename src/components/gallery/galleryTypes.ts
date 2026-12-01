import type { ImageMetadata } from 'astro';

export interface GalleryImage {
  src: string;
  width: number;
  height: number;
}

export interface GalleryItem {
  id: string;
  thumbnail: GalleryImage;
  thumbnailVariants?: readonly GalleryImage[];
  display: GalleryImage;
  sourceDimensions: { width: number; height: number };
  title: string;
  description?: string;
  alt: string;
}

export interface GallerySource {
  id: string;
  image: ImageMetadata;
  title: string;
  description?: string;
  alt: string;
  displayFormat?: 'webp' | 'png';
  displayLongEdge?: number;
}
