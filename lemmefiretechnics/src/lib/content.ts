import { formations, formationLevels, type Formation, type FormationLevel } from '../data/formations';
import { brevets, type Brevet } from '../data/brevets';
import { levelImages } from '../data/levelImages';

// Read helpers over the static content in src/data (formerly Supabase queries).
// Everything is synchronous, so pages render complete on the server and in the browser.

const brevetById = new Map(brevets.map((b) => [b.id, b]));

const levelsOf = (formationId: string): FormationLevel[] =>
  formationLevels
    .filter((l) => l.formation_id === formationId)
    .sort((a, b) => a.display_order - b.display_order);

export function getFormationsList(category: string) {
  const list = formations.filter((f) => f.category === category);
  const usedBrevets: Record<string, Brevet> = {};
  for (const f of list) {
    const b = f.brevet_id ? brevetById.get(f.brevet_id) : undefined;
    if (b) usedBrevets[b.id] = b;
  }
  return { formations: list, brevets: usedBrevets };
}

export function getFormationDetail(slug: string) {
  const formation = formations.find((f) => f.slug === slug) ?? null;
  if (!formation) return { formation: null, levels: [] as FormationLevel[], brevet: null };
  return {
    formation,
    levels: levelsOf(formation.id),
    brevet: (formation.brevet_id && brevetById.get(formation.brevet_id)) || null,
  };
}

// Firefighter formations are organised by the fire school: their detail page shows the
// modules but links to no level page (nothing to enrol in), so those URLs don't exist.
const hasLevelPages = (f: Formation) => f.category !== 'firefighter';

export function getLevel(slug: string, levelOrder: number) {
  const formation = formations.find((f) => f.slug === slug);
  const level =
    formation && hasLevelPages(formation)
      ? levelsOf(formation.id).find((l) => l.display_order === levelOrder)
      : undefined;
  return formation && level ? { formation, level } : null;
}

export function getGalleryRows() {
  return { formations, levels: formationLevels, extras: levelImages };
}

export function getAllBrevets(): Brevet[] {
  return brevets;
}

export function getAllFormations(): Formation[] {
  return formations;
}

/** Every formation and level page, without language prefix (used by the prerender). */
export function getContentPaths(): string[] {
  return formations.flatMap((f) => [
    `/formation/${f.slug}`,
    ...(hasLevelPages(f) ? levelsOf(f.id) : []).map((l) => `/formation/${f.slug}/level/${l.display_order}`),
  ]);
}
