import { useMemo, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { RowsPhotoAlbum, type Photo, type RowsPhotoAlbumProps } from 'react-photo-album';
import SSR from 'react-photo-album/ssr';
import 'react-photo-album/rows.css';
import GalleryLightbox from './GalleryLightbox';
import ProfessionalPhotoCarousel from './ProfessionalPhotoCarousel';
import AnimatedArtwork from './AnimatedArtwork';
import { mediaTitle } from './mediaTitle';
import type { GalleryItem, GalleryLayout } from './galleryTypes';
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
  homeLayout?: GalleryLayout;
  measuredLayout?: GalleryLayout;
  captionedColumns?: boolean;
  carousel?: false | 'strip';
  photoHeight?: string;
}

function ContinuousRows<T extends Photo>({ breakpoints: _breakpoints, ...props }: RowsPhotoAlbumProps<T>) {
  // SSR injects layout widths. Measure the actual width after hydration.
  return <RowsPhotoAlbum {...props} />;
}

export default function GalleryIsland({
  label, items: sources, defaultContainerWidth, ssrWidths, spacing = 20, radius = 0, targetRowHeight = 260, reveal = true,
  homeLayout, measuredLayout, captionedColumns = false, carousel = false, photoHeight,
}: Props) {
  const mixedLayout = homeLayout ?? measuredLayout;
  const items = useMemo(() => sources.map((item) => ({
    ...item, title: mediaTitle(item.title), alt: mediaTitle(item.alt),
  })), [sources]);
  const [index, setIndex] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLAnchorElement | null>(null);

  function renderPoster(item: GalleryItem, poster: ReactNode, enabled = true) {
    return item.animation
      ? <AnimatedArtwork animation={item.animation} enabled={!open && enabled}>{poster}</AnimatedArtwork>
      : poster;
  }

  function destination(item: GalleryItem) {
    const { playback } = item;
    if (playback?.kind === 'mp4') return playback.src;
    if (playback?.kind === 'youtube') return `https://www.youtube.com/watch?v=${playback.id}${playback.start ? `&t=${playback.start}s` : ''}`;
    return item.display.src;
  }
  function openArtwork(event: MouseEvent<HTMLAnchorElement>, index: number, returnTarget = event.currentTarget) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey
      || event.shiftKey || event.altKey) return;
    event.preventDefault();
    event.currentTarget.dispatchEvent(new Event('gallery-viewer-open', { bubbles: true }));
    trigger.current = returnTarget;
    setIndex(index);
    setOpen(true);
  }

  const photos = items.map((item, index) => ({
    ...item.thumbnail,
    ...item.sourceDimensions,
    key: item.id,
    href: destination(item),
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
            renderPoster(items[photo.index],
              <img {...props} srcSet={photo.srcSet?.map(({ src, width }) => `${src} ${width}w`).join(', ')} />)
          ),
          link: (props, { photo }) => (
            <a {...props} ref={reveal ? observeGalleryReveal : undefined} data-gallery-item={photo.key}
              onClick={(event) => openArtwork(event, photo.index)} />
          ),
        }}
      />
  );

  return (
    <div role="region" aria-label={label} className={styles.gallery}
      style={{ '--gallery-radius': `${radius}px`, '--professional-photo-height': photoHeight } as CSSProperties}>
      {carousel === 'strip' ? (
        <ProfessionalPhotoCarousel items={items} viewerOpen={open} openArtwork={openArtwork} />
      ) : mixedLayout || captionedColumns ? (
        <div className={styles.homeContainer}>
          <div className={captionedColumns ? styles.captionedColumns : styles.homeMixed} data-home-gallery={homeLayout ? '' : undefined}
            data-measured-gallery={measuredLayout ? '' : undefined}
            style={mixedLayout?.heights as CSSProperties}>
            {items.map((item, index) => {
              const { id, title, alt, thumbnail, thumbnailVariants } = item;
              const { lengths, sizes } = mixedLayout?.items[index] ?? {
                sizes: '(min-width: 1000px) calc(50vw - 60px), (min-width: 768px) calc(46vw - 20px), calc(100vw - 36px)',
              };
              return (
                <a key={id} href={destination(item)} aria-label={`View ${title}`} data-gallery-item={id}
                  style={lengths as CSSProperties} ref={reveal ? observeGalleryReveal : undefined}
                  onClick={(event) => openArtwork(event, index)}>
                  {captionedColumns && <span className={styles.tileCaption}>{title}</span>}
                  {renderPoster(items[index], <img src={thumbnail.src} width={thumbnail.width} height={thumbnail.height} alt={alt}
                    srcSet={thumbnailVariants?.map(({ src, width }) => `${src} ${width}w`).join(', ')}
                    sizes={sizes} loading="lazy" decoding="async" />)}
                </a>
              );
            })}
          </div>
        </div>
      ) : ssrWidths ? <SSR breakpoints={ssrWidths}>{album}</SSR> : album}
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
