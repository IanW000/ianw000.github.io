export const scrollDuration = 800;

export function easeInOutCubic(progress: number) {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
}

let pending: AbortController | undefined;

export function cancelScroll() {
  pending?.abort();
}

export function scrollToDestination(destination: () => number, options: {
  ready?: Promise<unknown>;
  onStart?: () => void;
} = {}) {
  const { ready, onStart } = options;
  cancelScroll();
  const operation = new AbortController();
  pending = operation;
  let frame = 0;
  let readyToMove = false;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const move = (top: number) => scrollTo({ top, behavior: 'instant' });
  const cancel = () => operation.abort();
  const scrollKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']);

  for (const input of ['wheel', 'touchstart', 'pointerdown']) {
    window.addEventListener(input, cancel, { passive: true, signal: operation.signal });
  }
  window.addEventListener('keydown', (event) => {
    if (!event.defaultPrevented && scrollKeys.has(event.key)) cancel();
  }, { signal: operation.signal });
  motion.addEventListener('change', () => {
    if (motion.matches && readyToMove) {
      move(destination());
      cancel();
    }
  }, { signal: operation.signal });
  operation.signal.addEventListener('abort', () => {
    cancelAnimationFrame(frame);
    if (pending === operation) pending = undefined;
  }, { once: true });

  function start() {
    if (operation.signal.aborted) return;
    readyToMove = true;
    onStart?.();
    const from = scrollY;
    const distance = destination() - from;
    if (motion.matches || Math.abs(distance) < 1) {
      move(destination());
      cancel();
      return;
    }
    let started: number | undefined;
    function tick(now: number) {
      started ??= now;
      const progress = Math.min(1, (now - started) / scrollDuration);
      move(progress === 1 ? destination() : from + distance * easeInOutCubic(progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
      else cancel();
    }
    frame = requestAnimationFrame(tick);
  }
  if (ready) void ready.then(start, start);
  else start();
}
