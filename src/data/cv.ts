// CV entries. Newest first within each section. `en` and `de` hold the translated text.
// `when` is plain text, or { en, de } if it contains month names.

type L = { en: string; de: string };
export type CvEntry = { when: string | L; title: L; place: L; notes?: L[] };

export const research: CvEntry[] = [
  {
    when: { en: 'Oct 2026 –', de: 'Okt. 2026 –' },
    title: { en: 'PhD in hydrology and agricultural water management', de: 'Doktorat in Hydrologie und landwirtschaftlichem Wassermanagement' },
    place: { en: 'WSL and Eawag, affiliated with the University of Basel', de: 'WSL und Eawag, angegliedert an die Universität Basel' },
    notes: [{ en: 'Water storage in agricultural landscapes, to improve water availability in dry periods', de: 'Wasserspeicherung in Agrarlandschaften, um die Wasserverfügbarkeit in Trockenperioden zu verbessern' }],
  },
  {
    when: { en: 'Sep – Nov 2025', de: 'Sept. – Nov. 2025' },
    title: { en: 'Civilian service', de: 'Zivildiensteinsatz' },
    place: { en: 'WSL, Birmensdorf', de: 'WSL, Birmensdorf' },
    notes: [{ en: 'Seismic debris-flow monitoring in the Illgraben, a soil moisture station for a keyline experiment, and soil measurements on shallow landslides', de: 'Seismische Messungen von Murgängen im Illgraben, eine Bodenfeuchte-Messstation für ein Keyline-Experiment und Bodenmessungen zu flachgründigen Rutschungen' }],
  },
  {
    when: '2022 – 2025',
    title: { en: 'Teaching assistant', de: 'Hilfsassistent' },
    place: { en: 'ETH Zürich, IfU and VAW', de: 'ETH Zürich, IfU und VAW' },
    notes: [{ en: 'Python tools for data processing and visualisation in lab and field courses', de: 'Python-Tools zur Datenverarbeitung und Visualisierung für Labor- und Feldkurse' }],
  },
  {
    when: { en: 'May – Aug 2024', de: 'Mai – Aug. 2024' },
    title: { en: 'Civilian service', de: 'Zivildiensteinsatz' },
    place: { en: 'WSL, Birmensdorf', de: 'WSL, Birmensdorf' },
    notes: [{ en: 'Soil moisture network in the Napf region, discharge and bedload measurements in the Alptal, and debris-flow experiments in the lab', de: 'Bodenfeuchte-Messnetz in der Napfregion, Abfluss- und Geschiebemessungen im Alptal und Murgang-Experimente im Labor' }],
  },
  {
    when: { en: 'Jan – Jun 2022', de: 'Jan. – Juni 2022' },
    title: { en: 'Civilian service', de: 'Zivildiensteinsatz' },
    place: { en: 'Federal Office for the Environment (FOEN), Ittigen', de: 'Bundesamt für Umwelt (BAFU), Ittigen' },
    notes: [{ en: 'Automated nationwide risk analysis of permanent mass movements', de: 'Automatisierte schweizweite Risikoanalyse permanenter Massenbewegungen' }],
  },
  {
    when: '2020 – 2021',
    title: { en: 'Teaching assistant', de: 'Hilfsassistent' },
    place: { en: 'ETH Zürich', de: 'ETH Zürich' },
    notes: [{ en: 'Exercise classes in statistics', de: 'Leitung von Übungsstunden in Statistik' }],
  },
  {
    when: '2016',
    title: { en: 'International Summer Science Institute (ISSI)', de: 'International Summer Science Institute (ISSI)' },
    place: { en: 'Weizmann Institute of Science, Israel', de: 'Weizmann Institute of Science, Israel' },
    notes: [{ en: 'Four-week research stay', de: 'Vierwöchiger Forschungsaufenthalt' }],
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
    notes: [
      {
        en: "Thesis: Impact of climate change on the River Rhine discharge in Switzerland using the KNMI'23 climate scenarios",
        de: "Masterarbeit: Auswirkungen des Klimawandels auf den Abfluss des Rheins in der Schweiz anhand der KNMI'23-Klimaszenarien",
      },
      { en: 'Culmann Prize for an excellent Master’s thesis', de: 'Culmann-Preis für eine hervorragende Masterarbeit' },
    ],
  },
  {
    when: '2018 – 2021',
    title: { en: 'BSc Environmental Engineering', de: 'BSc Umweltingenieurwissenschaften' },
    place: { en: 'ETH Zürich', de: 'ETH Zürich' },
    notes: [
      {
        en: 'Thesis: Impact of climate change on groundwater recharge by precipitation in the Swiss Molasse basin',
        de: 'Bachelorarbeit: Auswirkungen des Klimawandels auf die Grundwasserneubildung durch Niederschlag im Schweizer Molassebecken',
      },
    ],
  },
  {
    when: '2013 – 2017',
    title: { en: 'Swiss Matura', de: 'Matura' },
    place: { en: 'Gymnasium Interlaken, focus on biology and chemistry', de: 'Gymnasium Interlaken, Schwerpunktfach Biologie und Chemie' },
  },
];

export const professional: CvEntry[] = [
  {
    when: { en: 'Jan – Aug 2026', de: 'Jan. – Aug. 2026' },
    title: { en: 'Carpentry assistant', de: 'Zimmereihelfer' },
    place: { en: 'ERBAUT wohnen GmbH, Zürich', de: 'ERBAUT wohnen GmbH, Zürich' },
    notes: [{ en: 'Mounting timber cladding on facades', de: 'Montage von Holzschalungen an Aussenfassaden' }],
  },
  {
    when: { en: 'Feb – May 2024', de: 'Feb. – Mai 2024' },
    title: { en: 'Development engineer', de: 'Entwicklungsingenieur' },
    place: { en: 'Photrack AG, Zürich', de: 'Photrack AG, Zürich' },
    notes: [{ en: 'Workflow and Python tools for the DischargeApp, which measures river flow with a smartphone', de: 'Workflow und Python-Tools für die DischargeApp, die den Abfluss von Gewässern per Smartphone misst' }],
  },
  {
    when: '2017 – 2018, 2021',
    title: { en: 'Infrastructure department', de: 'Abteilung Infrastruktur' },
    place: { en: 'Municipality of Saanen', de: 'Gemeinde Saanen' },
    notes: [{ en: 'Digital mapping of the wastewater network', de: 'Digitale Erfassung der Abwasserinfrastruktur' }],
  },
];
