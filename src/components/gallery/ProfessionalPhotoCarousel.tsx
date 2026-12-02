import { useEffect, useRef, type MouseEvent } from 'react';
import Chevron from './GalleryChevron';
import AnimatedArtwork from './AnimatedArtwork';
import type { GalleryItem } from './galleryTypes';
import styles from './gallery.module.css';

interface Props {
  items: readonly GalleryItem[];
  viewerOpen: boolean;
  openArtwork: (event: MouseEvent<HTMLAnchorElement>, index: number, returnTarget?: HTMLAnchorElement) => void;
}

const pixelsPerSecond = 51;
const stepDuration = 350;

function wrapPosition(position: number, width: number) {
  const lower = width / 2;
  return lower + (((position - lower) % width) + width) % width;
}

export default function ProfessionalPhotoCarousel({ items, viewerOpen, openArtwork }: Props) {
  const surface = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const canonical = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const movement = useRef<{ from: number; to: number; start: number } | null>(null);
  const viewer = useRef(viewerOpen);
  viewer.current = viewerOpen;

  function move(direction: number) {
    const element = track.current;
    const set = canonical.current;
    if (!element || !set) return;
    const width = set.offsetWidth;
    const from = element.scrollLeft;
    if (!width) return;
    const to = from + direction * Math.round(Math.min(element.clientWidth * 0.65, width / 2));
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      position.current = wrapPosition(to, width);
      element.scrollLeft = position.current;
      return;
    }
    movement.current = { from, to, start: performance.now() };
  }

  useEffect(() => {
    const element = track.current;
    const shell = surface.current;
    const set = canonical.current;
    if (!element || !shell || !set) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let onscreen = false;
    let frame = 0;
    let last = 0;
    let width = 0;

    function tick(now: number) {
      if (!element || !shell) return;
      frame = requestAnimationFrame(tick);
      const elapsed = last ? Math.min(now - last, 50) : 0;
      last = now;
      if (document.hidden || !onscreen || viewer.current || !width) return;
      const step = movement.current;
      if (step) {
        const fraction = Math.min((now - step.start) / stepDuration, 1);
        position.current = step.from + (step.to - step.from) * (1 - (1 - fraction) ** 3);
        if (fraction === 1) movement.current = null;
      } else if (!motion.matches && !shell.matches(':hover, :has(:focus-visible)')) {
        if (Math.abs(element.scrollLeft - position.current) > 2) position.current = element.scrollLeft;
        position.current += elapsed * pixelsPerSecond / 1000;
      } else {
        return;
      }
      // Each neighboring copy is visually identical at exactly one cycle.
      const normalized = wrapPosition(position.current, width);
      if (step && movement.current && Math.abs(normalized - position.current) > 0.1) {
        const offset = normalized - position.current;
        step.from += offset;
        step.to += offset;
      }
      position.current = normalized;
      element.scrollLeft = normalized;
    }
    function resize() {
      if (!set || !element) return;
      const next = set.offsetWidth;
      if (next === width) return;
      position.current = width ? position.current * next / width : next;
      width = next;
      movement.current = null;
      element.scrollLeft = position.current;
    }
    const visibility = new IntersectionObserver(([entry]) => {
      onscreen = entry.isIntersecting;
      if (onscreen && !frame) frame = requestAnimationFrame(tick);
      if (!onscreen && frame) { cancelAnimationFrame(frame); frame = 0; last = 0; }
    });
    const geometry = new ResizeObserver(resize);
    resize();
    visibility.observe(shell);
    geometry.observe(set);
    return () => { cancelAnimationFrame(frame); visibility.disconnect(); geometry.disconnect(); };
  }, []);

  return (
    <div className={styles.photoCarousel} ref={surface}>
      <div className={styles.photoTrack} ref={track} data-professional-carousel="">
        {[-1, 0, 1].map((copy) => (
          <div className={styles.photoSet} key={copy} ref={copy === 0 ? canonical : undefined}
            aria-hidden={copy !== 0 ? true : undefined} data-photo-set={copy}>
            {items.map((item, index) => {
              const poster = <img src={item.thumbnail.src}
                srcSet={item.thumbnailVariants?.map(({ src, width }) => `${src} ${width}w`).join(', ')}
                sizes="50vw" alt={copy === 0 ? item.alt : ''} width={item.thumbnail.width}
                height={item.thumbnail.height} loading="lazy" draggable={false} />;
              return (
              <a key={item.id} href={item.display.src} aria-label={`View ${item.title}`}
                tabIndex={copy === 0 ? undefined : -1}
                style={{ aspectRatio: `${item.sourceDimensions.width} / ${item.sourceDimensions.height}` }}
                data-gallery-item={copy === 0 ? item.id : undefined}
                onFocus={(event) => {
                  const strip = track.current;
                  if (!strip || copy !== 0) return;
                  const { left, right } = event.currentTarget.getBoundingClientRect();
                  const bounds = strip.getBoundingClientRect();
                  if (left < bounds.left || right > bounds.right) {
                    strip.scrollLeft += left - bounds.left;
                    position.current = strip.scrollLeft;
                  }
                }}
                onClick={(event) => {
                  const original = canonical.current?.children[index] as HTMLAnchorElement | undefined;
                  openArtwork(event, index, original);
                }}>
                {item.animation
                  ? <AnimatedArtwork animation={item.animation} enabled={!viewerOpen}>{poster}</AnimatedArtwork>
                  : poster}
              </a>
              );
            })}
          </div>
        ))}
      </div>
      <button className={`${styles.overlayArrow} ${styles.overlayPrevious}`} type="button"
        aria-label="Previous screenshots" onClick={() => move(-1)}><Chevron previous /></button>
      <button className={`${styles.overlayArrow} ${styles.overlayNext}`} type="button"
        aria-label="Next screenshots" onClick={() => move(1)}><Chevron /></button>
    </div>
  );
}
