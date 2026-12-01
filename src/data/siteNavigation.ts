export const navigationItems = [
  { id: 'home', label: 'HOME', width: 76 },
  { id: 'game', label: 'GAME', width: 75 },
  { id: 'graphic', label: 'GRAPHIC', width: 99 },
  { id: 'ui-ux', label: 'UI/UX', width: 76 },
  { id: 'about', label: 'ABOUT', width: 86 },
  { id: 'contact', label: 'CONTACT', width: 103 },
] as const;

export type NavigationItemId = (typeof navigationItems)[number]['id'];
export type PageNavigationId = Exclude<NavigationItemId, 'contact'>;

export const siteDestinations = {
  home: '/',
  game: '/game/',
  graphic: '/graphic/',
  'ui-ux': '/ui-ux/',
  about: '/about/',
  contact: '/about/#contact',
} as const satisfies Readonly<Record<NavigationItemId, string>>;
