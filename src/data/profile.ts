// Everything about you in one place. Edit text here; the pages pick it up automatically.

export const profile = {
  name: 'Noah Nydegger',
  email: 'hello@noahnydegger.com',
  role: {
    en: 'PhD student in hydrology and agricultural water management',
    de: 'Doktorand in Hydrologie und landwirtschaftlichem Wassermanagement',
  },
  // Shown as links below the sentence on the home page.
  institutions: [
    { name: { en: 'WSL', de: 'WSL' }, href: { en: 'https://www.wsl.ch/en/', de: 'https://www.wsl.ch/de/' } },
    { name: { en: 'Eawag', de: 'Eawag' }, href: { en: 'https://www.eawag.ch/en/', de: 'https://www.eawag.ch/de/' } },
    { name: { en: 'University of Basel', de: 'Universität Basel' }, href: { en: 'https://www.unibas.ch/en', de: 'https://www.unibas.ch/de' } },
  ],
  // One sentence for the home page and the research page (first person).
  summary: {
    en: 'I study how water from heavy rain can be held back in the landscape, so that farmers can use it during dry summers.',
    de: 'Ich untersuche, wie sich Wasser aus Starkregen in der Landschaft zurückhalten lässt, damit es Landwirtinnen und Landwirte in trockenen Sommern nutzen können.',
  },
  // Short "Now" line on the home page. Update it whenever you like.
  now: {
    en: 'Starting my PhD and estimating how much water Swiss streams could spare at high flow.',
    de: 'Ich starte ins Doktorat und schätze ab, wie viel Wasser Schweizer Bäche bei hohem Abfluss abgeben könnten.',
  },
  office: {
    name: 'Swiss Federal Institute for Forest, Snow and Landscape Research WSL',
    street: 'Zürcherstrasse 111',
    city: '8903 Birmensdorf',
  },
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/noahnydegger/' },
    { label: 'GitHub', href: 'https://github.com/noahnydegger' },
    { label: 'ORCID', href: 'https://orcid.org/0009-0008-0380-6321' },
    { label: 'WSL', href: 'https://www.wsl.ch/en/staff/nydegger/' },
  ],
} as const;
