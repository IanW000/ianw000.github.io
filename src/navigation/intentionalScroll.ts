import { siteDestinations } from '../data/siteNavigation';
import { cancelScroll, scrollToDestination } from './smoothScroll';

const contactPath = siteDestinations.about;
const contactHash = '#contact';
const arrivalKey = 'scroll-to';
const contact = document.getElementById('contact');
const home = document.querySelector<HTMLElement>('[data-home-document]');
const main = document.querySelector('main');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

function contactPosition() {
  if (!contact) return scrollY;
  const offset = parseFloat(getComputedStyle(contact).scrollMarginBlockStart) || 0;
  const maximum = document.documentElement.scrollHeight - innerHeight;
  return Math.max(0, Math.min(maximum, scrollY + contact.getBoundingClientRect().top - offset));
}

function moveToContact() {
  contact?.focus({ preventScroll: true });
  scrollToDestination(contactPosition, { ready: motion.matches ? undefined : document.fonts.ready });
}

const arrival = new URL(location.href);
if (contact && arrival.searchParams.get(arrivalKey) === 'contact' && !arrival.hash) {
  arrival.searchParams.delete(arrivalKey);
  arrival.hash = contactHash;
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  // Keep the arrival fragment-free through the browser's initial scroll pass.
  const loaded = document.readyState === 'complete' ? Promise.resolve()
    : new Promise<void>((resolve) => window.addEventListener('load', () => resolve(), { once: true }));
  const ready = Promise.all([loaded, document.fonts.ready])
    .then(() => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())))
    .then(() => {
      history.replaceState(history.state, '', arrival);
    });
  if (!navigation || navigation.type === 'navigate') {
    scrollToDestination(contactPosition, { ready, onStart: () => contact.focus({ preventScroll: true }) });
  } else {
    void ready.then(() => contact.scrollIntoView());
  }
}

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
  if (!link || link.hasAttribute('download') || (link.target && link.target.toLowerCase() !== '_self')) return;
  const href = link.getAttribute('href');
  const topLink = link.matches('[data-back-to-top]');
  const onHome = !!home && href === home.dataset.homeDocument && link.closest('[data-site-header], [data-home-footer]');

  if (topLink || onHome) {
    event.preventDefault();
    if (topLink) {
      if (!home && location.hash !== '#top') history.pushState(history.state, '', '#top');
      main?.setAttribute('tabindex', '-1');
      main?.focus({ preventScroll: true });
    }
    scrollToDestination(() => 0);
  } else if (href === siteDestinations.contact) {
    if (contact) {
      event.preventDefault();
      if (location.hash !== contactHash) history.pushState(history.state, '', contactHash);
      moveToContact();
    } else if (!motion.matches) {
      event.preventDefault();
      const destination = new URL(contactPath, location.origin);
      destination.searchParams.set(arrivalKey, 'contact');
      location.assign(destination);
    }
  }
});

window.addEventListener('pagehide', cancelScroll);
window.addEventListener('popstate', () => {
  cancelScroll();
  if (contact && location.hash === contactHash) {
    // Preserve the accepted fragment alignment after native history restoration.
    requestAnimationFrame(() => {
      if (location.hash !== contactHash) return;
      contact.scrollIntoView({ block: 'start', behavior: 'instant' });
      contact.focus({ preventScroll: true });
    });
  }
});
