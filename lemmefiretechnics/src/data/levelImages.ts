// Content of the site, moved out of Supabase on 2026-12-04.
// Edit here, commit and push: Vercel rebuilds and prerenders every page.
// Text fields come in threes: *_fr, *_nl and *_en (French is the fallback when one is empty).

/** Extra gallery photos attached to a formation level. */
export interface LevelImage {
  id: string;
  level_id: string;
  image_url: string;
  description_fr: string | null; description_nl: string | null; description_en: string | null;
}

export const levelImages: LevelImage[] = [
  {
    "id": "c7f113c2-e0f2-4b1f-b3d5-d9ff135c2fef",
    "level_id": "1653dc25-b51a-4ef3-ac8a-1e82a70f7483",
    "image_url": "/Forcement_de_porte/forcement.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "3dbdec93-b48d-4abd-9daa-974b53ea50f3",
    "level_id": "1653dc25-b51a-4ef3-ac8a-1e82a70f7483",
    "image_url": "/Forcement_de_porte/forcement2.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "91ca8533-12aa-4cbb-b232-70fd833e0c53",
    "level_id": "1653dc25-b51a-4ef3-ac8a-1e82a70f7483",
    "image_url": "/Forcement_de_porte/materiel_4.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "cf59e5a6-f764-46bf-a6d8-6e0c432074fc",
    "level_id": "1653dc25-b51a-4ef3-ac8a-1e82a70f7483",
    "image_url": "/Forcement_de_porte/porte_1.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "f8f37d9a-7f77-45c8-8bd2-ca726b7c3fdb",
    "level_id": "47511ad2-a19f-455c-ac7e-caaff59d2b46",
    "image_url": "/cours/entreprise.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "5248179c-5a78-4f03-afdb-7056d6e4f7f6",
    "level_id": "47511ad2-a19f-455c-ac7e-caaff59d2b46",
    "image_url": "/epi/cours.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "94cd9bb6-7392-4945-9852-ff6ea4a0e8ae",
    "level_id": "47511ad2-a19f-455c-ac7e-caaff59d2b46",
    "image_url": "/groupe/talk_2.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "02fad0c8-ab4e-4fe3-bf93-905532e01bef",
    "level_id": "54a2d01a-28da-47a6-bf7d-0ffc048dd09c",
    "image_url": "/st_vl/action.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "1eb39e56-a917-47cf-b3c0-3bb088684693",
    "level_id": "54a2d01a-28da-47a6-bf7d-0ffc048dd09c",
    "image_url": "/st_vl/car_in_truck.jpg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "10700c78-8af0-4e3a-8b83-e6a2def916fd",
    "level_id": "54a2d01a-28da-47a6-bf7d-0ffc048dd09c",
    "image_url": "/st_vl/cars_stacked.webp",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "782e9666-d592-43cf-a4d6-a9e4457f9ef2",
    "level_id": "54a2d01a-28da-47a6-bf7d-0ffc048dd09c",
    "image_url": "/st_vl/demontage_2.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "59c848e2-fff1-4e36-a2d7-03648e7c1dd0",
    "level_id": "54a2d01a-28da-47a6-bf7d-0ffc048dd09c",
    "image_url": "/st_vl/demontage_3.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "1dd082d5-d00e-4fcd-8882-797aa55006dc",
    "level_id": "54a2d01a-28da-47a6-bf7d-0ffc048dd09c",
    "image_url": "/st_vl/demontage_4.jpg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "5c92b9b5-bdac-4711-ae0f-eed6d4fefb5c",
    "level_id": "54a2d01a-28da-47a6-bf7d-0ffc048dd09c",
    "image_url": "/st_vl/groupe.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "6451035e-61f1-4979-844d-a1bacd24fb89",
    "level_id": "54a2d01a-28da-47a6-bf7d-0ffc048dd09c",
    "image_url": "/st_vl/guettage.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "4168846c-5227-4e49-b9db-f2d7e7063d44",
    "level_id": "54a2d01a-28da-47a6-bf7d-0ffc048dd09c",
    "image_url": "/st_vl/instructions.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "516bf3a6-bb59-4e4d-a375-b734443529ab",
    "level_id": "54a2d01a-28da-47a6-bf7d-0ffc048dd09c",
    "image_url": "/st_vl/stacked_cars_2.webp",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "6fdfcafe-8884-42b5-a76c-2d0b7aacf701",
    "level_id": "7f612cdf-8a05-4d19-b9ca-fff0bb7c3547",
    "image_url": "/epi/feu.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "f38edefe-ffad-4260-872e-cb8b85641b96",
    "level_id": "aba4279b-e422-4a10-985e-d6aaa0a8ed2e",
    "image_url": "/usar/usar.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "0bb79560-4330-4430-be90-f2ab43d0b35f",
    "level_id": "aba4279b-e422-4a10-985e-d6aaa0a8ed2e",
    "image_url": "/usar/usar2.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "0949ee9a-4add-449b-8ad2-268201d62ead",
    "level_id": "b442005f-e701-4325-aabf-4ba9ac0ac211",
    "image_url": "/CFBT/Cours.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "98eea6d8-de59-4e12-ada5-43f4b61ab4de",
    "level_id": "b442005f-e701-4325-aabf-4ba9ac0ac211",
    "image_url": "/CFBT/action.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "36a2f430-1ff4-4b7d-878f-64208f5d8a53",
    "level_id": "b442005f-e701-4325-aabf-4ba9ac0ac211",
    "image_url": "/CFBT/eau_1.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "e627c27d-5040-4bb0-8906-547c754bc6a0",
    "level_id": "b442005f-e701-4325-aabf-4ba9ac0ac211",
    "image_url": "/CFBT/eau_2.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "fdc87abe-5ee6-4ed6-9653-ad708e35f0a7",
    "level_id": "b442005f-e701-4325-aabf-4ba9ac0ac211",
    "image_url": "/CFBT/eteindre_2.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "ca644634-49d6-468c-8ade-f3120ede6d8c",
    "level_id": "b442005f-e701-4325-aabf-4ba9ac0ac211",
    "image_url": "/CFBT/eteindre_3.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "e7110c89-ea37-4b23-bfcc-0a11cb230856",
    "level_id": "b442005f-e701-4325-aabf-4ba9ac0ac211",
    "image_url": "/CFBT/eteint_3.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "af136e22-c977-4ee9-84c4-b8cd09591a05",
    "level_id": "b442005f-e701-4325-aabf-4ba9ac0ac211",
    "image_url": "/CFBT/preparation_2.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "a30b7eef-92bb-44f0-9c0b-23ce730acf02",
    "level_id": "b442005f-e701-4325-aabf-4ba9ac0ac211",
    "image_url": "/CFBT/preparation_3.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "991699e1-fcd9-4ec5-9339-c651f955e3f0",
    "level_id": "b442005f-e701-4325-aabf-4ba9ac0ac211",
    "image_url": "/CFBT/preparation_7.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "e939b68f-bd05-4cf7-8552-3a8291170d59",
    "level_id": "b442005f-e701-4325-aabf-4ba9ac0ac211",
    "image_url": "/CFBT/preparation_8.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "05f0ee4d-29d2-42af-ba0f-b0a67094a1d0",
    "level_id": "b442005f-e701-4325-aabf-4ba9ac0ac211",
    "image_url": "/CFBT/selfie.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "701ed00c-804c-478f-9c56-c068af3ca406",
    "level_id": "b442005f-e701-4325-aabf-4ba9ac0ac211",
    "image_url": "/CFBT/talk.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "414dcf6a-2475-4677-80fc-17564d48d97e",
    "level_id": "d52c1183-7361-4898-9e22-5ea15470d870",
    "image_url": "/premier_soin/ambu.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "ef75f494-73d7-47ee-b663-0f7d820eb996",
    "level_id": "d52c1183-7361-4898-9e22-5ea15470d870",
    "image_url": "/premier_soin/ambulance_1.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "0b191b27-62bc-4d59-9c54-c60f7a7e71a9",
    "level_id": "d52c1183-7361-4898-9e22-5ea15470d870",
    "image_url": "/premier_soin/echelle.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "e08ea28d-f490-4c58-b7e0-d35526170f18",
    "level_id": "d52c1183-7361-4898-9e22-5ea15470d870",
    "image_url": "/premier_soin/fake_body.jpg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "595b1fa9-60e8-4f29-a9db-2b925b446c90",
    "level_id": "d52c1183-7361-4898-9e22-5ea15470d870",
    "image_url": "/premier_soin/hero.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "0a68b6f0-d163-483a-b960-6ea573749b68",
    "level_id": "d52c1183-7361-4898-9e22-5ea15470d870",
    "image_url": "/premier_soin/instructeur.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  },
  {
    "id": "38eadbad-bbc7-4744-be55-f469831e0358",
    "level_id": "d52c1183-7361-4898-9e22-5ea15470d870",
    "image_url": "/premier_soin/instructeur5.jpeg",
    "description_fr": null,
    "description_nl": null,
    "description_en": null
  }
];
