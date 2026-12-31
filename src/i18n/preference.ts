import { isLocale, type Locale } from './config.ts';

const STORAGE_KEY = 'was-lang';

/** Reads the saved choice, or `null` if there is none or storage is unavailable. */
export function readPreference(): Locale | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return isLocale(value) ? value : null;
  } catch {
    return null;
  }
}

export function savePreference(locale: Locale): void {
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Storage is blocked: the site still works, the choice is just not remembered.
  }
}

interface BannerContext {
  pageLocale: Locale;
  stored: Locale | null;
  browserLanguage: string | undefined;
}

/** An explicit choice always wins over the browser language. */
export function shouldSuggestPortuguese({
  pageLocale,
  stored,
  browserLanguage,
}: BannerContext): boolean {
  if (pageLocale === 'pt') return false;
  if (stored !== null) return stored === 'pt';
  return /^pt(-|$)/i.test(browserLanguage ?? '');
}
