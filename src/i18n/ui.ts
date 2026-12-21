export const languages = { en: 'English', de: 'Deutsch' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'nav.home': 'Home',
    'nav.research': 'Research',
    'nav.about': 'About',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'nav.projects': 'Projects',
    'nav.publications': 'Publications',
    'nav.skip': 'Skip to content',
    'theme.toggle': 'Switch light and dark mode',
    'lang.switch': 'Diese Seite auf Deutsch',
    'home.now': 'Now',
    'home.currentProject': 'Current project',
    'home.latestPosts': 'Latest from the blog',
    'home.allPosts': 'All posts',
    'home.moreResearch': 'More about my research',
    'research.title': 'Research',
    'research.recent': 'Recent projects',
    'research.allProjects': 'All projects',
    'research.publications': 'Publications',
    'projects.title': 'Projects',
    'projects.intro': 'Projects from my PhD. New ones are added as they start.',
    'projects.ongoing': 'Ongoing',
    'projects.finished': 'Finished',
    'publications.title': 'Publications',
    'publications.empty': 'My first publications are in preparation. They will appear here, together with posters and talks.',
    'about.title': 'About me',
    'about.cv': 'CV',
    'about.download': 'Download CV (PDF)',
    'cv.education': 'Education',
    'cv.research': 'Research experience',
    'cv.professional': 'Professional experience',
    'cv.skills': 'Skills',
    'cv.languages': 'Languages',
    'cv.beyond': 'Beyond work',
    'blog.title': 'Blog',
    'blog.intro': 'Polished articles and a rough logbook: a place to practise writing and keep a record of my PhD.',
    'blog.all': 'All',
    'blog.article': 'Articles',
    'blog.log': 'Logbook',
    'blog.articleOne': 'Article',
    'blog.logOne': 'Log',
    'blog.minRead': 'min read',
    'blog.back': 'All posts',
    'blog.otherLang': 'This post is only available in German.',
    'contact.title': 'Contact',
    'contact.intro': 'The easiest way to reach me is by email.',
    'contact.openTo': 'I am open to collaborations and research stays abroad, and would especially like to spend time with water and drought research groups in Israel.',
    'contact.office': 'Office',
    'contact.elsewhere': 'Elsewhere',
    'footer.made': 'Made in Zürich',
    'offline.title': 'You are offline',
    'offline.text': 'This page is not saved on your device yet. Pages you have opened before still work. Try again when you are back online.',
    'notfound.title': 'Page not found',
    'notfound.text': 'This page does not exist, or it has moved.',
    'notfound.home': 'Back to the home page',
  },
  de: {
    'nav.home': 'Start',
    'nav.research': 'Forschung',
    'nav.about': 'Über mich',
    'nav.blog': 'Blog',
    'nav.contact': 'Kontakt',
    'nav.projects': 'Projekte',
    'nav.publications': 'Publikationen',
    'nav.skip': 'Zum Inhalt springen',
    'theme.toggle': 'Hell- und Dunkelmodus wechseln',
    'lang.switch': 'This page in English',
    'home.now': 'Aktuell',
    'home.currentProject': 'Aktuelles Projekt',
    'home.latestPosts': 'Neu im Blog',
    'home.allPosts': 'Alle Beiträge',
    'home.moreResearch': 'Mehr zu meiner Forschung',
    'research.title': 'Forschung',
    'research.recent': 'Neueste Projekte',
    'research.allProjects': 'Alle Projekte',
    'research.publications': 'Publikationen',
    'projects.title': 'Projekte',
    'projects.intro': 'Projekte aus meinem Doktorat. Neue kommen dazu, sobald sie starten.',
    'projects.ongoing': 'Laufend',
    'projects.finished': 'Abgeschlossen',
    'publications.title': 'Publikationen',
    'publications.empty': 'Meine ersten Publikationen sind in Vorbereitung. Sie erscheinen hier, zusammen mit Postern und Vorträgen.',
    'about.title': 'Über mich',
    'about.cv': 'Lebenslauf',
    'about.download': 'Lebenslauf herunterladen (PDF)',
    'cv.education': 'Ausbildung',
    'cv.research': 'Forschungserfahrung',
    'cv.professional': 'Berufserfahrung',
    'cv.skills': 'Kenntnisse',
    'cv.languages': 'Sprachen',
    'cv.beyond': 'Neben der Arbeit',
    'blog.title': 'Blog',
    'blog.intro': 'Ausgearbeitete Artikel und ein rohes Logbuch: ein Ort, um das Schreiben zu üben und mein Doktorat festzuhalten.',
    'blog.all': 'Alle',
    'blog.article': 'Artikel',
    'blog.log': 'Logbuch',
    'blog.articleOne': 'Artikel',
    'blog.logOne': 'Log',
    'blog.minRead': 'Min. Lesezeit',
    'blog.back': 'Alle Beiträge',
    'blog.otherLang': 'Dieser Beitrag ist nur auf Englisch verfügbar.',
    'contact.title': 'Kontakt',
    'contact.intro': 'Am einfachsten erreichen Sie mich per E-Mail.',
    'contact.openTo': 'Ich bin offen für Zusammenarbeit und Forschungsaufenthalte im Ausland und würde besonders gern Zeit mit Forschungsgruppen in Israel verbringen, die zu Wasser und Trockenheit arbeiten.',
    'contact.office': 'Büro',
    'contact.elsewhere': 'Online',
    'footer.made': 'Gemacht in Zürich',
    'offline.title': 'Sie sind offline',
    'offline.text': 'Diese Seite ist noch nicht auf Ihrem Gerät gespeichert. Bereits besuchte Seiten funktionieren weiterhin. Versuchen Sie es wieder, sobald Sie online sind.',
    'notfound.title': 'Seite nicht gefunden',
    'notfound.text': 'Diese Seite gibt es nicht, oder sie ist umgezogen.',
    'notfound.home': 'Zurück zur Startseite',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

export function t(lang: Lang, key: UIKey): string {
  return ui[lang][key] ?? ui.en[key];
}

/** Prefix a path with /de for German. Paths are given without language prefix, e.g. "/research". */
export function localePath(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  return clean === '/' ? '/de/' : `/de${clean}`;
}

/** Strip a /de prefix from a pathname to get the language-neutral path. */
export function neutralPath(pathname: string): string {
  const p = pathname.replace(/^\/de(?=\/|$)/, '');
  return p === '' ? '/' : p;
}

export function langFromPath(pathname: string): Lang {
  return /^\/de(\/|$)/.test(pathname) ? 'de' : 'en';
}

export function formatDate(date: Date, lang: Lang, opts: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' }) {
  return new Intl.DateTimeFormat(lang === 'de' ? 'de-CH' : 'en-GB', opts).format(date);
}
