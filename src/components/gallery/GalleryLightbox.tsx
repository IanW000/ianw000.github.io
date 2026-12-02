import { useEffect, useMemo, useState, type KeyboardEvent } from 'react';
import Lightbox, { ImageSlide, useContainerRect, useLightboxState, useMotionPreference, type ContainerRect } from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import type { GalleryItem } from './galleryTypes';
import Chevron from './GalleryChevron';
import AnimatedArtwork from './AnimatedArtwork';
import GalleryPlaybackControls from './GalleryPlaybackControls';
import styles from './gallery.module.css';

interface Props {
  label: string;
  items: readonly GalleryItem[];
  index: number;
  open: boolean;
  close: () => void;
  exited: () => void;
}

function keepFocusInViewer(event: KeyboardEvent<HTMLDivElement>) {
  if (event.key !== 'Tab' || event.defaultPrevented) return;

  const controls = [...event.currentTarget.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], [tabindex="0"]')]
    .filter((element) => element.tabIndex >= 0 && element.getClientRects().length > 0
      && getComputedStyle(element).visibility === 'visible');
  const edge = event.shiftKey ? controls[0] : controls.at(-1);
  const destination = event.shiftKey ? controls.at(-1) : controls[0];
  const active = event.currentTarget.ownerDocument.activeElement;
  if (destination && (active === edge || !controls.some((element) => element === active))) {
    event.preventDefault();
    destination.focus({ preventScroll: true });
  }
}

interface ArtworkFrameProps {
  artwork: GalleryItem;
  rect: ContainerRect;
  phase: 'settled' | 'pending' | 'incoming';
  active: boolean;
  animate: boolean;
  onReady: () => void;
  onFinished: () => void;
}

function ArtworkFrame({ artwork, rect, phase, active, animate, onReady, onFinished }: ArtworkFrameProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // An outgoing stage can be selected again before it has been removed.
    if (ready && phase === 'pending') onReady();
  }, [ready, phase, onReady]);

  const scale = Math.min(1, rect.width / artwork.display.width, rect.height / artwork.display.height);
  return (
    <div
      className={styles.frame}
      data-lightbox-frame={phase}
      aria-hidden={!active}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && phase === 'incoming') onFinished();
      }}
    >
      {artwork.animation ? (
        <AnimatedArtwork animation={artwork.animation} enabled={animate}
          style={{ width: artwork.display.width * scale, height: artwork.display.height * scale }}>
          <img src={artwork.display.src} alt={artwork.alt}
            onLoad={() => setReady(true)} onError={() => setReady(true)} />
        </AnimatedArtwork>
      ) : <ImageSlide
        slide={{ ...artwork.display, alt: artwork.alt }}
        offset={0}
        rect={rect}
        imageFit="contain"
        onLoad={() => setReady(true)}
        onError={() => setReady(true)}
        style={{ maxWidth: rect.width, maxHeight: rect.height, width: 'auto', height: 'auto' }}
        render={{
          iconLoading: () => <span role="status">Loading image…</span>,
          iconError: () => <span role="status">Image could not be loaded.</span>,
        }}
      />}
    </div>
  );
}

function ViewerContent({ items, open }: { items: readonly GalleryItem[]; open: boolean }) {
  const { currentIndex } = useLightboxState();
  const [stage, setStage] = useState<{ settled: number; incoming?: number }>({ settled: currentIndex });
  const reducedMotion = useMotionPreference();
  const settled = reducedMotion ? currentIndex : stage.settled;
  const incoming = reducedMotion ? undefined : stage.incoming;
  const next = incoming ?? (currentIndex === settled ? undefined : currentIndex);
  const item = items[incoming ?? settled];
  const { setContainerRef, containerRect } = useContainerRect<HTMLDivElement>();

  useEffect(() => {
    if (reducedMotion) setStage({ settled: currentIndex });
  }, [currentIndex, reducedMotion]);

  return (
    <>
      <div className={styles.imageArea} ref={setContainerRef} data-lightbox-image-area="">
        {containerRect && (next === undefined ? [settled] : [settled, next]).map((index) => {
          const artwork = items[index];
          return (
            <ArtworkFrame
              key={artwork.id}
              artwork={artwork}
              rect={containerRect}
              phase={index === settled ? 'settled' : index === incoming ? 'incoming' : 'pending'}
              active={index === (incoming ?? settled)}
              animate={open && index === currentIndex && index === (incoming ?? settled)}
              onReady={() => setStage((previous) => previous.incoming === undefined && previous.settled === settled
                ? { settled, incoming: index }
                : previous)}
              onFinished={() => setStage({ settled: index })}
            />
          );
        })}
        {open && settled === currentIndex && next === undefined && item.playback && (
          <GalleryPlaybackControls key={item.id} media={item.playback} title={item.title} />
        )}
      </div>
      <aside className={styles.information} aria-live="polite" aria-label="Artwork information" tabIndex={0}>
        <h2>{item.title}</h2>
        {item.description && <p>{item.description}</p>}
      </aside>
    </>
  );
}

export default function GalleryLightbox({ label, items, index, open, close, exited }: Props) {
  const slides = useMemo(() => items.map(({ display, alt }) => ({ ...display, alt })), [items]);

  return (
    <Lightbox
      open={open}
      close={close}
      index={index}
      slides={slides}
      labels={{ Lightbox: `${label} image viewer` }}
      on={{ exited }}
      carousel={{ finite: true, preload: 0, padding: 0, imageFit: 'contain' }}
      animation={{ navigation: 0, swipe: 0 }}
      controller={{ disableSwipeNavigation: true }}
      portal={{ container: { className: styles.viewer, onKeyDown: keepFocusInViewer } }}
      toolbar={{ buttons: ['close'] }}
      styles={{
        container: { backgroundColor: 'var(--color-surface)' },
        navigationPrev: { left: 'var(--lightbox-button-inset)', width: 'var(--lightbox-hit-size)', height: 'var(--lightbox-hit-size)', padding: 0 },
        navigationNext: { right: 'calc(30% + var(--lightbox-button-inset))', width: 'var(--lightbox-hit-size)', height: 'var(--lightbox-hit-size)', padding: 0 },
        toolbar: { top: 30, right: 30 },
      }}
      render={{
        // The carousel retains its navigation state. The artwork stays in the stationary controls layer.
        slide: () => <></>,
        controls: () => <ViewerContent items={items} open={open} />,
        iconPrev: () => <Chevron previous />,
        iconNext: () => <Chevron />,
      }}
    />
  );
}
