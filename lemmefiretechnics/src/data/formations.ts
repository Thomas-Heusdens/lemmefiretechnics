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
  /**
   * Search engines: <title> (the site name is added when it fits), meta description, and
   * the page's H1 (null = use the name). Written around what people search for.
   */
  seo_title_fr: string; seo_title_nl: string; seo_title_en: string;
  seo_description_fr: string; seo_description_nl: string; seo_description_en: string;
  h1_fr: string | null; h1_nl: string | null; h1_en: string | null;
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
  /**
   * Search engines: <title> (the site name is added when it fits), meta description, and
   * the page's H1 (null = use the name). Written around what people search for.
   */
  seo_title_fr: string; seo_title_nl: string; seo_title_en: string;
  seo_description_fr: string; seo_description_nl: string; seo_description_en: string;
  h1_fr: string | null; h1_nl: string | null; h1_en: string | null;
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
    "image_desc_en": null,
    "seo_title_fr": "Formation premiers secours & RCP (DEA) en entreprise",
    "seo_description_fr": "Formation premiers secours en entreprise ou pour particuliers : RCP, défibrillateur (DEA), hémorragies et position latérale de sécurité. 1 jour, en Belgique.",
    "h1_fr": "Formation Premiers Secours & RCP",
    "seo_title_nl": "EHBO-opleiding & reanimatie (AED) voor bedrijven",
    "seo_description_nl": "EHBO-opleiding voor bedrijven en particulieren: reanimatie, AED, bloedingen stelpen en stabiele zijligging. 1 dag, in heel België.",
    "h1_nl": "EHBO-opleiding & Reanimatie",
    "seo_title_en": "First Aid & CPR Training (AED) for Companies",
    "seo_description_en": "First aid training for companies and individuals: CPR, using an AED, stopping severe bleeding and the recovery position. One day, across Belgium.",
    "h1_en": "First Aid & CPR Training"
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
    "image_desc_en": null,
    "seo_title_fr": "Formation CFBT – comportement du feu pour pompiers",
    "seo_description_fr": "Formation CFBT niveau 2 pour pompiers : lecture des fumées, door entry, techniques de lance, flashover et backdraft. 3 jours, avec un pompier professionnel.",
    "h1_fr": "Formation Lutte Contre l'Incendie (CFBT)",
    "seo_title_nl": "CFBT-opleiding brandgedrag voor brandweer",
    "seo_description_nl": "CFBT-opleiding niveau 2 voor brandweerlieden: rooklezen, deurprocedure, straalpijptechnieken, flashover en backdraft. 3 dagen, met een beroepsbrandweerman.",
    "h1_nl": "Opleiding Brandbestrijding (CFBT)",
    "seo_title_en": "CFBT Training – Fire Behaviour for Firefighters",
    "seo_description_en": "CFBT level 2 for firefighters: reading smoke, door entry, nozzle techniques, flashover and backdraft. 3 days with a professional firefighter.",
    "h1_en": "Firefighting Training (CFBT)"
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
    "image_desc_en": null,
    "seo_title_fr": "Formation désincarcération & secours technique",
    "seo_description_fr": "Formations de secours technique pour pompiers : désincarcération sur véhicules légers, forcement de porte et USAR Light (sauvetage-déblaiement).",
    "h1_fr": "Formation Secours Technique & Désincarcération",
    "seo_title_nl": "Opleiding technische hulpverlening & bevrijding",
    "seo_description_nl": "Technische hulpverlening voor brandweerlieden: bevrijding uit lichte voertuigen, deurforcering en USAR Light (redden en ruimen).",
    "h1_nl": "Opleiding Technische Hulpverlening & Bevrijding",
    "seo_title_en": "Vehicle Extrication & Technical Rescue Training",
    "seo_description_en": "Technical rescue training for firefighters: extrication from light vehicles, forcible entry and USAR Light (urban search and rescue).",
    "h1_en": "Technical Rescue & Vehicle Extrication Training"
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
    "image_desc_en": null,
    "seo_title_fr": "Formation EPI – Équipier de première intervention",
    "seo_description_fr": "Formation équipier de première intervention en entreprise, en 3 niveaux : extincteurs et évacuation, RIA, puis chef d'équipe. Sur site, partout en Belgique.",
    "h1_fr": "Formation Équipier de Première Intervention (EPI)",
    "seo_title_nl": "Opleiding eerste interventieploeg (EPI)",
    "seo_description_nl": "Opleiding eerste interventieploeg voor bedrijven in 3 niveaus: brandblussers en evacuatie, brandhaspels, dan ploegleider. Ter plaatse, in heel België.",
    "h1_nl": "Opleiding Eerste Interventieploeg (EPI)",
    "seo_title_en": "Fire Warden Training – First Response Fire Team",
    "seo_description_en": "Fire warden training for companies in 3 levels: extinguishers and evacuation, fire hose reels, then team leader. On site, across Belgium.",
    "h1_en": "Fire Warden Training (First Response Team)"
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
    ],
    "seo_title_fr": "Formation RCP, DEA & premiers soins – 1 jour",
    "seo_description_fr": "Formation RCP et premiers soins en 1 jour : massage cardiaque, utilisation du défibrillateur (DEA), arrêt des hémorragies et position latérale de sécurité.",
    "h1_fr": "Formation RCP & Premiers Soins",
    "seo_title_nl": "Cursus reanimatie, AED & EHBO – 1 dag",
    "seo_description_nl": "EHBO en reanimatie in 1 dag: hartmassage, gebruik van de AED, bloedingen stelpen en stabiele zijligging. Voor bedrijven en particulieren.",
    "h1_nl": "Cursus Reanimatie & EHBO",
    "seo_title_en": "CPR, AED & First Aid Course – 1 Day",
    "seo_description_en": "First aid and CPR in one day: chest compressions, using an AED, stopping severe bleeding and the recovery position. For companies and individuals.",
    "h1_en": "CPR & First Aid Course"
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
    "videos": [],
    "seo_title_fr": "Formation USAR Light – sauvetage-déblaiement",
    "seo_description_fr": "USAR Light en 1 semaine : marquage INSARAG, étaiement d'urgence, levage de charges et percement de béton pour sauver des victimes en milieu effondré.",
    "h1_fr": null,
    "seo_title_nl": "USAR Light-opleiding: redden en ruimen",
    "seo_description_nl": "USAR Light in 1 week: INSARAG-markering, noodstuttingen, lasten heffen en beton boren om slachtoffers uit ingestorte gebouwen te redden.",
    "h1_nl": null,
    "seo_title_en": "USAR Light Training – Urban Search & Rescue",
    "seo_description_en": "USAR Light in one week: INSARAG marking, emergency shoring, lifting heavy loads and concrete breaching to rescue casualties from collapsed buildings.",
    "h1_en": null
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
    ],
    "seo_title_fr": "Formation désincarcération – secours routier",
    "seo_description_fr": "Désincarcération sur véhicules légers en 3 jours : stabilisation, techniques de découpe, gestion des airbags et extraction de la victime dans la golden hour.",
    "h1_fr": "Désincarcération – Secours Routier Léger",
    "seo_title_nl": "Opleiding bevrijding uit voertuigen",
    "seo_description_nl": "Bevrijding uit lichte voertuigen in 3 dagen: stabilisatie, kniptechnieken, airbagbeheer en het slachtoffer bevrijden binnen het golden hour.",
    "h1_nl": "Bevrijding uit Lichte Voertuigen",
    "seo_title_en": "Vehicle Extrication Training – Road Rescue",
    "seo_description_en": "Light vehicle extrication in 3 days: stabilisation, cutting techniques, airbag management and casualty extraction within the golden hour.",
    "h1_en": "Vehicle Extrication – Light Vehicle Road Rescue"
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
    ],
    "seo_title_fr": "Formation forcement de porte (Halligan)",
    "seo_description_fr": "Forcement de porte en 2 jours : outil Halligan et hache, portes blindées, serrures, techniques destructives et non destructives, travail en binôme.",
    "h1_fr": null,
    "seo_title_nl": "Opleiding deurforcering (Halligan)",
    "seo_description_nl": "Deurforcering in 2 dagen: Halligan en bijl, gepantserde deuren, sloten, destructieve en niet-destructieve technieken, werken in duo.",
    "h1_nl": null,
    "seo_title_en": "Forcible Entry Training (Halligan Tool)",
    "seo_description_en": "Forcible entry in 2 days: Halligan tool and axe, security doors, locks, destructive and non-destructive techniques, working in pairs.",
    "h1_en": null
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
    ],
    "seo_title_fr": "CFBT niveau 2 : flashover & backdraft",
    "seo_description_fr": "CFBT niveau 2 en 3 jours : lecture des fumées, door entry, techniques de lance et hydraulique pour maîtriser flashover et backdraft en sécurité.",
    "h1_fr": null,
    "seo_title_nl": "CFBT niveau 2: flashover & backdraft",
    "seo_description_nl": "CFBT niveau 2 in 3 dagen: rooklezen, deurprocedure, straalpijptechnieken en hydraulica om flashover en backdraft veilig te beheersen.",
    "h1_nl": null,
    "seo_title_en": "CFBT Level 2: Flashover & Backdraft",
    "seo_description_en": "CFBT level 2 in 3 days: reading smoke, door entry, nozzle techniques and hydraulics to handle flashover and backdraft safely.",
    "h1_en": null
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
    ],
    "seo_title_fr": "Formation EPI niveau 1 : extincteurs & évacuation",
    "seo_description_fr": "EPI niveau 1 en 1 jour : triangle du feu, types d'extincteurs et manipulation, donner l'alerte et évacuer. Formation incendie de base pour votre personnel.",
    "h1_fr": "EPI Niveau 1 – Extincteurs & Évacuation",
    "seo_title_nl": "EPI niveau 1: brandblussers & evacuatie",
    "seo_description_nl": "EPI niveau 1 in 1 dag: vuurdriehoek, soorten brandblussers en hun gebruik, alarm slaan en evacueren. Basisopleiding brandbestrijding voor uw personeel.",
    "h1_nl": "EPI Niveau 1 – Brandblussers & Evacuatie",
    "seo_title_en": "Fire Warden Level 1: Extinguishers & Evacuation",
    "seo_description_en": "Fire warden level 1 in one day: the fire triangle, types of extinguisher and how to use them, raising the alarm and evacuating. Basic fire training for staff.",
    "h1_en": "Fire Warden Level 1 – Extinguishers & Evacuation"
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
    "videos": [],
    "seo_title_fr": "Formation EPI niveau 2 : RIA & feux d'hydrocarbures",
    "seo_description_fr": "EPI niveau 2 en 3 jours : utilisation des RIA, feux d'hydrocarbures, initiation à l'ARI et travail en binôme. La suite de la formation incendie en entreprise.",
    "h1_fr": "EPI Niveau 2 – RIA & Feux d'Hydrocarbures",
    "seo_title_nl": "EPI niveau 2: brandhaspels & vloeistofbranden",
    "seo_description_nl": "EPI niveau 2 in 3 dagen: gebruik van brandhaspels, koolwaterstofbranden, initiatie ademlucht en werken in duo. Het vervolg van de brandopleiding in uw bedrijf.",
    "h1_nl": "EPI Niveau 2 – Brandhaspels & Vloeistofbranden",
    "seo_title_en": "Fire Warden Level 2: Hose Reels & Liquid Fires",
    "seo_description_en": "Fire warden level 2 in 3 days: using fire hose reels, hydrocarbon fires, an introduction to breathing apparatus and working in pairs.",
    "h1_en": "Fire Warden Level 2 – Hose Reels & Liquid Fires"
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
    "videos": [],
    "seo_title_fr": "Formation chef d'équipe EPI (niveau 3)",
    "seo_description_fr": "Formation chef d'équipe de première intervention : leadership sous stress, plan d'urgence interne, communications et scénarios complexes avec ARI.",
    "h1_fr": null,
    "seo_title_nl": "Opleiding ploegleider EPI (niveau 3)",
    "seo_description_nl": "Opleiding ploegleider eerste interventie: leiderschap onder stress, intern noodplan, communicatie en complexe scenario's met ademlucht.",
    "h1_nl": null,
    "seo_title_en": "Fire Team Leader Training (Level 3)",
    "seo_description_en": "Fire team leader training: leadership under stress, internal emergency plan, communications and complex scenarios with breathing apparatus.",
    "h1_en": "Fire Warden Level 3 – Team Leader"
  }
];
