import { useEffect, useId, useState } from 'react';
import { mediaTitle } from '../gallery/mediaTitle';
import Chevron from '../gallery/GalleryChevron';
import galleryStyles from '../gallery/gallery.module.css';
import GalleryPlaybackControls from '../gallery/GalleryPlaybackControls';
import type { GalleryImage, GalleryPlayback } from '../gallery/galleryTypes';
import '../../styles/videoGallery.css';

type VideoItem = { id: string; title: string; poster?: GalleryImage; thumbnail?: GalleryImage; playback?: GalleryPlayback };
const toPlayback = (video: VideoItem): GalleryPlayback =>
  video.playback ?? { kind: 'youtube', id: video.id, width: 1920, height: 1080 };
function directUrl(video: VideoItem) {
  const media = toPlayback(video);
  return media.kind === 'mp4' ? media.src
    : `https://www.youtube.com/watch?v=${media.id}${media.start === undefined ? '' : `&t=${media.start}s`}`;
}
const activationEvent = 'project-video-activation';

export default function ProjectVideoIsland({ label, items }: {
  label: string;
  items: readonly VideoItem[];
}) {
  const [index, setIndex] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const [playerVersion, setPlayerVersion] = useState(0);
  const id = useId();

  useEffect(() => {
    setHydrated(true);
    const stopSibling = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== id) setPlayerVersion((value) => value + 1);
    };
    window.addEventListener(activationEvent, stopSibling);
    const stopForGallery = (event: Event) => {
      if (event.target instanceof Element && event.target.closest('main')) {
        setPlayerVersion((value) => value + 1);
      }
    };
    window.addEventListener('gallery-viewer-open', stopForGallery);
    return () => {
      window.removeEventListener(activationEvent, stopSibling);
      window.removeEventListener('gallery-viewer-open', stopForGallery);
    };
  }, [id]);

  const announce = () => window.dispatchEvent(new CustomEvent(activationEvent, { detail: id }));
  const selected = items[index];
  const selectedTitle = mediaTitle(selected.title);

  return (
    <section className="project-video-gallery" aria-label={label}>
      <div className={items.length > 1 ? 'project-video-grid' : undefined}>
        <div className="project-video-stage">
          {selected.poster && <img src={selected.poster.src} width={selected.poster.width} height={selected.poster.height}
            alt="" loading="lazy" decoding="async" />}
          {hydrated && (
            <GalleryPlaybackControls key={`${selected.id}-${playerVersion}`} media={toPlayback(selected)}
              title={selectedTitle} onActivate={announce} />
          )}
          {items.length > 1 && [-1, 1].map((step) => (
            <button key={step} type="button"
              className={`${galleryStyles.overlayArrow} ${step < 0 ? galleryStyles.overlayPrevious : galleryStyles.overlayNext}`}
              aria-label={step < 0 ? 'Previous video' : 'Next video'}
              disabled={!hydrated || index + step < 0 || index + step >= items.length}
              onClick={() => setIndex(index + step)}>
              <Chevron previous={step < 0} />
            </button>
          ))}
        </div>
        {items.length > 1 && <div className="project-video-rail" role="group" aria-label="Select video">
          {items.map((video, position) => (
            <button key={video.id} type="button" disabled={!hydrated} aria-label={mediaTitle(video.title)}
              aria-pressed={index === position} onClick={() => setIndex(position)}>
              {video.thumbnail && <img src={video.thumbnail.src} width={video.thumbnail.width} height={video.thumbnail.height}
                alt="" loading="lazy" decoding="async" />}
            </button>
          ))}
        </div>}
      </div>
      <p className="project-video-announcement" aria-live="polite">{selectedTitle}</p>
      <noscript>
        <ul>{items.map((video) => <li key={video.id}><a href={directUrl(video)}>{mediaTitle(video.title)}{video.playback?.kind !== 'mp4' && ' on YouTube'}</a></li>)}</ul>
      </noscript>
    </section>
  );
}
