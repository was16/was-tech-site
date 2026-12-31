import { getCollection, render } from 'astro:content';
import type { Locale } from '../i18n/config.ts';

/** All services in the given language, in display order. */
export async function getServices(locale: Locale) {
  const english = await getCollection('services');
  const portuguese = await getCollection('servicesPt');

  const slugs = (entries: { id: string }[]) => entries.map(({ id }) => id).sort().join(', ');
  if (slugs(english) !== slugs(portuguese)) {
    throw new Error(
      `Every service needs an English and a Portuguese file. en: ${slugs(english)}; pt: ${slugs(portuguese)}`,
    );
  }

  return Promise.all(
    english
      .sort((a, b) => a.data.order - b.data.order)
      .map(async (service) => {
        const translation = portuguese.find(({ id }) => id === service.id)!;
        const entry = locale === 'pt' ? translation : service;
        const { Content } = await render(entry);
        return { slug: service.id, ...service.data, ...entry.data, Content };
      }),
  );
}
