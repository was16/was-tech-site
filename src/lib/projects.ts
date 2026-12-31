import { getCollection } from 'astro:content';
import { defaultLocale, type Locale } from '../i18n/config.ts';
import { pairTranslations } from './translations.ts';

/**
 * All projects in the given language, in display order. A project without a
 * Portuguese file keeps its English text; `textLocale` tells the two apart.
 */
export async function getProjects(locale: Locale) {
  const pairs = pairTranslations(await getCollection('projects'), await getCollection('projectsPt'));

  return pairs
    .sort((a, b) => a.entry.data.order - b.entry.data.order)
    .map(({ entry, translation }) => {
      if (translation && entry.data.cover && !translation.data.coverAlt) {
        throw new Error(`The Portuguese file of "${entry.id}" needs a coverAlt.`);
      }
      const text = locale === 'pt' && translation ? translation : entry;
      const textLocale: Locale = text === entry ? defaultLocale : locale;
      return { slug: entry.id, ...entry.data, ...text.data, text, textLocale };
    });
}

export type Project = Awaited<ReturnType<typeof getProjects>>[number];

export async function getProjectPaths() {
  return (await getCollection('projects')).map(({ id }) => ({ params: { slug: id } }));
}
