import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { locales } from '../../i18n/config.ts';
import { localizePath, shareImagePath } from '../../i18n/paths.ts';
import { useTranslations } from '../../i18n/ui.ts';
import { getProjects } from '../../lib/projects.ts';
import { renderShareImage } from '../../lib/share-image.ts';

interface Props {
  heading: string;
  description: string;
}

/** One image per indexable page. A page missing here fails the build tests. */
export async function getStaticPaths() {
  const images = await Promise.all(
    locales.map(async (locale) => {
      const t = useTranslations(locale);
      const about = (await getEntry('pages', `${locale}/about`))!.data;
      const projects = await getProjects(locale);
      const pages = [
        { path: '/', heading: t('home.heading'), description: t('home.description') },
        { path: '/services/', heading: t('services.heading'), description: t('services.description') },
        { path: '/projects/', heading: t('projects.heading'), description: t('projects.description') },
        { path: '/about/', heading: about.title, description: about.description },
        {
          path: '/contact/',
          heading: t('contactPage.heading'),
          description: t('contactPage.description'),
        },
        ...projects.map(({ slug, title, summary }) => ({
          path: `/projects/${slug}/`,
          heading: title,
          description: summary,
        })),
      ];
      return pages.map(({ path, ...props }) => ({
        params: {
          page: shareImagePath(localizePath(path, locale)).replace(/^\/og\/|\.png$/g, ''),
        },
        props,
      }));
    }),
  );
  return images.flat();
}

export const GET: APIRoute<Props> = async ({ props }) => {
  const image = await renderShareImage(props.heading, props.description);
  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/png' } });
};
