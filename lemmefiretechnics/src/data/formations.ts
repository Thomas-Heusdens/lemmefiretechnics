// Content of the site, moved out of Supabase on 2026-12-04.
// Edit here, commit and push: Vercel rebuilds and prerenders every page.
// Text fields come in threes: *_fr, *_nl and *_en (French is the fallback when one is empty).

export interface Formation {
  id: string;
  /**
   * URL slugs: /formation/<slug> (French, also the internal id used in links),
   * /nl/opleiding/<slug_nl>, /en/course/<slug_en>. Changing one breaks existing links:
   * add a redirect in vercel.json.
   */
  slug: string; slug_nl: string; slug_en: string;
  category: 'firefighter' | 'civilian';
  name_fr: string; name_nl: string; name_en: string;
  description_fr: string; description_nl: string; description_en: string;
  image_url: string;
  image_desc_fr: string | null; image_desc_nl: string | null; image_desc_en: string | null;
  /** Instructor certificate shown on the formation ("Brevet applicable"), see brevets.ts. */
  brevet_id: string | null;
}

export interface FormationVideo {
  url: string;
  title_fr: string; title_nl: string; title_en: string;
}

export interface FormationLevel {
  id: string;
  formation_id: string;
  /** Used in the URL: /formation/<slug>/niveau/<display_order> (level in English). */
  display_order: number;
  name_fr: string; name_nl: string; name_en: string;
  duration_fr: string; duration_nl: string; duration_en: string;
  description_fr: string; description_nl: string; description_en: string;
  goals_fr: string; goals_nl: string; goals_en: string;
  competencies_fr: string[]; competencies_nl: string[]; competencies_en: string[];
  sessions_per_week: number | null;
  image_url: string;
  gallery_urls: string[] | null;
  video_url: string | null;
  image_desc_fr: string | null; image_desc_nl: string | null; image_desc_en: string | null;
  /** Clips shown on the level page: web versions in public/videos (scripts/optimize-videos.mjs). */
  videos: FormationVideo[];
}

export const formations: Formation[] = [
  {
    "id": "366afffa-0a7e-440a-a511-71685ff01333",
    "slug": "aide-medicale-urgente",
    "slug_nl": "dringende-geneeskundige-hulpverlening",
    "slug_en": "emergency-first-aid",
    "name_fr": "Aide Médicale Urgente",
    "name_nl": "Dringende Geneeskundige Hulpverlening",
    "name_en": "Emergency First Aid",
    "description_fr": "Apprenez les gestes qui sauvent (RCP et premiers soins).",
    "description_nl": "Leer levensreddende handelingen (reanimatie en EHBO).",
    "description_en": "Learn life-saving skills (CPR and first aid).",
    "category": "civilian",
    "image_url": "/premier_soin/hero.jpeg",
    "brevet_id": "4a5edac1-3771-4054-bcea-557223efc29c",
    "image_desc_fr": null,
    "image_desc_nl": null,
    "image_desc_en": null
  },
  {
    "id": "8ea1c6ef-d7a6-4fc6-958c-03a369251434",
    "slug": "lutte-contre-incendie",
    "slug_nl": "brandbestrijding",
    "slug_en": "firefighting",
    "name_fr": "Lutte Contre l'Incendie",
    "name_nl": "Brandbestrijding",
    "name_en": "Firefighting",
    "description_fr": "Perfectionnement en comportement du feu.",
    "description_nl": "Vervolmaking in brandgedrag.",
    "description_en": "Advanced training in fire behaviour.",
    "category": "firefighter",
    "image_url": "/CFBT/eteindre_2.jpeg",
    "brevet_id": "9031d96b-7263-4d8a-97c2-0893d7b1424a",
    "image_desc_fr": null,
    "image_desc_nl": null,
    "image_desc_en": null
  },
  {
    "id": "88d74f67-1fce-4004-902d-bf7476ed97fc",
    "slug": "secours-technique",
    "slug_nl": "technische-hulpverlening",
    "slug_en": "technical-rescue",
    "name_fr": "Secours Technique",
    "name_nl": "Technische Hulpverlening",
    "name_en": "Technical Rescue",
    "description_fr": "Modules spécialisés : Sauvetage-Déblaiement et Désincarcération.",
    "description_nl": "Gespecialiseerde modules: Redden & Ruimen en Bevrijding.",
    "description_en": "Specialised modules: urban search and rescue, and vehicle extrication.",
    "category": "firefighter",
    "image_url": "/st_vl/demontage_4.jpg",
    "brevet_id": "a3cfc8fb-60a1-44c5-9667-95f8bc436fd3",
    "image_desc_fr": null,
    "image_desc_nl": null,
    "image_desc_en": null
  },
  {
    "id": "ce1ec79f-9576-43bf-b129-3f21b8c45952",
    "slug": "equipier-premiere-intervention",
    "slug_nl": "eerste-interventieploeg",
    "slug_en": "first-response-fire-team",
    "name_fr": "Équipier de Première Intervention",
    "name_nl": "Eerste Interventieploeglid",
    "name_en": "First Response Fire Team",
    "description_fr": "Formation complète pour devenir un acteur clé de la sécurité incendie en entreprise.",
    "description_nl": "Volledige opleiding om een sleutelrol te spelen in de brandveiligheid binnen uw bedrijf.",
    "description_en": "Complete training to become a key player in fire safety at your company.",
    "category": "civilian",
    "image_url": "/epi/cours.jpeg",
    "brevet_id": "3b046c77-6a92-4d2c-9bb3-e766074ef873",
    "image_desc_fr": null,
    "image_desc_nl": null,
    "image_desc_en": null
  }
];

export const formationLevels: FormationLevel[] = [
  {
    "id": "d52c1183-7361-4898-9e22-5ea15470d870",
    "formation_id": "366afffa-0a7e-440a-a511-71685ff01333",
    "name_fr": "RCP & Premiers Soins",
    "name_nl": "Reanimatie & EHBO",
    "name_en": "CPR & First Aid",
    "duration_fr": "1 jour",
    "duration_nl": "1 dag",
    "duration_en": "1 day",
    "description_fr": "Programme complet de secourisme pour civils.",
    "description_nl": "Volledig EHBO-programma voor burgers.",
    "description_en": "Complete first aid programme for civilians.",
    "goals_fr": "Maîtriser la chaîne de survie.",
    "goals_nl": "De overlevingsketen beheersen.",
    "goals_en": "Master the chain of survival.",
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
    "competencies_en": [
      "Chest compressions (CPR)",
      "Using an AED",
      "Stopping severe bleeding",
      "Recovery position"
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
    "image_desc_nl": null,
    "image_desc_en": null,
    "videos": [
      {
        "url": "/videos/premier_soin/VideoBrancare.mp4",
        "title_fr": "Évacuation sur brancard",
        "title_nl": "Evacuatie met een brancard",
        "title_en": "Stretcher evacuation"
      }
    ]
  },
  {
    "id": "aba4279b-e422-4a10-985e-d6aaa0a8ed2e",
    "formation_id": "88d74f67-1fce-4004-902d-bf7476ed97fc",
    "name_fr": "USAR Light (Sauvetage-Déblaiement)",
    "name_nl": "USAR Light (Redden & Ruimen)",
    "name_en": "USAR Light (Urban Search and Rescue)",
    "duration_fr": "1 semaine",
    "duration_nl": "1 week",
    "duration_en": "1 week",
    "description_fr": "Techniques de recherche et sauvetage en milieu effondré.",
    "description_nl": "Zoek- en reddingstechnieken in ingestorte omgevingen.",
    "description_en": "Search and rescue techniques in collapsed structures.",
    "goals_fr": "Sécuriser une zone de chaos et extraire des victimes.",
    "goals_nl": "Een chaoszone beveiligen en slachtoffers evacueren.",
    "goals_en": "Secure a disaster area and extract casualties.",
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
    "competencies_en": [
      "INSARAG marking",
      "Emergency shoring",
      "Lifting heavy loads",
      "Concrete breaching",
      "Listening techniques"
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
    "image_desc_nl": null,
    "image_desc_en": null,
    "videos": []
  },
  {
    "id": "54a2d01a-28da-47a6-bf7d-0ffc048dd09c",
    "formation_id": "88d74f67-1fce-4004-902d-bf7476ed97fc",
    "name_fr": "Secours Routier Léger",
    "name_nl": "Technische Hulpverlening Licht",
    "name_en": "Light Vehicle Road Rescue",
    "duration_fr": "3 jours",
    "duration_nl": "3 dagen",
    "duration_en": "3 days",
    "description_fr": "Désincarcération rapide sur véhicules légers.",
    "description_nl": "Snelle bevrijding uit lichte voertuigen.",
    "description_en": "Rapid extrication from light vehicles.",
    "goals_fr": "Optimiser le Golden Hour lors d'accidents.",
    "goals_nl": "Het Golden Hour optimaliseren bij ongevallen.",
    "goals_en": "Make the most of the Golden Hour at road accidents.",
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
    "competencies_en": [
      "Vehicle stabilisation",
      "Cutting techniques",
      "Casualty extraction",
      "Airbag management",
      "Fire protection"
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
    "image_desc_nl": null,
    "image_desc_en": null,
    "videos": [
      {
        "url": "/videos/st_vl/video1.mp4",
        "title_fr": "Désincarcération",
        "title_nl": "Bevrijding uit een voertuig",
        "title_en": "Vehicle extrication"
      },
      {
        "url": "/videos/st_vl/VideoDemontage.mp4",
        "title_fr": "Démontage d'un véhicule",
        "title_nl": "Een voertuig demonteren",
        "title_en": "Dismantling a vehicle"
      },
      {
        "url": "/videos/st_vl/video2.mp4",
        "title_fr": "Challenge de désincarcération",
        "title_nl": "Bevrijdingschallenge",
        "title_en": "Extrication challenge"
      }
    ]
  },
  {
    "id": "1653dc25-b51a-4ef3-ac8a-1e82a70f7483",
    "formation_id": "88d74f67-1fce-4004-902d-bf7476ed97fc",
    "name_fr": "Forcement de Porte",
    "name_nl": "Deurforcering",
    "name_en": "Forcible Entry",
    "duration_fr": "2 jours",
    "duration_nl": "2 dagen",
    "duration_en": "2 days",
    "description_fr": "Techniques d'effraction pour l'accès rapide.",
    "description_nl": "Inbraaktechnieken voor snelle toegang.",
    "description_en": "Breaching techniques for rapid access.",
    "goals_fr": "Maîtriser les techniques non-destructives et destructives.",
    "goals_nl": "Beheersen van niet-destructieve en destructieve technieken.",
    "goals_en": "Master non-destructive and destructive techniques.",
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
    "competencies_en": [
      "Halligan tool & axe",
      "Security doors",
      "Lock handling",
      "Working in pairs"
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
    "image_desc_nl": null,
    "image_desc_en": null,
    "videos": [
      {
        "url": "/videos/Forcement_de_porte/video.mp4",
        "title_fr": "Forcement de porte",
        "title_nl": "Deurforcering",
        "title_en": "Forcible entry"
      }
    ]
  },
  {
    "id": "b442005f-e701-4325-aabf-4ba9ac0ac211",
    "formation_id": "8ea1c6ef-d7a6-4fc6-958c-03a369251434",
    "name_fr": "CFBT Niveau 2 (Comportement du Feu)",
    "name_nl": "CFBT Niveau 2 (Brandgedrag)",
    "name_en": "CFBT Level 2 (Fire Behaviour)",
    "duration_fr": "3 jours",
    "duration_nl": "3 dagen",
    "duration_en": "3 days",
    "description_fr": "Formation avancée sur les phénomènes thermiques.",
    "description_nl": "Geavanceerde training over thermische fenomenen.",
    "description_en": "Advanced training on thermal phenomena.",
    "goals_fr": "Maîtriser l'environnement thermique (Flashover, Backdraft).",
    "goals_nl": "De thermische omgeving beheersen (Flashover, Backdraft).",
    "goals_en": "Control the thermal environment (flashover, backdraft).",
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
    "competencies_en": [
      "Reading smoke",
      "Door entry",
      "Nozzle techniques",
      "Hydraulics",
      "Thermal safety"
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
    "image_desc_nl": null,
    "image_desc_en": null,
    "videos": [
      {
        "url": "/videos/CFBT/video1.mp4",
        "title_fr": "Exercice d'extinction",
        "title_nl": "Blusoefening",
        "title_en": "Firefighting drill"
      },
      {
        "url": "/videos/CFBT/video2.mp4",
        "title_fr": "Attaque sur feu réel",
        "title_nl": "Aanval op een echte brand",
        "title_en": "Live fire attack"
      }
    ]
  },
  {
    "id": "47511ad2-a19f-455c-ac7e-caaff59d2b46",
    "formation_id": "ce1ec79f-9576-43bf-b129-3f21b8c45952",
    "name_fr": "EPI Niveau 1 - Fondamentaux",
    "name_nl": "EPI Niveau 1 - Basisprincipes",
    "name_en": "Fire Team Level 1 - Fundamentals",
    "duration_fr": "1 jour",
    "duration_nl": "1 dag",
    "duration_en": "1 day",
    "description_fr": "Initiation à la lutte contre le feu et évacuation.",
    "description_nl": "Introductie tot brandbestrijding en evacuatie.",
    "description_en": "Introduction to firefighting and evacuation.",
    "goals_fr": "Acquérir les réflexes de base pour donner l'alerte et utiliser un extincteur.",
    "goals_nl": "De basisreflexen verwerven om alarm te slaan en een brandblusser te gebruiken.",
    "goals_en": "Learn the basic reflexes to raise the alarm and use a fire extinguisher.",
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
    "competencies_en": [
      "Fire triangle",
      "Types of extinguishers",
      "Raising the alarm",
      "Simple evacuation",
      "Personal safety"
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
    "image_desc_nl": null,
    "image_desc_en": null,
    "videos": [
      {
        "url": "/videos/epi/video.mp4",
        "title_fr": "Feu d'huile de cuisson",
        "title_nl": "Brand in frituurolie",
        "title_en": "Cooking oil fire"
      }
    ]
  },
  {
    "id": "e586c99d-118d-4be4-a9d5-1fd5c18220e2",
    "formation_id": "ce1ec79f-9576-43bf-b129-3f21b8c45952",
    "name_fr": "EPI Niveau 2 - Intermédiaire",
    "name_nl": "EPI Niveau 2 - Gevorderd",
    "name_en": "Fire Team Level 2 - Intermediate",
    "duration_fr": "3 jours",
    "duration_nl": "3 dagen",
    "duration_en": "3 days",
    "description_fr": "Techniques avancées d'extinction et gestion d'équipe.",
    "description_nl": "Geavanceerde blustechnieken en teammanagement.",
    "description_en": "Advanced extinguishing techniques and team management.",
    "goals_fr": "Approfondir les connaissances sur les RIA et coordonner une équipe.",
    "goals_nl": "Kennis van brandhaspels verdiepen en een team coördineren.",
    "goals_en": "Deepen your knowledge of fire hose reels and coordinate a team.",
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
    "competencies_en": [
      "Using fire hose reels",
      "Hydrocarbon fires",
      "Breathing apparatus (introduction)",
      "Coordinating in pairs"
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
    "image_desc_nl": null,
    "image_desc_en": null,
    "videos": []
  },
  {
    "id": "7f612cdf-8a05-4d19-b9ca-fff0bb7c3547",
    "formation_id": "ce1ec79f-9576-43bf-b129-3f21b8c45952",
    "name_fr": "EPI Niveau 3 - Chef d'Équipe",
    "name_nl": "EPI Niveau 3 - Ploegleider",
    "name_en": "Fire Team Level 3 - Team Leader",
    "duration_fr": "Sur demande",
    "duration_nl": "Op aanvraag",
    "duration_en": "On request",
    "description_fr": "Commandement et gestion de crise en milieu industriel.",
    "description_nl": "Commando en crisisbeheer in industriële omgeving.",
    "description_en": "Command and crisis management in industrial settings.",
    "goals_fr": "Devenir un leader capable de gérer une situation de crise.",
    "goals_nl": "Een leider worden die een crisissituatie kan beheersen.",
    "goals_en": "Become a leader able to manage a crisis.",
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
    "competencies_en": [
      "Leadership under stress",
      "Internal emergency plan",
      "Communications management",
      "Complex scenarios",
      "Advancing with breathing apparatus"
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
    "image_desc_nl": null,
    "image_desc_en": null,
    "videos": []
  }
];
