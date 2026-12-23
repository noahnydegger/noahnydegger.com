// CV entries. Newest first within each section. `en` and `de` hold the translated text.
// `when` is plain text, or { en, de } if it contains month names.

type L = { en: string; de: string };
export type CvEntry = {
  when: string | L;
  title: L;
  place: L;
  thesis?: { label: L; title: L };
  award?: { name: L; description: L };
};

export const research: CvEntry[] = [
  {
    when: { en: 'Oct 2026 –', de: 'Okt. 2026 –' },
    title: { en: 'PhD in hydrology and agricultural water management', de: 'Doktorat in Hydrologie und landwirtschaftlichem Wassermanagement' },
    place: { en: 'WSL and Eawag, affiliated with the University of Basel', de: 'WSL und Eawag, angegliedert an die Universität Basel' },
  },
  {
    when: { en: 'Sep – Nov 2025', de: 'Sept. – Nov. 2025' },
    title: { en: 'Civilian service', de: 'Zivildiensteinsatz' },
    place: { en: 'WSL, Birmensdorf', de: 'WSL, Birmensdorf' },
  },
  {
    when: '2022 – 2025',
    title: { en: 'Teaching assistant', de: 'Hilfsassistent' },
    place: { en: 'ETH Zürich, IfU and VAW', de: 'ETH Zürich, IfU und VAW' },
  },
  {
    when: { en: 'May – Aug 2024', de: 'Mai – Aug. 2024' },
    title: { en: 'Civilian service', de: 'Zivildiensteinsatz' },
    place: { en: 'WSL, Birmensdorf', de: 'WSL, Birmensdorf' },
  },
  {
    when: { en: 'Jan – Jun 2022', de: 'Jan. – Juni 2022' },
    title: { en: 'Civilian service', de: 'Zivildiensteinsatz' },
    place: { en: 'Federal Office for the Environment (FOEN), Ittigen', de: 'Bundesamt für Umwelt (BAFU), Ittigen' },
  },
  {
    when: '2020 – 2021',
    title: { en: 'Teaching assistant', de: 'Hilfsassistent' },
    place: { en: 'ETH Zürich', de: 'ETH Zürich' },
  },
  {
    when: '2016',
    title: { en: 'International Summer Science Institute (ISSI)', de: 'International Summer Science Institute (ISSI)' },
    place: { en: 'Weizmann Institute of Science, Rehovot, Israel', de: 'Weizmann Institute of Science, Rehovot, Israel' },
  },
];

export const education: CvEntry[] = [
  {
    when: { en: 'Oct 2026 –', de: 'Okt. 2026 –' },
    title: { en: 'PhD in Environmental Sciences', de: 'Doktorat in Umweltwissenschaften' },
    place: { en: 'University of Basel', de: 'Universität Basel' },
  },
  {
    when: '2022 – 2025',
    title: { en: 'MSc Environmental Engineering', de: 'MSc Umweltingenieurwissenschaften' },
    place: { en: 'ETH Zürich, major in hydraulic and river engineering', de: 'ETH Zürich, Vertiefung in Wasserbau und Flussbau' },
    thesis: {
      label: { en: 'Master’s thesis', de: 'Masterarbeit' },
      title: {
        en: "Impact of climate change on the River Rhine discharge in Switzerland using the KNMI'23 climate scenarios",
        de: "Auswirkungen des Klimawandels auf den Abfluss des Rheins in der Schweiz anhand der KNMI'23-Klimaszenarien",
      },
    },
    award: {
      name: { en: 'Culmann Prize', de: 'Culmann-Preis' },
      description: { en: 'for an excellent Master’s thesis', de: 'für eine hervorragende Masterarbeit' },
    },
  },
  {
    when: '2018 – 2021',
    title: { en: 'BSc Environmental Engineering', de: 'BSc Umweltingenieurwissenschaften' },
    place: { en: 'ETH Zürich', de: 'ETH Zürich' },
    thesis: {
      label: { en: 'Bachelor’s thesis', de: 'Bachelorarbeit' },
      title: {
        en: 'Impact of climate change on groundwater recharge by precipitation in the Swiss Molasse basin',
        de: 'Auswirkungen des Klimawandels auf die Grundwasserneubildung durch Niederschlag im Schweizer Molassebecken',
      },
    },
  },
  {
    when: '2013 – 2017',
    title: { en: 'Swiss Matura', de: 'Gymnasiale Matura' },
    place: { en: 'Gymnasium Interlaken, Gstaad campus', de: 'Gymnasium Interlaken, Standort Gstaad' },
  },
];

export const professional: CvEntry[] = [
  {
    when: { en: 'Jan – Aug 2026', de: 'Jan. – Aug. 2026' },
    title: { en: 'Carpentry assistant', de: 'Zimmereihelfer' },
    place: { en: 'ERBAUT wohnen GmbH, Zürich', de: 'ERBAUT wohnen GmbH, Zürich' },
  },
  {
    when: { en: 'Feb – May 2024', de: 'Feb. – Mai 2024' },
    title: { en: 'Development engineer', de: 'Entwicklungsingenieur' },
    place: { en: 'Photrack AG, Zürich', de: 'Photrack AG, Zürich' },
  },
  {
    when: '2017 – 2018, 2021',
    title: { en: 'Infrastructure department', de: 'Abteilung Infrastruktur' },
    place: { en: 'Municipality of Saanen', de: 'Gemeinde Saanen' },
  },
];
