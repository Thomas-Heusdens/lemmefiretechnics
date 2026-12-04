// Content of the site, moved out of Supabase on 2026-12-04.
// Edit here, commit and push: Vercel rebuilds and prerenders every page.
// Text fields come in pairs: *_fr and *_nl (French is the fallback when *_nl is empty).

export interface Brevet {
  id: string;
  name_fr: string; name_nl: string;
  description_fr: string; description_nl: string;
  category_fr: string; category_nl: string;
  /** PDF in public/brevet/… */
  pdf_url: string;
}

export const brevets: Brevet[] = [
  {
    "id": "4af05fe7-b4a5-4707-be65-698f7505835f",
    "name_fr": "Instructeur IFA",
    "name_nl": "Instructeur IFA",
    "description_fr": "Certification internationale d'instructeur (International Fire Academy).",
    "description_nl": "Internationale instructeurscertificering (International Fire Academy).",
    "category_fr": "Brevets Étrangers",
    "category_nl": "Buitenlandse Brevetten",
    "pdf_url": "/brevet/brevet_etranger/IFA.pdf"
  },
  {
    "id": "ea1287e8-1fd6-4062-a874-82436a008981",
    "name_fr": "Sauvetage Technique Poids Lourds",
    "name_nl": "Technische Redding Zwaar Vervoer",
    "description_fr": "Spécialisation en désincarcération sur véhicules lourds.",
    "description_nl": "Specialisatie in bevrijding uit zware voertuigen.",
    "category_fr": "Brevets Étrangers",
    "category_nl": "Buitenlandse Brevetten",
    "pdf_url": "/brevet/brevet_etranger/ST_camion.pdf"
  },
  {
    "id": "440534cd-1d5a-440f-bc9d-ccb38ef64c52",
    "name_fr": "Weber Rescue Systems",
    "name_nl": "Weber Rescue Systems",
    "description_fr": "Certification technique sur matériel Weber.",
    "description_nl": "Technische certificering voor Weber-materieel.",
    "category_fr": "Brevets Étrangers",
    "category_nl": "Buitenlandse Brevetten",
    "pdf_url": "/brevet/brevet_etranger/WEBER.pdf"
  },
  {
    "id": "878ab3f0-eb4b-4b0f-b313-81963f6fd7c8",
    "name_fr": "Croix Défense & Sécurité",
    "name_nl": "Kruis voor Defensie & Veiligheid",
    "description_fr": "Reconnaissance pour services rendus.",
    "description_nl": "Erkenning voor bewezen diensten.",
    "category_fr": "Distinctions",
    "category_nl": "Onderscheidingen",
    "pdf_url": "/brevet/d&s.pdf"
  },
  {
    "id": "67327812-a8e1-4021-9df6-0b46eb379da0",
    "name_fr": "Brevet Adjudant",
    "name_nl": "Brevet Adjudant",
    "description_fr": "Brevet de formation pour le grade d'Adjudant (OFF1).",
    "description_nl": "Opleidingsbrevet voor de graad van Adjudant (OFF1).",
    "category_fr": "Grades Pompier",
    "category_nl": "Brandweergraden",
    "pdf_url": "/brevet/brevet_pompier/adj.pdf"
  },
  {
    "id": "ffbe50da-8659-484a-bdd2-d931884d0024",
    "name_fr": "Brevet Caporal",
    "name_nl": "Brevet Korporaal",
    "description_fr": "Brevet de formation pour le grade de Caporal (GR1).",
    "description_nl": "Opleidingsbrevet voor de graad van Korporaal (GR1).",
    "category_fr": "Grades Pompier",
    "category_nl": "Brandweergraden",
    "pdf_url": "/brevet/brevet_pompier/cpl.pdf"
  },
  {
    "id": "ebd2cd25-698a-443d-9ec8-5d3448e26827",
    "name_fr": "Brevet Sergent",
    "name_nl": "Brevet Sergeant",
    "description_fr": "Brevet de formation pour le grade de Sergent (MO1).",
    "description_nl": "Opleidingsbrevet voor de graad van Sergeant (MO1).",
    "category_fr": "Grades Pompier",
    "category_nl": "Brandweergraden",
    "pdf_url": "/brevet/brevet_pompier/sgt.pdf"
  },
  {
    "id": "3b046c77-6a92-4d2c-9bb3-e766074ef873",
    "name_fr": "Formation Pédagogique (FOROP)",
    "name_nl": "Pedagogische Opleiding (FOROP)",
    "description_fr": "Formation aux techniques d'apprentissage pour adultes.",
    "description_nl": "Training in leertechnieken voor volwassenen.",
    "category_fr": "Pédagogie",
    "category_nl": "Pedagogie",
    "pdf_url": "/brevet/brevet_pedagogique/forop.pdf"
  },
  {
    "id": "650a7e6c-20a4-4a5c-a68d-7bb5a3a39bce",
    "name_fr": "Techniques d'Évaluation",
    "name_nl": "Evaluatietechnieken",
    "description_fr": "Certification pour l'évaluation des compétences.",
    "description_nl": "Certificering voor het evalueren van operationele vaardigheden.",
    "category_fr": "Pédagogie",
    "category_nl": "Pedagogie",
    "pdf_url": "/brevet/brevet_pedagogique/eval.pdf"
  },
  {
    "id": "ef5e41aa-a41c-419f-87a3-477835f48633",
    "name_fr": "CFBT Niveau 1",
    "name_nl": "CFBT Niveau 1",
    "description_fr": "Comportement du feu - Niveau 1.",
    "description_nl": "Gedrag van brand - Niveau 1.",
    "category_fr": "Spécialisations",
    "category_nl": "Specialisaties",
    "pdf_url": "/brevet/brevet_specialisation/cfbt/lvl1.pdf"
  },
  {
    "id": "9031d96b-7263-4d8a-97c2-0893d7b1424a",
    "name_fr": "CFBT Niveau 2",
    "name_nl": "CFBT Niveau 2",
    "description_fr": "Techniques avancées feu - Niveau 2.",
    "description_nl": "Geavanceerde brandtechnieken - Niveau 2.",
    "category_fr": "Spécialisations",
    "category_nl": "Specialisaties",
    "pdf_url": "/brevet/brevet_specialisation/cfbt/lvl2.pdf"
  },
  {
    "id": "5e03f985-e1b6-4873-a78f-9fc231ff820f",
    "name_fr": "GRIMP Niveau 1",
    "name_nl": "GRIMP Niveau 1",
    "description_fr": "Intervention en Milieu Périlleux 1.",
    "description_nl": "Interventie op Gevaarlijke Plaatsen 1.",
    "category_fr": "Spécialisations",
    "category_nl": "Specialisaties",
    "pdf_url": "/brevet/brevet_specialisation/grimp/grimp1.pdf"
  },
  {
    "id": "4eb6a0cf-702a-43e8-8794-17b453293fbd",
    "name_fr": "GRIMP Niveau 2",
    "name_nl": "GRIMP Niveau 2",
    "description_fr": "Intervention en Milieu Périlleux 2.",
    "description_nl": "Interventie op Gevaarlijke Plaatsen 2.",
    "category_fr": "Spécialisations",
    "category_nl": "Specialisaties",
    "pdf_url": "/brevet/brevet_specialisation/grimp/grimp2.pdf"
  },
  {
    "id": "4a5edac1-3771-4054-bcea-557223efc29c",
    "name_fr": "ILS (Immediate Life Support)",
    "name_nl": "ILS (Immediate Life Support)",
    "description_fr": "Support vital immédiat.",
    "description_nl": "Onmiddellijke levensreddende ondersteuning.",
    "category_fr": "Spécialisations",
    "category_nl": "Specialisaties",
    "pdf_url": "/brevet/brevet_specialisation/ams/ILS.pdf"
  },
  {
    "id": "311905cc-bb45-437c-b999-542d5c4751db",
    "name_fr": "NAEMT / PHTLS",
    "name_nl": "NAEMT / PHTLS",
    "description_fr": "Soins pré-hospitaliers aux traumatisés.",
    "description_nl": "Prehospitale zorg voor traumapatiënten.",
    "category_fr": "Spécialisations",
    "category_nl": "Specialisaties",
    "pdf_url": "/brevet/brevet_specialisation/ams/NAEMT.pdf"
  },
  {
    "id": "240bd2a8-4902-448d-8090-5aa5825055b3",
    "name_fr": "Secours Routier Niveau 1",
    "name_nl": "Technische Hulpverlening Niveau 1",
    "description_fr": "Techniques de base.",
    "description_nl": "Basistechnieken.",
    "category_fr": "Spécialisations",
    "category_nl": "Specialisaties",
    "pdf_url": "/brevet/brevet_specialisation/sr/st1.pdf"
  },
  {
    "id": "a3cfc8fb-60a1-44c5-9667-95f8bc436fd3",
    "name_fr": "Secours Routier Niveau 2",
    "name_nl": "Technische Hulpverlening Niveau 2",
    "description_fr": "Désincarcération complexe.",
    "description_nl": "Complexe bevrijding.",
    "category_fr": "Spécialisations",
    "category_nl": "Specialisaties",
    "pdf_url": "/brevet/brevet_specialisation/sr/st2.pdf"
  }
];
