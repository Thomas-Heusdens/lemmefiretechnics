import type { Lang } from '../lib/locale';

// Questions shown under the contact form on the home page. Only facts already stated
// elsewhere on the site (course pages, hero, contact): no prices, no group sizes.

type Faq = {
  title: string;
  lead: string;
  other: string;
  /** Link text to the guide page, shown under answers marked `guide`. */
  guideLink: string;
  items: { q: string; a: string; guide?: boolean }[];
};

export const FAQ: Record<Lang, Faq> = {
  fr: {
    title: 'Questions fréquentes',
    lead: "Les réponses aux questions qu'on me pose le plus souvent avant une formation.",
    other: 'Une autre question ? Écrivez-moi',
    guideLink: 'Les obligations de l’employeur en détail',
    items: [
      {
        q: 'Mon entreprise est-elle obligée de former ses travailleurs ?',
        a: "Oui. En Belgique, le Code du bien-être au travail (livre III, titre 3) demande à l'employeur d'organiser un service de lutte contre l'incendie avec des travailleurs désignés, formés en théorie et en pratique. Leur nombre découle de l'analyse des risques incendie. La formation Équipier de Première Intervention (EPI) répond à cette obligation.",
        guide: true,
      },
      {
        q: 'Faut-il refaire la formation ?',
        a: "Oui. Le code prévoit des recyclages réguliers pour l'équipe de première intervention, et des exercices d'évacuation au moins une fois par an pour tout le personnel. Je peux organiser les deux chez vous.",
        guide: true,
      },
      {
        q: 'Où se déroule la formation ?',
        a: "Chez vous, dans vos locaux, partout en Belgique, ou chez moi. Les exercices se font avec votre matériel et dans vos bâtiments : vos équipes s'entraînent là où elles devront agir.",
      },
      {
        q: 'Dans quelle langue ?',
        a: 'En français, en néerlandais ou en anglais. Indiquez la langue de votre groupe dans votre message.',
      },
      {
        q: 'Combien de temps dure une formation ?',
        a: "EPI niveau 1 : 1 jour. EPI niveau 2 : 3 jours. Le niveau 3 (chef d'équipe) se planifie sur demande. RCP & premiers soins : 1 jour. Les modules pour pompiers durent de 2 jours à 1 semaine.",
      },
      {
        q: 'Le programme peut-il être adapté à mon entreprise ?',
        a: 'Oui. Les formations sont des programmes privés, construits sur mesure : vos risques, vos locaux, votre matériel et le niveau de vos participants.',
      },
      {
        q: 'Combien coûte une formation ?',
        a: "Le prix dépend du programme, de la durée et du lieu. Décrivez votre demande dans le formulaire ci-dessus et je vous réponds avec une proposition.",
      },
      {
        q: 'Où ont lieu les formations pour pompiers ?',
        a: 'Les modules pour pompiers professionnels (comportement du feu, désincarcération, forcement de porte, USAR) sont donnés directement à la CFPB.',
      },
    ],
  },
  nl: {
    title: 'Veelgestelde vragen',
    lead: 'Antwoorden op de vragen die ik het vaakst krijg vóór een opleiding.',
    other: 'Nog een vraag? Schrijf me',
    guideLink: 'De verplichtingen van de werkgever in detail',
    items: [
      {
        q: 'Moet mijn bedrijf zijn werknemers opleiden?',
        a: 'Ja. In België vraagt de Codex over het welzijn op het werk (boek III, titel 3) de werkgever om een brandbestrijdingsdienst te organiseren met aangeduide werknemers, opgeleid in theorie en praktijk. Hun aantal volgt uit de brandrisicoanalyse. De opleiding Eerste Interventieploeg (EPI) beantwoordt aan die verplichting.',
        guide: true,
      },
      {
        q: 'Moet de opleiding herhaald worden?',
        a: 'Ja. De codex voorziet regelmatige herhalingsopleidingen voor de eerste interventieploeg, en minstens één evacuatieoefening per jaar voor alle personeelsleden. Ik kan beide bij u organiseren.',
        guide: true,
      },
      {
        q: 'Waar vindt de opleiding plaats?',
        a: 'Bij u, in uw gebouwen, overal in België, of bij mij. De oefeningen gebeuren met uw materiaal en in uw gebouwen: uw teams trainen daar waar ze zullen moeten optreden.',
      },
      {
        q: 'In welke taal?',
        a: 'In het Nederlands, het Frans of het Engels. Vermeld de taal van uw groep in uw bericht.',
      },
      {
        q: 'Hoe lang duurt een opleiding?',
        a: 'EPI niveau 1: 1 dag. EPI niveau 2: 3 dagen. Niveau 3 (ploegleider) wordt op aanvraag gepland. Reanimatie & eerste hulp: 1 dag. De modules voor brandweerlieden duren van 2 dagen tot 1 week.',
      },
      {
        q: 'Kan het programma aan mijn bedrijf worden aangepast?',
        a: 'Ja. De opleidingen zijn private programma’s op maat: uw risico’s, uw gebouwen, uw materiaal en het niveau van uw deelnemers.',
      },
      {
        q: 'Wat kost een opleiding?',
        a: 'De prijs hangt af van het programma, de duur en de locatie. Beschrijf uw vraag in het formulier hierboven en ik antwoord met een voorstel.',
      },
      {
        q: 'Waar vinden de opleidingen voor brandweerlieden plaats?',
        a: 'De modules voor beroepsbrandweerlieden (brandgedrag, bevrijding, deurforcering, USAR) worden rechtstreeks aan het CFPB gegeven.',
      },
    ],
  },
  en: {
    title: 'Frequently asked questions',
    lead: 'Answers to the questions I am asked most often before a course.',
    other: 'Another question? Write to me',
    guideLink: 'Employer obligations in detail',
    items: [
      {
        q: 'Does my company have to train its workers?',
        a: 'Yes. In Belgium, the Code on Well-being at Work (book III, title 3) requires employers to organise a fire-fighting service of designated workers, trained in theory and practice. How many follows from the fire risk assessment. The First Response Fire Team (EPI) course meets that obligation.',
        guide: true,
      },
      {
        q: 'Does the training need to be repeated?',
        a: 'Yes. The code requires regular refresher training for the first response team, and evacuation drills at least once a year for all staff. I can organise both at your premises.',
        guide: true,
      },
      {
        q: 'Where does the training take place?',
        a: 'At your premises, anywhere in Belgium, or at mine. Exercises use your equipment and your buildings: your teams train where they would have to act.',
      },
      {
        q: 'In which language?',
        a: 'In English, French or Dutch. Mention the language of your group in your message.',
      },
      {
        q: 'How long does a course last?',
        a: 'EPI level 1: 1 day. EPI level 2: 3 days. Level 3 (team leader) is planned on request. CPR & first aid: 1 day. The firefighter modules last from 2 days to 1 week.',
      },
      {
        q: 'Can the programme be adapted to my company?',
        a: 'Yes. Every course is a private, tailor-made programme: your risks, your premises, your equipment and the level of your participants.',
      },
      {
        q: 'How much does a course cost?',
        a: 'The price depends on the programme, its length and the location. Describe what you need in the form above and I will reply with a proposal.',
      },
      {
        q: 'Where are the firefighter courses held?',
        a: 'The modules for professional firefighters (fire behaviour, extrication, forcible entry, USAR) are taught directly at the CFPB.',
      },
    ],
  },
};
