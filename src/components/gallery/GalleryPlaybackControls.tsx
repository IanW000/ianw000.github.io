import { useEffect, useRef, useState } from 'react';
import type { GalleryPlayback } from './galleryTypes';
import styles from './gallery.module.css';

export default function GalleryPlaybackControls({ media, title }: { media: GalleryPlayback; title: string }) {
  const [active, setActive] = useState(false);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const changedByUser = useRef(false);
  const action = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (changedByUser.current) action.current?.focus({ preventScroll: true });
  }, [active, failed]);

  function start() {
    changedByUser.current = true;
    setFailed(false);
    setLoading(true);
    setActive(true);
  }

  if (!active || failed) {
    return (
      <div className={styles.playbackPrompt}>
        {failed && <span role="status">Video could not be loaded.</span>}
        <button ref={action} type="button" onClick={start}>{failed ? 'Retry' : 'Play'} {title}</button>
      </div>
    );
  }

  const ratio = media.width / media.height;
  const dimensions = { width: `min(100%, ${ratio * 100}cqh)`, aspectRatio: ratio };
  return (
    <div className={styles.playback}>
      {loading && <span role="status">Loading video…</span>}
      {media.kind === 'mp4' ? (
        <video src={media.src} style={dimensions} aria-label={title} controls autoPlay playsInline tabIndex={0}
          onLoadedData={() => setLoading(false)} onError={() => { setFailed(true); setLoading(false); }} />
      ) : (
        <iframe src={`https://www.youtube-nocookie.com/embed/${media.id}?autoplay=1&playsinline=1&start=${media.start ?? 0}`}
          style={dimensions} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen
          onLoad={() => setLoading(false)} onError={() => { setFailed(true); setLoading(false); }} tabIndex={0} />
      )}
      <button ref={action} className={styles.stopPlayback} type="button" onClick={() => setActive(false)}>Stop video</button>
    </div>
  );
}
