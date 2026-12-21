// Everything about you in one place. Edit text here; the pages pick it up automatically.

export const profile = {
  name: 'Noah Nydegger',
  email: 'hello@noahnydegger.com',
  role: { en: 'PhD student in hydrology', de: 'Doktorand in Hydrologie' },
  affiliation: {
    en: 'Hydrological Forecasts group, WSL · University of Basel',
    de: 'Gruppe Hydrologische Vorhersagen, WSL · Universität Basel',
  },
  // One sentence for the home page (first person).
  summary: {
    en: "I'm a PhD student at WSL and the University of Basel. I use hydrological models to help Switzerland prepare for floods and droughts and to manage water in agriculture.",
    de: 'Ich bin Doktorand an der WSL und der Universität Basel. Mit hydrologischen Modellen untersuche ich, wie sich die Schweiz auf Hochwasser und Trockenheit vorbereiten und Wasser in der Landwirtschaft nutzen kann.',
  },
  // Short "Now" line on the home page. Update it whenever you like.
  now: {
    en: 'Starting my PhD and setting up my first hydrological model.',
    de: 'Ich starte ins Doktorat und baue mein erstes hydrologisches Modell auf.',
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
