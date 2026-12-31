import type { Locale } from './config.ts';

const en = {
  'site.name': 'WAS Tech',
  'a11y.skipToContent': 'Skip to content',
  'a11y.mainNav': 'Main',
  'nav.home': 'Home',
  'nav.services': 'Services',
  'nav.projects': 'Projects',
  'language.name': 'English',
  'home.title': 'WAS Tech: AI agents, automation and custom software',
  'home.heading': 'AI agents, workflow automation and custom software',
  'home.description':
    'WAS Tech is a one-person software studio from Curitiba, Brazil, focused on AI agents, workflow automation and custom software.',
  'home.seeServices': 'See services',
  'home.upwork': 'Hire me on Upwork',
  'home.projectsHeading': 'Selected projects',
  'home.allProjects': 'See all projects',
  'home.servicesHeading': 'What I build',
  'home.allServices': 'See all services',
  'services.title': 'Services | WAS Tech',
  'services.heading': 'Services',
  'services.description':
    'AI agents, workflow automation, custom software and BI dashboards: the problem each one solves, what you receive and the technology behind it.',
  'services.deliverables': 'What you receive',
  'services.stack': 'Technology',
  'projects.title': 'Projects | WAS Tech',
  'projects.heading': 'Projects',
  'projects.description':
    'Portfolio projects by WAS Tech: what each one solves, how it was built and what comes next.',
  'projects.listHeading': 'Project list',
  'projects.filterLabel': 'Filter by technology',
  'projects.filterAll': 'All',
  'projects.countOne': '{count} project shown',
  'projects.countOther': '{count} projects shown',
  'projects.live': 'Finished',
  'projects.inProgress': 'In development',
  'projects.back': 'All projects',
  'projects.repo': 'View code on GitHub',
  'projects.demo': 'Open live demo',
  'projects.demoData': 'Screen from the app, with fictional data.',
  'projects.notTranslated': 'This project is only available in English for now.',
  'contact.heading': 'Have a process that takes too much time?',
  'contact.text': 'Tell me how it works today. We can start from there.',
  'contact.upwork': 'Message me on Upwork',
  'contact.email': 'Send an email',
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
  'nav.services': 'Serviços',
  'nav.projects': 'Projetos',
  'language.name': 'Português',
  'home.title': 'WAS Tech: agentes de IA, automação e software sob medida',
  'home.heading': 'Agentes de IA, automação de processos e software sob medida',
  'home.description':
    'A WAS Tech é um estúdio de software de uma pessoa só, em Curitiba, focado em agentes de IA, automação de processos e software sob medida.',
  'home.seeServices': 'Ver serviços',
  'home.upwork': 'Contratar pelo Upwork',
  'home.projectsHeading': 'Projetos em destaque',
  'home.allProjects': 'Ver todos os projetos',
  'home.servicesHeading': 'O que eu construo',
  'home.allServices': 'Ver todos os serviços',
  'services.title': 'Serviços | WAS Tech',
  'services.heading': 'Serviços',
  'services.description':
    'Agentes de IA, automação de processos, software sob medida e dashboards de BI: o problema que cada um resolve, o que você recebe e a tecnologia usada.',
  'services.deliverables': 'O que você recebe',
  'services.stack': 'Tecnologia',
  'projects.title': 'Projetos | WAS Tech',
  'projects.heading': 'Projetos',
  'projects.description':
    'Projetos de portfólio da WAS Tech: o que cada um resolve, como foi construído e o que vem a seguir.',
  'projects.listHeading': 'Lista de projetos',
  'projects.filterLabel': 'Filtrar por tecnologia',
  'projects.filterAll': 'Todos',
  'projects.countOne': '{count} projeto exibido',
  'projects.countOther': '{count} projetos exibidos',
  'projects.live': 'Concluído',
  'projects.inProgress': 'Em desenvolvimento',
  'projects.back': 'Todos os projetos',
  'projects.repo': 'Ver código no GitHub',
  'projects.demo': 'Abrir demonstração',
  'projects.demoData': 'Tela do app, com dados fictícios.',
  'projects.notTranslated': 'Por enquanto, este projeto só está disponível em inglês.',
  'contact.heading': 'Tem um processo que toma tempo demais?',
  'contact.text': 'Conte como ele funciona hoje. Podemos começar por aí.',
  'contact.upwork': 'Falar comigo no Upwork',
  'contact.email': 'Enviar um e-mail',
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
