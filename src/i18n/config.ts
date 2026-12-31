export const locales = ['en', 'pt'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

/** Codes for `lang` and `hreflang`; URL prefixes stay `en` and `pt`. */
export const htmlLang: Record<Locale, string> = { en: 'en', pt: 'pt-BR' };

export const isLocale = (value: unknown): value is Locale =>
  locales.some((locale) => locale === value);

export const otherLocale = (locale: Locale): Locale => (locale === 'en' ? 'pt' : 'en');
