import { defaultLocale, type Locale } from './config.ts';

const PT_PREFIX = /^\/pt(?=\/|$)/;

/** Path of the image shown when a page is shared, from the path of the page. */
export const shareImagePath = (path: string) => `/og${path}index.png`;

/** Returns the path of the same page in the given language. */
export function localizePath(path: string, locale: Locale): string {
  const basePath = path.replace(PT_PREFIX, '') || '/';
  return locale === defaultLocale ? basePath : `/${locale}${basePath}`;
}
