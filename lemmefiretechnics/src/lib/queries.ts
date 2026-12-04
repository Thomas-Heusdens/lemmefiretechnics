import { supabase } from './supabase';

// Supabase reads shared by the components (via usePrerenderedData) and the build-time
// prerender. Every function throws on error so a failing build never ships empty pages.
// Rows keep both languages (name_fr / name_nl …), so one fetch serves FR and NL pages.

type Row = Record<string, any>;

function unwrap<T>({ data, error }: { data: T | null; error: unknown }): T | null {
  if (error) throw error;
  return data;
}

export async function fetchFormationsList(category: string) {
  const formations =
    unwrap(await supabase.from('formations').select('*').eq('category', category).order('name_fr')) ?? [];

  const brevetIds = [...new Set(formations.filter((f: Row) => f.brevet_id).map((f: Row) => f.brevet_id))];
  let brevets: Record<string, Row> = {};
  if (brevetIds.length > 0) {
    const rows = unwrap(await supabase.from('brevets').select('*').in('id', brevetIds)) ?? [];
    brevets = Object.fromEntries(rows.map((b: Row) => [b.id, b]));
  }
  return { formations, brevets };
}

export async function fetchFormationDetail(formationId: string) {
  const formation = unwrap<Row>(
    await supabase.from('formations').select('*').eq('id', formationId).maybeSingle()
  );
  if (!formation) return { formation: null, levels: [], brevet: null };

  const levels =
    unwrap(
      await supabase
        .from('formation_levels')
        .select('*')
        .eq('formation_id', formationId)
        .order('display_order', { ascending: true })
    ) ?? [];

  const brevet = formation.brevet_id
    ? unwrap(await supabase.from('brevets').select('*').eq('id', formation.brevet_id).maybeSingle())
    : null;

  return { formation, levels, brevet };
}

export async function fetchGalleryRows() {
  const [formations, levels, extras] = await Promise.all([
    supabase.from('formations').select('id, image_url, name_fr, name_nl, image_desc_fr, image_desc_nl'),
    supabase
      .from('formation_levels')
      .select('id, image_url, name_fr, name_nl, image_desc_fr, image_desc_nl, formation_id'),
    supabase.from('level_images').select('id, image_url, description_fr, description_nl, level_id'),
  ]);
  return {
    formations: unwrap(formations) ?? [],
    levels: unwrap(levels) ?? [],
    extras: unwrap(extras) ?? [],
    // Shuffle seed travels with the data so the prerendered order and the hydrated
    // order match; client-side visits still get a fresh random order.
    seed: Math.floor(Math.random() * 2 ** 31),
  };
}

/** Every formation id, used to list the pages to prerender. */
export async function fetchAllFormationIds(): Promise<string[]> {
  const rows = unwrap(await supabase.from('formations').select('id').order('name_fr')) ?? [];
  return rows.map((r: Row) => r.id);
}
