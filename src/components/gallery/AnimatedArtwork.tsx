import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { GalleryAnimation } from './galleryTypes';
import styles from './gallery.module.css';

export default function AnimatedArtwork({ animation, children, enabled, style }: {
  animation: GalleryAnimation;
  children: ReactNode;
  enabled: boolean;
  style?: CSSProperties;
}) {
  const surface = useRef<HTMLSpanElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [available, setAvailable] = useState(false);
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = surface.current;
    if (!element) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const update = () => setAvailable(visible && !document.hidden && !motion.matches);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio > 0;
      update();
    }, { threshold: [0, 0.01] });
    observer.observe(element);
    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  useEffect(() => {
    if (!available) {
      setRequested(false);
      setReady(false);
    } else if (enabled) {
      setRequested(true);
    }
  }, [available, enabled]);

  const mounted = available && requested;
  const running = mounted && enabled;
  useEffect(() => {
    const element = video.current;
    if (!mounted || !element) return;
    element.src = animation.src;
    return () => {
      element.pause();
      element.removeAttribute('src');
      element.load();
    };
  }, [animation.src, mounted]);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (running) void element.play().catch(() => {});
    else element.pause();
  }, [running]);

  return (
    <span ref={surface} className={styles.animatedArtwork} data-animated-artwork="" style={style}>
      {children}
      {mounted && animation.kind === 'mp4' && (
        <video ref={video} muted loop playsInline preload="metadata" aria-hidden="true"
          data-animation-ready={ready ? 'true' : undefined}
          onPlaying={() => setReady(true)} onError={() => setReady(false)} />
      )}
      {running && animation.kind === 'image' && (
        <img src={animation.src} alt="" aria-hidden="true" data-animated-image="" />
      )}
    </span>
  );
}
