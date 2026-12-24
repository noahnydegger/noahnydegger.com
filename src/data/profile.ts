// Everything about you in one place. Edit text here; the pages pick it up automatically.

export const profile = {
  name: 'Noah Nydegger',
  email: 'hello@noahnydegger.com',
  role: {
    en: 'Doctoral researcher in hydrology',
    de: 'Doktorand in Hydrologie',
  },
  // Shown as links below the sentence on the home page.
  institutions: [
    { name: { en: 'WSL', de: 'WSL' }, href: { en: 'https://www.wsl.ch/en/', de: 'https://www.wsl.ch/de/' } },
    { name: { en: 'Eawag', de: 'Eawag' }, href: { en: 'https://www.eawag.ch/en/', de: 'https://www.eawag.ch/de/' } },
    { name: { en: 'University of Basel', de: 'Universität Basel' }, href: { en: 'https://www.unibas.ch/en', de: 'https://www.unibas.ch/de' } },
  ],
  // One sentence for the home page and default page description (first person).
  summary: {
    en: 'I study how water from rivers and streams can be stored during wet periods to support agriculture during dry summers.',
    de: 'Ich untersuche, wie sich Wasser aus Bächen und Flüssen in niederschlagsreichen Zeiten speichern und in trockenen Sommern für die Landwirtschaft nutzen lässt.',
  },
  // Short "Currently" line on the home page. Update it whenever you like.
  now: {
    en: 'Investigating the potential for water storage during high flows in Swiss rivers and streams.',
    de: 'Untersuchung des Wasserspeicherpotenzials bei hohen Abflüssen in Schweizer Fliessgewässern.',
  },
  office: {
    name: {
      en: 'Swiss Federal Institute for Forest, Snow and Landscape Research WSL',
      de: 'Eidgenössische Forschungsanstalt für Wald, Schnee und Landschaft WSL',
    },
    street: 'Zürcherstrasse 111',
    city: '8903 Birmensdorf',
    country: { en: 'Switzerland', de: 'Schweiz' },
  },
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/noahnydegger/' },
    { label: 'GitHub', href: 'https://github.com/noahnydegger' },
    { label: 'ORCID', href: 'https://orcid.org/0009-0008-0380-6321' },
    { label: 'WSL', href: 'https://www.wsl.ch/en/staff/nydegger/' },
  ],
} as const;
