import { rename, rmdir } from 'node:fs/promises';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

/**
 * Cloudflare Pages serves the closest `404.html` up the directory tree, but Astro
 * only writes that file name for the root 404. Move the Portuguese page to match.
 */
const localized404 = {
  name: 'localized-404',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      await rename(new URL('pt/404/index.html', dir), new URL('pt/404.html', dir));
      await rmdir(new URL('pt/404/', dir));
    },
  },
};

export default defineConfig({
  // Used for canonical and hreflang URLs. Update when a custom domain is bought.
  site: 'https://was-tech-site.pages.dev',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    locales: ['en', 'pt'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Figtree',
      cssVariable: '--font-figtree',
      weights: ['300 900'],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      weights: ['100 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['monospace'],
    },
  ],
  integrations: [
    localized404,
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'en', locales: { en: 'en', pt: 'pt-BR' } },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
