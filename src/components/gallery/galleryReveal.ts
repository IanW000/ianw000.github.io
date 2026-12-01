let observer: IntersectionObserver | undefined;

export function observeGalleryReveal(link: HTMLAnchorElement | null) {
  if (!link || typeof IntersectionObserver === 'undefined' || !link.getClientRects().length) return;

  observer ??= new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!(target instanceof HTMLElement) || target.closest('[inert]') || !target.getClientRects().length) continue;
      if (isIntersecting && target.dataset.galleryReveal === 'waiting') target.dataset.galleryReveal = 'entering';
      if (!isIntersecting) target.dataset.galleryReveal = 'waiting';
    }
  });

  const bounds = link.getBoundingClientRect();
  const inViewport = bounds.bottom > 0 && bounds.top < innerHeight && bounds.right > 0 && bounds.left < innerWidth;
  // Keep visible SSR artwork visible during hydration.
  link.dataset.galleryReveal = inViewport ? 'visible' : 'waiting';
  const activeObserver = observer;
  activeObserver.observe(link);
  return () => {
    activeObserver.unobserve(link);
    delete link.dataset.galleryReveal;
  };
}
