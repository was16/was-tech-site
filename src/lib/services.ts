import { getCollection, render } from 'astro:content';
import type { Locale } from '../i18n/config.ts';
import { pairTranslations } from './translations.ts';

/** All services in the given language, in display order. */
export async function getServices(locale: Locale) {
  const pairs = pairTranslations(await getCollection('services'), await getCollection('servicesPt'));

  return Promise.all(
    pairs
      .sort((a, b) => a.entry.data.order - b.entry.data.order)
      .map(async ({ entry, translation }) => {
        if (!translation) throw new Error(`Service "${entry.id}" has no Portuguese file.`);
        const text = locale === 'pt' ? translation : entry;
        const { Content } = await render(text);
        return { slug: entry.id, ...entry.data, ...text.data, Content };
      }),
  );
}
