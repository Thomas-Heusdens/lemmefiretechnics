import type { Lang } from '../lib/locale';

// Guide page: what Belgian law asks of an employer about fire fighting at work, and how
// the fire-team course answers it. Internal path /fire-safety-guide (see SEGMENTS in
// src/lib/locale.ts). Facts from the Code du bien-être au travail, livre III, titre 3,
// and its annex III.3-1, as summarised by the SPF Emploi (OFFICIAL_URL). Keep it to what
// the text says: no fixed head counts, no prices.

export const OFFICIAL_URL: Record<Lang, string> = {
  fr: 'https://emploi.belgique.be/fr/themes/bien-etre-au-travail/lieux-de-travail/prevention-incendie-sur-le-lieu-de-travail',
  nl: 'https://werk.belgie.be/nl/themas/welzijn-op-het-werk/arbeidsplaatsen/brandpreventie-op-de-arbeidsplaatsen',
  // No English version of the page: the French one.
  en: 'https://emploi.belgique.be/fr/themes/bien-etre-au-travail/lieux-de-travail/prevention-incendie-sur-le-lieu-de-travail',
};

export type GuideSection = { h2: string; paragraphs: string[]; list?: string[] };

type Guide = {
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  updated: string;
  sections: GuideSection[];
  /** Closing block: how Lemme Fire Technics helps. */
  helpTitle: string;
  help: string[];
  courseLink: string;
  official: string;
  disclaimer: string;
};

export const GUIDE: Record<Lang, Guide> = {
  fr: {
    seoTitle: 'Équipier de première intervention : obligations de l’employeur',
    seoDescription:
      'Ce que le Code du bien-être au travail (livre III, titre 3) demande à l’employeur belge : analyse des risques incendie, équipe de première intervention formée, exercices d’évacuation annuels.',
    h1: 'Équipier de première intervention : ce que la loi demande à l’employeur',
    intro:
      'En Belgique, la prévention de l’incendie sur les lieux de travail est réglée par le Code du bien-être au travail, livre III, titre 3. Le texte ne se limite pas aux extincteurs au mur : il demande à chaque employeur d’organiser la lutte contre l’incendie, avec des travailleurs désignés et formés. Voici l’essentiel, expliqué par un pompier professionnel.',
    updated: 'Mis à jour en décembre 2026',
    sections: [
      {
        h2: 'Une analyse des risques incendie',
        paragraphs: [
          'Tout part de l’analyse des risques incendie. L’employeur évalue ce qui peut prendre feu dans ses locaux, qui est exposé et comment les personnes sortent. Les mesures de prévention, le matériel d’extinction et l’organisation de l’équipe en découlent.',
          'Cette analyse se fait avec le conseiller en prévention. Elle fixe aussi le nombre de travailleurs à former : le code ne donne pas un chiffre unique valable pour toutes les entreprises.',
        ],
      },
      {
        h2: 'Un service de lutte contre l’incendie',
        paragraphs: [
          'L’employeur organise un service de lutte contre l’incendie, souvent appelé « équipe de première intervention » (EPI). Ses membres sont des travailleurs désignés, répartis de façon à couvrir l’ensemble des lieux de travail.',
          'L’annexe III.3-1 du code décrit ce qu’ils doivent savoir faire, notamment :',
        ],
        list: [
          'reconnaître les dangers liés à un incendie ;',
          'combattre un début d’incendie en sécurité, avec les moyens présents sur place ;',
          'réagir correctement en cas d’alerte ou d’alarme ;',
          'aider à l’évacuation des personnes.',
        ],
      },
      {
        h2: 'Une formation théorique et pratique, avec des recyclages',
        paragraphs: [
          'La formation des membres de l’équipe comporte de la théorie et de la pratique : manipuler réellement un extincteur sur un feu, pas seulement en entendre parler. Elle est suivie de recyclages réguliers, pour que les gestes restent sûrs.',
          'Les formations sont organisées selon les procédures écrites de l’entreprise en matière d’incendie.',
        ],
      },
      {
        h2: 'Des exercices d’évacuation au moins une fois par an',
        paragraphs: [
          'Tous les travailleurs, pas seulement l’équipe, doivent pouvoir suivre les instructions d’évacuation sans panique ni danger. Le code prévoit pour cela des exercices d’évacuation, organisés au moins une fois par an. Si nécessaire, l’évacuation se fait avec l’aide de personnes spécialement désignées et formées.',
        ],
      },
    ],
    helpTitle: 'Comment Lemme Fire Technics vous aide',
    help: [
      'La formation Équipier de Première Intervention se donne en trois niveaux : les fondamentaux (1 jour : triangle du feu, types d’extincteurs, alerte, évacuation), un niveau intermédiaire (3 jours) et un niveau chef d’équipe, planifié sur demande.',
      'David Leemans, sergent pompier à Bruxelles, vient chez vous, partout en Belgique, en français, en néerlandais ou en anglais. Les exercices se font avec votre matériel, dans vos bâtiments.',
    ],
    courseLink: 'Voir la formation EPI',
    official: 'Texte officiel et commentaire du SPF Emploi',
    disclaimer:
      'Cette page résume le texte légal pour vous orienter. Elle ne remplace ni le code lui-même ni l’avis de votre conseiller en prévention.',
  },
  nl: {
    seoTitle: 'Eerste interventieploeg: verplichtingen van de werkgever',
    seoDescription:
      'Wat de Codex over het welzijn op het werk (boek III, titel 3) van een Belgische werkgever vraagt: brandrisicoanalyse, een opgeleide eerste interventieploeg en jaarlijkse evacuatieoefeningen.',
    h1: 'Eerste interventieploeg: wat de wet van de werkgever vraagt',
    intro:
      'In België regelt de Codex over het welzijn op het werk, boek III, titel 3, de brandpreventie op de arbeidsplaats. De tekst gaat verder dan een brandblusser aan de muur: elke werkgever moet de brandbestrijding organiseren, met aangeduide en opgeleide werknemers. Hier is de kern, uitgelegd door een beroepsbrandweerman.',
    updated: 'Bijgewerkt in december 2026',
    sections: [
      {
        h2: 'Een brandrisicoanalyse',
        paragraphs: [
          'Alles begint met de brandrisicoanalyse. De werkgever bekijkt wat in zijn gebouwen kan branden, wie blootgesteld is en hoe mensen naar buiten gaan. De preventiemaatregelen, het blusmateriaal en de organisatie van de ploeg volgen daaruit.',
          'Die analyse gebeurt samen met de preventieadviseur. Ze bepaalt ook hoeveel werknemers opgeleid moeten worden: de codex geeft geen vast getal dat voor elk bedrijf geldt.',
        ],
      },
      {
        h2: 'Een brandbestrijdingsdienst',
        paragraphs: [
          'De werkgever organiseert een brandbestrijdingsdienst, vaak de "eerste interventieploeg" (EPI) genoemd. De leden zijn aangeduide werknemers, zo verdeeld dat alle arbeidsplaatsen gedekt zijn.',
          'Bijlage III.3-1 van de codex beschrijft wat ze moeten kunnen, onder meer:',
        ],
        list: [
          'de gevaren van een brand herkennen;',
          'een beginnende brand veilig bestrijden met de middelen ter plaatse;',
          'correct reageren bij een alarm;',
          'helpen bij de evacuatie van personen.',
        ],
      },
      {
        h2: 'Een theoretische en praktische opleiding, met herhalingen',
        paragraphs: [
          'De opleiding van de ploegleden bestaat uit theorie en praktijk: echt een brandblusser gebruiken op een vuur, niet er alleen over horen. Er volgen regelmatig herhalingsopleidingen, zodat de handelingen veilig blijven.',
          'De opleidingen worden georganiseerd volgens de schriftelijke brandprocedures van het bedrijf.',
        ],
      },
      {
        h2: 'Minstens één evacuatieoefening per jaar',
        paragraphs: [
          'Alle werknemers, niet alleen de ploeg, moeten de evacuatie-instructies kunnen volgen zonder paniek of gevaar. Daarom voorziet de codex evacuatieoefeningen, minstens één keer per jaar. Indien nodig gebeurt de evacuatie met hulp van speciaal aangeduide en opgeleide personen.',
        ],
      },
    ],
    helpTitle: 'Hoe Lemme Fire Technics u helpt',
    help: [
      'De opleiding Eerste Interventieploeg bestaat uit drie niveaus: de basis (1 dag: branddriehoek, soorten blussers, alarm, evacuatie), een gevorderd niveau (3 dagen) en een niveau ploegleider, op aanvraag gepland.',
      'David Leemans, sergeant bij de Brusselse brandweer, komt naar u toe, overal in België, in het Nederlands, het Frans of het Engels. De oefeningen gebeuren met uw materiaal, in uw gebouwen.',
    ],
    courseLink: 'Bekijk de EPI-opleiding',
    official: 'Officiële tekst en commentaar van de FOD Werkgelegenheid',
    disclaimer:
      'Deze pagina vat de wettekst samen om u op weg te helpen. Ze vervangt noch de codex zelf, noch het advies van uw preventieadviseur.',
  },
  en: {
    seoTitle: 'Fire warden training in Belgium: employer obligations',
    seoDescription:
      'What the Belgian Code on Well-being at Work (book III, title 3) asks of employers: a fire risk assessment, a trained first response fire team and yearly evacuation drills.',
    h1: 'Fire wardens in Belgium: what the law asks of employers',
    intro:
      'In Belgium, fire prevention at work is governed by the Code on Well-being at Work, book III, title 3. It goes further than an extinguisher on the wall: every employer must organise fire fighting, with designated and trained workers. Here is the essence, explained by a professional firefighter.',
    updated: 'Updated December 2026',
    sections: [
      {
        h2: 'A fire risk assessment',
        paragraphs: [
          'Everything starts with the fire risk assessment. The employer looks at what can burn on the premises, who is exposed and how people get out. Prevention measures, extinguishing equipment and the team’s organisation follow from it.',
          'The assessment is made with the prevention adviser. It also sets how many workers need training: the code gives no single number that applies to every company.',
        ],
      },
      {
        h2: 'A fire-fighting service',
        paragraphs: [
          'The employer organises a fire-fighting service, often called the "first response team" (EPI in French). Its members are designated workers, spread so that every workplace is covered.',
          'Annex III.3-1 of the code describes what they must be able to do, including:',
        ],
        list: [
          'recognise the dangers of a fire;',
          'fight a starting fire safely with the equipment on site;',
          'respond correctly to an alert or alarm;',
          'help evacuate people.',
        ],
      },
      {
        h2: 'Theory and practice, with refresher training',
        paragraphs: [
          'Team members are trained in theory and practice: actually using an extinguisher on a fire, not just hearing about it. Regular refresher training follows so the skills stay safe.',
          'Training is organised according to the company’s written fire procedures.',
        ],
      },
      {
        h2: 'Evacuation drills at least once a year',
        paragraphs: [
          'All workers, not only the team, must be able to follow evacuation instructions without panic or danger. The code therefore requires evacuation drills at least once a year. Where needed, evacuation is assisted by specially designated and trained people.',
        ],
      },
    ],
    helpTitle: 'How Lemme Fire Technics helps',
    help: [
      'The First Response Fire Team course has three levels: the fundamentals (1 day: fire triangle, types of extinguisher, alarm, evacuation), an intermediate level (3 days) and a team-leader level, planned on request.',
      'David Leemans, a sergeant with the Brussels fire service, comes to you anywhere in Belgium and teaches in English, French or Dutch. Exercises use your equipment, in your buildings.',
    ],
    courseLink: 'See the fire warden course',
    official: 'Official text and commentary, in French (Belgian Federal Public Service Employment)',
    disclaimer:
      'This page summarises the law to point you in the right direction. It does not replace the code itself or your prevention adviser’s advice.',
  },
};
