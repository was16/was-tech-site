import type { UIKey } from './ui.ts';

/** Header links, as English paths. Each story adds its page here once it exists. */
export const navigation: { path: string; label: UIKey }[] = [
  { path: '/', label: 'nav.home' },
  { path: '/services/', label: 'nav.services' },
  { path: '/projects/', label: 'nav.projects' },
  { path: '/about/', label: 'nav.about' },
  { path: '/contact/', label: 'nav.contact' },
];
