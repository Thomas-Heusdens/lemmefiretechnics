import type { Lang } from '../lib/locale';

// Extra text on each course page: who it is for. The practical block (place, languages,
// durations) is built from formations.ts in FormationDetail.

export const COURSE_AUDIENCE: Record<string, Record<Lang, string>> = {
  'equipier-premiere-intervention': {
    fr: "Les travailleurs désignés pour l'équipe de première intervention de votre entreprise (niveaux 1 et 2), puis ceux qui la dirigent (niveau 3, chef d'équipe). Le programme suit vos locaux, votre matériel et vos risques.",
    nl: 'De werknemers die aangeduid zijn voor de eerste interventieploeg van uw bedrijf (niveaus 1 en 2), en daarna wie de ploeg leidt (niveau 3, ploegleider). Het programma volgt uw gebouwen, uw materiaal en uw risico’s.',
    en: "Workers designated for your company's first response fire team (levels 1 and 2), then those who lead it (level 3, team leader). The programme follows your premises, your equipment and your risks.",
  },
  'aide-medicale-urgente': {
    fr: "Les travailleurs, les équipes d'entreprise et les particuliers qui veulent savoir réagir face à une urgence : réanimation (RCP) et premiers soins, en attendant les secours.",
    nl: 'Werknemers, bedrijfsteams en particulieren die willen weten hoe te reageren bij een noodgeval: reanimatie en eerste hulp, in afwachting van de hulpdiensten.',
    en: 'Workers, company teams and individuals who want to know how to react in an emergency: CPR and first aid until the emergency services arrive.',
  },
  'lutte-contre-incendie': {
    fr: "Les pompiers expérimentés qui veulent approfondir le comportement du feu (CFBT) : lecture du feu, techniques d'extinction et attaque sur feu réel.",
    nl: 'Ervaren brandweerlieden die hun kennis van brandgedrag (CFBT) willen verdiepen: het vuur lezen, blustechnieken en aanval op echt vuur.',
    en: 'Experienced firefighters who want to deepen their knowledge of fire behaviour (CFBT): reading the fire, extinguishing techniques and live-fire attack.',
  },
  'secours-technique': {
    fr: 'Les pompiers expérimentés qui veulent progresser en secours technique : secours routier et désincarcération, forcement de porte, sauvetage-déblaiement (USAR).',
    nl: 'Ervaren brandweerlieden die willen groeien in technische hulpverlening: hulpverlening bij verkeersongevallen en bevrijding, deurforcering, redding uit puin (USAR).',
    en: 'Experienced firefighters who want to progress in technical rescue: road rescue and extrication, forcible entry, urban search and rescue (USAR).',
  },
};

export const COURSE_LABELS: Record<
  Lang,
  { audience: string; practical: string; place: string; languages: string; programme: string; durations: string; legal: string; legalText: string; legalLink: string; placeCivil: string; placePro: string; programmeCivil: string; topics: string }
> = {
  fr: {
    audience: 'Pour qui ?',
    practical: 'En pratique',
    place: 'Lieu',
    languages: 'Langues',
    programme: 'Programme',
    durations: 'Durée par niveau',
    legal: 'Cadre légal',
    legalText:
      "Le Code du bien-être au travail (livre III, titre 3) demande à l'employeur d'organiser un service de lutte contre l'incendie avec des travailleurs désignés et formés, avec des recyclages réguliers et un exercice d'évacuation au moins une fois par an.",
    legalLink: "Les obligations de l'employeur en détail",
    placeCivil: 'Chez vous, partout en Belgique, ou chez moi',
    placePro: 'À la CFPB',
    programmeCivil: 'Privé, construit sur mesure pour votre groupe',
    topics: 'Au programme',
  },
  nl: {
    audience: 'Voor wie?',
    practical: 'In de praktijk',
    place: 'Plaats',
    languages: 'Talen',
    programme: 'Programma',
    durations: 'Duur per niveau',
    legal: 'Wettelijk kader',
    legalText:
      'De Codex over het welzijn op het werk (boek III, titel 3) vraagt de werkgever een brandbestrijdingsdienst te organiseren met aangeduide en opgeleide werknemers, met regelmatige herhalingen en minstens één evacuatieoefening per jaar.',
    legalLink: 'De verplichtingen van de werkgever in detail',
    placeCivil: 'Bij u, overal in België, of bij mij',
    placePro: 'Aan het CFPB',
    programmeCivil: 'Privé, op maat van uw groep',
    topics: 'Op het programma',
  },
  en: {
    audience: 'Who is it for?',
    practical: 'In practice',
    place: 'Where',
    languages: 'Languages',
    programme: 'Programme',
    durations: 'Length per level',
    legal: 'Legal basis',
    legalText:
      'The Belgian Code on Well-being at Work (book III, title 3) requires employers to organise a fire-fighting service of designated, trained workers, with regular refresher training and an evacuation drill at least once a year.',
    legalLink: 'Employer obligations in detail',
    placeCivil: 'At your premises anywhere in Belgium, or at mine',
    placePro: 'At the CFPB',
    programmeCivil: 'Private, tailor-made for your group',
    topics: 'On the programme',
  },
};
