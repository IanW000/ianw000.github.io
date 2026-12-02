import { useEffect, useRef, useState } from 'react';
import type { GalleryPlayback } from './galleryTypes';
import styles from './gallery.module.css';

export default function GalleryPlaybackControls({ media, title, onActivate, fallbackHref }: {
  media: GalleryPlayback; title: string; onActivate?: () => void; fallbackHref?: string;
}) {
  const [active, setActive] = useState(false);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const changedByUser = useRef(false);
  const action = useRef<HTMLButtonElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (changedByUser.current) action.current?.focus({ preventScroll: true });
  }, [active, failed]);

  function start() {
    onActivate?.();
    changedByUser.current = true;
    setFailed(false);
    setPaused(false);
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
        {failed && fallbackHref && <a className={styles.videoFallback} href={fallbackHref}>View on YouTube</a>}
      </div>
    );
  }

  const ratio = media.width / media.height;
  const dimensions = { width: `min(100%, ${ratio * 100}cqh)`, aspectRatio: ratio };
  return (
    <div className={styles.playback}>
      {loading && <span role="status">Loading video…</span>}
      {media.kind === 'mp4' ? (
        <video ref={player} src={media.src} style={dimensions} aria-label={title} controls autoPlay playsInline loop={media.loop} tabIndex={0}
          onPlay={() => setPaused(false)} onPause={() => setPaused(true)} onEnded={() => setPaused(true)}
          onLoadedData={() => setLoading(false)} onError={() => { setFailed(true); setLoading(false); }} />
      ) : (
        <iframe src={`https://www.youtube-nocookie.com/embed/${media.id}?autoplay=1&playsinline=1${media.start === undefined ? '' : `&start=${media.start}`}`}
          style={dimensions} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen
          onLoad={() => setLoading(false)} onError={() => { setFailed(true); setLoading(false); }} tabIndex={0} />
      )}
      {media.kind === 'mp4' && !loading && <button className={`${styles.playbackIcon} ${paused ? styles.resumePlayback : styles.pausePlayback}`}
        type="button" aria-label={`${paused ? 'Resume' : 'Pause'} ${title}`}
        onClick={() => {
          if (player.current?.paused) void player.current.play().catch(() => setPaused(true));
          else player.current?.pause();
        }}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paused ? 'M8 4v16l13-8z' : 'M7 5h4v14H7zm6 0h4v14h-4z'} /></svg>
      </button>}
      <button ref={action} className={`${styles.playbackIcon} ${styles.stopPlayback}`} type="button"
        aria-label="Stop video" onClick={() => setActive(false)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h12v12H6z" /></svg>
      </button>
    </div>
  );
}
