import { useEffect, useRef, useState } from 'react';
import type { GalleryPlayback } from './galleryTypes';
import styles from './gallery.module.css';

export default function GalleryPlaybackControls({ media, title, onActivate }: {
  media: GalleryPlayback; title: string; onActivate?: () => void;
}) {
  const [active, setActive] = useState(false);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const action = useRef<HTMLButtonElement>(null);
  const player = useRef<HTMLVideoElement | HTMLIFrameElement | null>(null);

  useEffect(() => {
    if (active) (failed ? action.current : player.current)?.focus({ preventScroll: true });
  }, [active, failed]);

  function attachPlayer(element: HTMLVideoElement | HTMLIFrameElement | null) {
    player.current = element;
  }

  function reportFailure() {
    setFailed(true);
    setLoading(false);
  }

  function start() {
    onActivate?.();
    setFailed(false);
    setLoading(true);
    setActive(true);
  }

  if (!active || failed) {
    return (
      <div className={styles.playbackPrompt}>
        {failed && <span role="status">Video could not be loaded.</span>}
        <button ref={action} type="button" className={styles.playbackIcon}
          aria-label={`${failed ? 'Retry' : 'Play'} ${title}`} onClick={start}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4v16l13-8z" /></svg>
        </button>
        {failed && media.kind === 'youtube' && (
          <a className={styles.videoFallback} href={`https://www.youtube.com/watch?v=${media.id}${media.start === undefined ? '' : `&t=${media.start}s`}`}>View on YouTube</a>
        )}
      </div>
    );
  }

  const ratio = media.width / media.height;
  const dimensions = { width: `min(100%, ${ratio * 100}cqh)`, aspectRatio: ratio };
  return (
    <div className={styles.playback}>
      {loading && <span role="status">Loading video…</span>}
      {media.kind === 'mp4' ? (
        <video ref={attachPlayer} src={media.src} style={dimensions} aria-label={title} controls autoPlay playsInline loop={media.loop} tabIndex={0}
          onKeyDown={(event) => {
            // Seeking and other native shortcuts belong to the player.
            if (event.key !== 'Escape' && event.key !== 'Tab') event.stopPropagation();
          }}
          onLoadedData={() => setLoading(false)} onError={reportFailure} />
      ) : (
        <iframe ref={attachPlayer} src={`https://www.youtube-nocookie.com/embed/${media.id}?autoplay=1&playsinline=1${media.start === undefined ? '' : `&start=${media.start}`}`}
          style={dimensions} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen
          onLoad={() => setLoading(false)} onError={reportFailure} tabIndex={0} />
      )}
    </div>
  );
}
