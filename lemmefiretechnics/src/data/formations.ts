// Content of the site, moved out of Supabase on 2026-12-04.
// Edit here, commit and push: Vercel rebuilds and prerenders every page.
// Text fields come in pairs: *_fr and *_nl (French is the fallback when *_nl is empty).

export interface Formation {
  id: string;
  /** Used in the URL: /formation/<slug>. Changing it breaks existing links (add a redirect in vercel.json). */
  slug: string;
  category: 'firefighter' | 'civilian';
  name_fr: string; name_nl: string;
  description_fr: string; description_nl: string;
  image_url: string;
  image_desc_fr: string | null; image_desc_nl: string | null;
  /** Instructor certificate shown on the formation ("Brevet applicable"), see brevets.ts. */
  brevet_id: string | null;
}

export interface FormationLevel {
  id: string;
  formation_id: string;
  /** Used in the URL: /formation/<slug>/level/<display_order>. */
  display_order: number;
  name_fr: string; name_nl: string;
  duration_fr: string; duration_nl: string;
  description_fr: string; description_nl: string;
  goals_fr: string; goals_nl: string;
  competencies_fr: string[]; competencies_nl: string[];
  sessions_per_week: number | null;
  image_url: string;
  gallery_urls: string[] | null;
  video_url: string | null;
  image_desc_fr: string | null; image_desc_nl: string | null;
}

export const formations: Formation[] = [
  {
    "id": "366afffa-0a7e-440a-a511-71685ff01333",
    "slug": "aide-medicale-urgente",
    "name_fr": "Aide Médicale Urgente",
    "name_nl": "Dringende Geneeskundige Hulpverlening",
    "description_fr": "Apprenez les gestes qui sauvent (RCP et premiers soins).",
    "description_nl": "Leer levensreddende handelingen (reanimatie en EHBO).",
    "category": "civilian",
    "image_url": "/premier_soin/hero.jpeg",
    "brevet_id": "4a5edac1-3771-4054-bcea-557223efc29c",
    "image_desc_fr": null,
    "image_desc_nl": null
  },
  {
    "id": "8ea1c6ef-d7a6-4fc6-958c-03a369251434",
    "slug": "lutte-contre-incendie",
    "name_fr": "Lutte Contre l'Incendie",
    "name_nl": "Brandbestrijding",
    "description_fr": "Perfectionnement en comportement du feu.",
    "description_nl": "Vervolmaking in brandgedrag.",
    "category": "firefighter",
    "image_url": "/CFBT/eteindre_2.jpeg",
    "brevet_id": "9031d96b-7263-4d8a-97c2-0893d7b1424a",
    "image_desc_fr": null,
    "image_desc_nl": null
  },
  {
    "id": "88d74f67-1fce-4004-902d-bf7476ed97fc",
    "slug": "secours-technique",
    "name_fr": "Secours Technique",
    "name_nl": "Technische Hulpverlening",
    "description_fr": "Modules spécialisés : Sauvetage-Déblaiement et Désincarcération.",
    "description_nl": "Gespecialiseerde modules: Redden & Ruimen en Bevrijding.",
    "category": "firefighter",
    "image_url": "/st_vl/demontage_4.jpg",
    "brevet_id": "a3cfc8fb-60a1-44c5-9667-95f8bc436fd3",
    "image_desc_fr": null,
    "image_desc_nl": null
  },
  {
    "id": "ce1ec79f-9576-43bf-b129-3f21b8c45952",
    "slug": "equipier-premiere-intervention",
    "name_fr": "Équipier de Première Intervention",
    "name_nl": "Eerste Interventieploeglid",
    "description_fr": "Formation complète pour devenir un acteur clé de la sécurité incendie en entreprise.",
    "description_nl": "Volledige opleiding om een sleutelrol te spelen in de brandveiligheid binnen uw bedrijf.",
    "category": "civilian",
    "image_url": "/epi/cours.jpeg",
    "brevet_id": "3b046c77-6a92-4d2c-9bb3-e766074ef873",
    "image_desc_fr": null,
    "image_desc_nl": null
  }
];

export const formationLevels: FormationLevel[] = [
  {
    "id": "d52c1183-7361-4898-9e22-5ea15470d870",
    "formation_id": "366afffa-0a7e-440a-a511-71685ff01333",
    "name_fr": "RCP & Premiers Soins",
    "name_nl": "Reanimatie & EHBO",
    "duration_fr": "1 jour",
    "duration_nl": "1 dag",
    "description_fr": "Programme complet de secourisme pour civils.",
    "description_nl": "Volledig EHBO-programma voor burgers.",
    "goals_fr": "Maîtriser la chaîne de survie.",
    "goals_nl": "De overlevingsketen beheersen.",
    "competencies_fr": [
      "Massage cardiaque (RCP)",
      "Utilisation du DEA",
      "Arrêt des hémorragies",
      "Position Latérale de Sécurité"
    ],
    "competencies_nl": [
      "Hartmassage (CPR)",
      "Gebruik van AED",
      "Bloedingen stelpen",
      "Stabiele zijligging"
    ],
    "sessions_per_week": 1,
    "image_url": "/premier_soin/ambu.jpeg",
    "gallery_urls": [
      "/premier_soin/ambu.jpeg",
      "/premier_soin/echelle.jpeg",
      "/premier_soin/fake_body.jpg",
      "/premier_soin/instructeur.jpeg",
      "/premier_soin/ambulance_1.jpeg",
      "/premier_soin/hero.jpeg",
      "/premier_soin/instructeur5.jpeg"
    ],
    "video_url": "",
    "display_order": 1,
    "image_desc_fr": null,
    "image_desc_nl": null
  },
  {
    "id": "aba4279b-e422-4a10-985e-d6aaa0a8ed2e",
    "formation_id": "88d74f67-1fce-4004-902d-bf7476ed97fc",
    "name_fr": "USAR Light (Sauvetage-Déblaiement)",
    "name_nl": "USAR Light (Redden & Ruimen)",
    "duration_fr": "1 semaine",
    "duration_nl": "1 week",
    "description_fr": "Techniques de recherche et sauvetage en milieu effondré.",
    "description_nl": "Zoek- en reddingstechnieken in ingestorte omgevingen.",
    "goals_fr": "Sécuriser une zone de chaos et extraire des victimes.",
    "goals_nl": "Een chaoszone beveiligen en slachtoffers evacueren.",
    "competencies_fr": [
      "Marquage INSARAG",
      "Étaiement d'urgence",
      "Levage de charges",
      "Percement béton",
      "Écoute"
    ],
    "competencies_nl": [
      "INSARAG-markering",
      "Noodstuttingen",
      "Lasten heffen",
      "Beton boren",
      "Luistertechnieken"
    ],
    "sessions_per_week": 5,
    "image_url": "/usar/usar2.jpeg",
    "gallery_urls": [
      "/usar/usar2.jpeg",
      "/usar/usar.jpeg"
    ],
    "video_url": "",
    "display_order": 1,
    "image_desc_fr": null,
    "image_desc_nl": null
  },
  {
    "id": "54a2d01a-28da-47a6-bf7d-0ffc048dd09c",
    "formation_id": "88d74f67-1fce-4004-902d-bf7476ed97fc",
    "name_fr": "Secours Routier Léger",
    "name_nl": "Technische Hulpverlening Licht",
    "duration_fr": "3 jours",
    "duration_nl": "3 dagen",
    "description_fr": "Désincarcération rapide sur véhicules légers.",
    "description_nl": "Snelle bevrijding uit lichte voertuigen.",
    "goals_fr": "Optimiser le Golden Hour lors d'accidents.",
    "goals_nl": "Het Golden Hour optimaliseren bij ongevallen.",
    "competencies_fr": [
      "Stabilisation véhicule",
      "Techniques de découpe",
      "Extraction victime",
      "Gestion airbags",
      "Protection incendie"
    ],
    "competencies_nl": [
      "Voertuigstabilisatie",
      "Kniptechnieken",
      "Slachtoffer bevrijden",
      "Airbagbeheer",
      "Brandbeveiliging"
    ],
    "sessions_per_week": 2,
    "image_url": "/st_vl/stacked_cars_2.webp",
    "gallery_urls": [
      "/st_vl/stacked_cars_2.webp",
      "/st_vl/instructions.jpeg",
      "/st_vl/groupe.jpeg",
      "/st_vl/guettage.jpeg",
      "/st_vl/demontage_4.jpg",
      "/st_vl/demontage_3.jpeg",
      "/st_vl/demontage_2.jpeg",
      "/st_vl/car_in_truck.jpg",
      "/st_vl/cars_stacked.webp",
      "/st_vl/action.jpeg"
    ],
    "video_url": "",
    "display_order": 2,
    "image_desc_fr": null,
    "image_desc_nl": null
  },
  {
    "id": "1653dc25-b51a-4ef3-ac8a-1e82a70f7483",
    "formation_id": "88d74f67-1fce-4004-902d-bf7476ed97fc",
    "name_fr": "Forcement de Porte",
    "name_nl": "Deurforcering",
    "duration_fr": "2 jours",
    "duration_nl": "2 dagen",
    "description_fr": "Techniques d'effraction pour l'accès rapide.",
    "description_nl": "Inbraaktechnieken voor snelle toegang.",
    "goals_fr": "Maîtriser les techniques non-destructives et destructives.",
    "goals_nl": "Beheersen van niet-destructieve en destructieve technieken.",
    "competencies_fr": [
      "Outil Halligan & Hache",
      "Porte blindée",
      "Gestion serrures",
      "Travail en binôme"
    ],
    "competencies_nl": [
      "Halligan & Bijl",
      "Gepantserde deur",
      "Slotenbeheer",
      "Werken in duo"
    ],
    "sessions_per_week": 1,
    "image_url": "/Forcement_de_porte/porte_1.jpeg",
    "gallery_urls": [
      "/Forcement_de_porte/porte_1.jpeg",
      "/Forcement_de_porte/forcement.jpeg",
      "/Forcement_de_porte/forcement2.jpeg",
      "/Forcement_de_porte/materiel_4.jpeg"
    ],
    "video_url": "",
    "display_order": 3,
    "image_desc_fr": null,
    "image_desc_nl": null
  },
  {
    "id": "b442005f-e701-4325-aabf-4ba9ac0ac211",
    "formation_id": "8ea1c6ef-d7a6-4fc6-958c-03a369251434",
    "name_fr": "CFBT Niveau 2 (Comportement du Feu)",
    "name_nl": "CFBT Niveau 2 (Brandgedrag)",
    "duration_fr": "3 jours",
    "duration_nl": "3 dagen",
    "description_fr": "Formation avancée sur les phénomènes thermiques.",
    "description_nl": "Geavanceerde training over thermische fenomenen.",
    "goals_fr": "Maîtriser l'environnement thermique (Flashover, Backdraft).",
    "goals_nl": "De thermische omgeving beheersen (Flashover, Backdraft).",
    "competencies_fr": [
      "Lecture des fumées",
      "Door entry",
      "Techniques de lance",
      "Hydraulique",
      "Sécurité thermique"
    ],
    "competencies_nl": [
      "Rooklezen",
      "Deurprocedure",
      "Straalpijptechnieken",
      "Hydraulica",
      "Thermische veiligheid"
    ],
    "sessions_per_week": 2,
    "image_url": "/CFBT/eteint_3.jpeg",
    "gallery_urls": [
      "/CFBT/eteint_3.jpeg",
      "/CFBT/Cours.jpeg",
      "/CFBT/action.jpeg",
      "/CFBT/talk.jpeg",
      "/CFBT/selfie.jpeg",
      "/CFBT/preparation_8.jpeg",
      "/CFBT/preparation_7.jpeg",
      "/CFBT/preparation_3.jpeg",
      "/CFBT/preparation_2.jpeg",
      "/CFBT/eteindre_3.jpeg",
      "/CFBT/eteindre_2.jpeg",
      "/CFBT/eau_2.jpeg",
      "/CFBT/eau_1.jpeg"
    ],
    "video_url": "https://www.youtube.com/watch?v=ScMzIvxBSi4",
    "display_order": 1,
    "image_desc_fr": null,
    "image_desc_nl": null
  },
  {
    "id": "47511ad2-a19f-455c-ac7e-caaff59d2b46",
    "formation_id": "ce1ec79f-9576-43bf-b129-3f21b8c45952",
    "name_fr": "EPI Niveau 1 - Fondamentaux",
    "name_nl": "EPI Niveau 1 - Basisprincipes",
    "duration_fr": "1 jour",
    "duration_nl": "1 dag",
    "description_fr": "Initiation à la lutte contre le feu et évacuation.",
    "description_nl": "Introductie tot brandbestrijding en evacuatie.",
    "goals_fr": "Acquérir les réflexes de base pour donner l'alerte et utiliser un extincteur.",
    "goals_nl": "De basisreflexen verwerven om alarm te slaan en een brandblusser te gebruiken.",
    "competencies_fr": [
      "Triangle du feu",
      "Types d'extincteurs",
      "Alerte et Alarme",
      "Évacuation simple",
      "Sécurité individuelle"
    ],
    "competencies_nl": [
      "Vuurdriehoek",
      "Soorten blussers",
      "Melding en Alarm",
      "Eenvoudige evacuatie",
      "Individuele veiligheid"
    ],
    "sessions_per_week": 1,
    "image_url": "/cours/entreprise.jpeg",
    "gallery_urls": [
      "/cours/entreprise.jpeg",
      "/epi/feu.jpeg",
      "/epi/cours.jpeg",
      "/groupe/talk_2.jpeg"
    ],
    "video_url": "",
    "display_order": 1,
    "image_desc_fr": null,
    "image_desc_nl": null
  },
  {
    "id": "e586c99d-118d-4be4-a9d5-1fd5c18220e2",
    "formation_id": "ce1ec79f-9576-43bf-b129-3f21b8c45952",
    "name_fr": "EPI Niveau 2 - Intermédiaire",
    "name_nl": "EPI Niveau 2 - Gevorderd",
    "duration_fr": "3 jours",
    "duration_nl": "3 dagen",
    "description_fr": "Techniques avancées d'extinction et gestion d'équipe.",
    "description_nl": "Geavanceerde blustechnieken en teammanagement.",
    "goals_fr": "Approfondir les connaissances sur les RIA et coordonner une équipe.",
    "goals_nl": "Kennis van brandhaspels verdiepen en een team coördineren.",
    "competencies_fr": [
      "Utilisation des RIA",
      "Feux d'hydrocarbures",
      "Port des ARI (initiation)",
      "Coordination binôme"
    ],
    "competencies_nl": [
      "Gebruik van brandhaspels",
      "Koolwaterstofbranden",
      "Ademlucht (initiatie)",
      "Duo-coördinatie"
    ],
    "sessions_per_week": 3,
    "image_url": "/epi/feu.jpeg",
    "gallery_urls": [
      "/cours/entreprise.jpeg",
      "/epi/feu.jpeg",
      "/epi/cours.jpeg",
      "/groupe/talk_2.jpeg"
    ],
    "video_url": "",
    "display_order": 2,
    "image_desc_fr": null,
    "image_desc_nl": null
  },
  {
    "id": "7f612cdf-8a05-4d19-b9ca-fff0bb7c3547",
    "formation_id": "ce1ec79f-9576-43bf-b129-3f21b8c45952",
    "name_fr": "EPI Niveau 3 - Chef d'Équipe",
    "name_nl": "EPI Niveau 3 - Ploegleider",
    "duration_fr": "Sur demande",
    "duration_nl": "Op aanvraag",
    "description_fr": "Commandement et gestion de crise en milieu industriel.",
    "description_nl": "Commando en crisisbeheer in industriële omgeving.",
    "goals_fr": "Devenir un leader capable de gérer une situation de crise.",
    "goals_nl": "Een leider worden die een crisissituatie kan beheersen.",
    "competencies_fr": [
      "Leadership sous stress",
      "Plan d'Opération Interne",
      "Gestion communications",
      "Scénarios complexes",
      "Progression avec ARI"
    ],
    "competencies_nl": [
      "Leiderschap onder stress",
      "Intern Noodplan",
      "Communicatiebeheer",
      "Complexe scenario's",
      "Vordering met perslucht"
    ],
    "sessions_per_week": null,
    "image_url": "/groupe/talk_2.jpeg",
    "gallery_urls": [
      "/groupe/talk_2.jpeg",
      "/cours/entreprise.jpeg",
      "/epi/feu.jpeg",
      "/epi/cours.jpeg"
    ],
    "video_url": "",
    "display_order": 3,
    "image_desc_fr": null,
    "image_desc_nl": null
  }
];
