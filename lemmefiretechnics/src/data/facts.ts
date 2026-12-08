import type { Lang } from '../lib/locale';

// Key facts, written to be quoted as they are (home page "En bref" block and /llms.txt).
// Only what the site already states elsewhere.

export const FACTS: Record<Lang, { title: string; rows: [string, string][] }> = {
  fr: {
    title: 'En bref',
    rows: [
      ['Formateur', "David Leemans, sergent pompier à la caserne d'Anderlecht (Bruxelles), pompier depuis 2006"],
      ['Pour', 'Entreprises, particuliers et pompiers professionnels'],
      ['Où', 'Sur site, partout en Belgique'],
      ['Langues', 'Français, néerlandais, anglais'],
      ['Formations', 'Équipier de première intervention (EPI), aide médicale urgente, comportement du feu (CFBT), secours technique'],
      ['Société', 'Lemme Fire Technics BV, BCE 0803.889.973'],
    ],
  },
  nl: {
    title: 'In het kort',
    rows: [
      ['Lesgever', 'David Leemans, sergeant bij de kazerne van Anderlecht (Brussel), brandweerman sinds 2006'],
      ['Voor', 'Bedrijven, particulieren en beroepsbrandweerlieden'],
      ['Waar', 'Ter plaatse, overal in België'],
      ['Talen', 'Nederlands, Frans, Engels'],
      ['Opleidingen', 'Eerste interventieploeg (EPI), dringende geneeskundige hulp, brandgedrag (CFBT), technische hulpverlening'],
      ['Bedrijf', 'Lemme Fire Technics BV, KBO 0803.889.973'],
    ],
  },
  en: {
    title: 'At a glance',
    rows: [
      ['Trainer', 'David Leemans, sergeant at the Anderlecht fire station (Brussels), firefighter since 2006'],
      ['For', 'Companies, individuals and professional firefighters'],
      ['Where', 'On site, anywhere in Belgium'],
      ['Languages', 'English, French, Dutch'],
      ['Courses', 'First response fire team (EPI), emergency first aid, fire behaviour (CFBT), technical rescue'],
      ['Company', 'Lemme Fire Technics BV, company no. 0803.889.973'],
    ],
  },
};
