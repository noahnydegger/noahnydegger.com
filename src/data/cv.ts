// CV entries. Newest first within each section. `en` and `de` hold the translated text.

type L = { en: string; de: string };
export type CvEntry = { when: string; title: L; place: L; notes?: L[] };

export const education: CvEntry[] = [
  {
    when: '2026 –',
    title: { en: 'PhD in Environmental Sciences', de: 'Doktorat in Umweltwissenschaften' },
    place: { en: 'University of Basel, with WSL and Eawag', de: 'Universität Basel, mit WSL und Eawag' },
  },
  {
    when: '2022 – 2025',
    title: { en: 'MSc Environmental Engineering', de: 'MSc Umweltingenieurwissenschaften' },
    place: { en: 'ETH Zürich · grade 5.6/6', de: 'ETH Zürich · Note 5.6/6' },
    notes: [
      {
        en: "Thesis: Impact of climate change on the discharge of the River Rhine in Switzerland, using the KNMI'23 climate scenarios",
        de: "Masterarbeit: Auswirkungen des Klimawandels auf den Abfluss des Rheins in der Schweiz anhand der KNMI'23-Klimaszenarien",
      },
      { en: 'Culmann Prize for an excellent Master’s thesis (grade 6/6)', de: 'Culmann-Preis für eine hervorragende Masterarbeit (Note 6/6)' },
    ],
  },
  {
    when: '2018 – 2021',
    title: { en: 'BSc Environmental Engineering', de: 'BSc Umweltingenieurwissenschaften' },
    place: { en: 'ETH Zürich · grade 5.4/6', de: 'ETH Zürich · Note 5.4/6' },
    notes: [
      {
        en: 'Thesis: Impact of climate change on groundwater recharge by precipitation in the Swiss Molasse basin',
        de: 'Bachelorarbeit: Auswirkungen des Klimawandels auf die Grundwasserneubildung durch Niederschlag im Schweizer Molassebecken',
      },
    ],
  },
  {
    when: '2017',
    title: { en: 'Swiss Matura', de: 'Matura' },
    place: { en: 'Gymnasium Interlaken', de: 'Gymnasium Interlaken' },
  },
];

export const research: CvEntry[] = [
  {
    when: '2025',
    title: { en: 'Civilian service', de: 'Zivildiensteinsatz' },
    place: { en: 'WSL, Birmensdorf', de: 'WSL, Birmensdorf' },
    notes: [{ en: 'Research support on floods and natural hazards: lab work for a river restoration experiment, installing seismic sensors', de: 'Forschungsunterstützung zu Hochwasser und Naturgefahren: Laborarbeit für ein Revitalisierungsexperiment, Installation seismischer Sensoren' }],
  },
  {
    when: '2022 – 2025',
    title: { en: 'Teaching assistant', de: 'Hilfsassistent' },
    place: { en: 'ETH Zürich, VAW and IFU', de: 'ETH Zürich, VAW und IFU' },
    notes: [{ en: 'Python tools for data processing, analysis and visualisation in lab and field courses', de: 'Python-Tools für Datenverarbeitung, Analyse und Visualisierung in Labor- und Feldkursen' }],
  },
  {
    when: '2024',
    title: { en: 'Civilian service', de: 'Zivildiensteinsatz' },
    place: { en: 'WSL, Birmensdorf', de: 'WSL, Birmensdorf' },
    notes: [{ en: 'Discharge measurements and maintenance of a soil moisture monitoring network', de: 'Abflussmessungen und Unterhalt eines Bodenfeuchte-Messnetzes' }],
  },
  {
    when: '2022',
    title: { en: 'Civilian service', de: 'Zivildiensteinsatz' },
    place: { en: 'Federal Office for the Environment (FOEN), Ittigen', de: 'Bundesamt für Umwelt (BAFU), Ittigen' },
    notes: [{ en: 'Automated nationwide susceptibility and risk analyses of permanent mass movements using InSAR data and ArcPy', de: 'Automatisierte, landesweite Gefährdungs- und Risikoanalysen permanenter Rutschungen mit InSAR-Daten und ArcPy' }],
  },
  {
    when: '2020 – 2021',
    title: { en: 'Teaching assistant', de: 'Hilfsassistent' },
    place: { en: 'ETH Zürich', de: 'ETH Zürich' },
    notes: [{ en: 'Led exercise sessions in statistics for undergraduates, in person and online', de: 'Leitung von Statistik-Übungen für Bachelorstudierende, vor Ort und online' }],
  },
  {
    when: '2016',
    title: { en: 'International Summer Science Institute (ISSI)', de: 'International Summer Science Institute (ISSI)' },
    place: { en: 'Weizmann Institute of Science, Israel', de: 'Weizmann Institute of Science, Israel' },
    notes: [{ en: 'Invited to a four-week research stay', de: 'Eingeladen zu einem vierwöchigen Forschungsaufenthalt' }],
  },
];

export const professional: CvEntry[] = [
  {
    when: '2026',
    title: { en: 'Carpentry assistant', de: 'Zimmereihelfer' },
    place: { en: 'ERBAUT wohnen GmbH, Zürich', de: 'ERBAUT wohnen GmbH, Zürich' },
    notes: [{ en: 'Installing timber formwork on facades', de: 'Montage von Holzschalungen an Fassaden' }],
  },
  {
    when: '2024',
    title: { en: 'Development engineer', de: 'Entwicklungsingenieur' },
    place: { en: 'Photrack AG, Zürich', de: 'Photrack AG, Zürich' },
    notes: [{ en: 'Python workflows for processing geospatial measurements', de: 'Python-Workflows zur Verarbeitung von Geodaten-Messungen' }],
  },
  {
    when: '2017 – 2018, 2021',
    title: { en: 'Intern, infrastructure department', de: 'Praktikant, Abteilung Infrastruktur' },
    place: { en: 'Municipality of Saanen', de: 'Gemeinde Saanen' },
  },
];

export const skills: { label: L; items: string }[] = [
  { label: { en: 'Programming', de: 'Programmierung' }, items: 'Python, R, Matlab' },
  { label: { en: 'GIS', de: 'GIS' }, items: 'ArcGIS Pro, ArcPy, QGIS' },
  { label: { en: 'Data and writing', de: 'Daten und Schreiben' }, items: 'SQL, LaTeX' },
];

export const languagesSpoken: { label: L; level: L }[] = [
  { label: { en: 'German', de: 'Deutsch' }, level: { en: 'native', de: 'Muttersprache' } },
  { label: { en: 'English', de: 'Englisch' }, level: { en: 'C1/C2', de: 'C1/C2' } },
  { label: { en: 'French', de: 'Französisch' }, level: { en: 'proficient', de: 'gute Kenntnisse' } },
];

export const beyond: CvEntry[] = [
  {
    when: '2014 – 2025',
    title: { en: 'Ski instructor', de: 'Skilehrer' },
    place: { en: 'Ski Club Schönried', de: 'Skiclub Schönried' },
  },
];
