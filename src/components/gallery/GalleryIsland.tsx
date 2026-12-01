import { useRef, useState, type CSSProperties } from 'react';
import { RowsPhotoAlbum, type Photo, type RowsPhotoAlbumProps } from 'react-photo-album';
import SSR from 'react-photo-album/ssr';
import 'react-photo-album/rows.css';
import GalleryLightbox from './GalleryLightbox';
import type { GalleryItem } from './galleryTypes';
import { observeGalleryReveal } from './galleryReveal';
import styles from './gallery.module.css';

interface Props {
  label: string;
  items: readonly GalleryItem[];
  defaultContainerWidth: number;
  ssrWidths?: number[];
  spacing?: number;
  radius?: number;
  targetRowHeight?: number;
  reveal?: boolean;
}

function ContinuousRows<T extends Photo>({ breakpoints: _breakpoints, ...props }: RowsPhotoAlbumProps<T>) {
  // SSR injects layout widths. Measure the actual width after hydration.
  return <RowsPhotoAlbum {...props} />;
}

export default function GalleryIsland({
  label, items, defaultContainerWidth, ssrWidths, spacing = 20, radius = 0, targetRowHeight = 260, reveal = true,
}: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLAnchorElement | null>(null);
  const photos = items.map((item, index) => ({
    ...item.thumbnail,
    ...item.sourceDimensions,
    key: item.id,
    href: item.display.src,
    label: `View ${item.title}`,
    alt: item.alt,
    srcSet: item.thumbnailVariants ? [...item.thumbnailVariants] : undefined,
    index,
  }));

  const album = (
      <ContinuousRows
        photos={photos}
        defaultContainerWidth={defaultContainerWidth}
        targetRowHeight={targetRowHeight}
        spacing={spacing}
        componentsProps={{ image: { loading: 'lazy', decoding: 'async' } }}
        render={{
          track: (props) => <div {...props} data-gallery-row="" />,
          image: (props, { photo }) => (
            <img {...props} srcSet={photo.srcSet?.map(({ src, width }) => `${src} ${width}w`).join(', ')} />
          ),
          link: (props, { photo }) => (
            <a {...props} ref={reveal ? observeGalleryReveal : undefined} data-gallery-item={photo.key} onClick={(event) => {
              if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey
                || event.shiftKey || event.altKey) return;
              event.preventDefault();
              trigger.current = event.currentTarget;
              setIndex(photo.index);
              setOpen(true);
            }} />
          ),
        }}
      />
  );

  return (
    <div role="region" aria-label={label} className={styles.gallery} style={{ '--gallery-radius': `${radius}px` } as CSSProperties}>
      {ssrWidths ? <SSR breakpoints={ssrWidths}>{album}</SSR> : album}
      {index !== null && (
        <GalleryLightbox
          {...{ label, items, index, open }}
          close={() => setOpen(false)}
          exited={() => {
            setIndex(null);
            trigger.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </div>
  );
}
