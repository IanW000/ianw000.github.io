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
  animation?: GalleryAnimation;
  playback?: GalleryPlayback;
}

export type GalleryAnimation = { kind: 'mp4' | 'image'; src: string };

export type GalleryPlayback =
  | { kind: 'mp4'; src: string; width: number; height: number; loop?: boolean }
  | { kind: 'youtube'; id: string; start?: number; width: number; height: number };

export interface GallerySource {
  id: string;
  image: ImageMetadata;
  title: string;
  description?: string;
  alt: string;
  displayFormat?: 'webp' | 'png';
  displayLongEdge?: number;
  animation?: GalleryAnimation;
  playback?: GalleryPlayback;
}

export interface GalleryLayout {
  heights: Record<string, string>;
  items: { lengths: Record<string, string>; sizes: string }[];
}
