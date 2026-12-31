import type { Locale } from './config.ts';

const en = {
  'site.name': 'WAS Tech',
  'a11y.skipToContent': 'Skip to content',
  'a11y.mainNav': 'Main',
  'nav.home': 'Home',
  'language.name': 'English',
  'home.title': 'WAS Tech: AI agents, automation and custom software',
  'home.heading': 'AI agents, workflow automation and custom software',
  'home.description':
    'WAS Tech is a one-person software studio from Curitiba, Brazil, focused on AI agents, workflow automation and custom software.',
  'notFound.title': 'Page not found | WAS Tech',
  'notFound.heading': 'Page not found',
  'notFound.description': 'The page may have moved, or the address may be wrong.',
  'notFound.backHome': 'Go to the home page',
  'footer.cnpj': 'CNPJ',
  'footer.city': 'Curitiba, Brazil',
};

export type UIKey = keyof typeof en;

/** Same keys as English: a missing translation fails `npm run check`. */
const pt: Record<UIKey, string> = {
  'site.name': 'WAS Tech',
  'a11y.skipToContent': 'Pular para o conteúdo',
  'a11y.mainNav': 'Principal',
  'nav.home': 'Início',
  'language.name': 'Português',
  'home.title': 'WAS Tech: agentes de IA, automação e software sob medida',
  'home.heading': 'Agentes de IA, automação de processos e software sob medida',
  'home.description':
    'A WAS Tech é um estúdio de software de uma pessoa só, em Curitiba, focado em agentes de IA, automação de processos e software sob medida.',
  'notFound.title': 'Página não encontrada | WAS Tech',
  'notFound.heading': 'Página não encontrada',
  'notFound.description': 'A página pode ter mudado de lugar, ou o endereço pode estar errado.',
  'notFound.backHome': 'Ir para a página inicial',
  'footer.cnpj': 'CNPJ',
  'footer.city': 'Curitiba, Brasil',
};

/** Shown only on English pages, to visitors who prefer Portuguese. */
export const portugueseBanner = {
  label: 'Sugestão de idioma',
  message: 'Esta página também está disponível em português.',
  accept: 'Ver em português',
  dismiss: 'Fechar',
};

const ui: Record<Locale, Record<UIKey, string>> = { en, pt };

export const useTranslations = (locale: Locale) => (key: UIKey) => ui[locale][key];
