import { useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { formations } from '../data/formations';

// French lives at the root (existing URLs keep their rankings and ad links),
// Dutch under /nl and English under /en. The URL is the only source of truth for
// the language, so crawlers can index every version.
//
// URLs are translated too. The code always works with one *internal* path, written
// with the keys below and the French formation slug, e.g. "/formation/secours-technique/level/2".
// localizePath() turns it into the public URL of a language:
//   fr  /formation/secours-technique/niveau/2
//   nl  /nl/opleiding/technische-hulpverlening/niveau/2
//   en  /en/course/technical-rescue/level/2
export type Lang = 'fr' | 'nl' | 'en';
export const LANGS: Lang[] = ['fr', 'nl', 'en'];

/** hreflang value per language. French and Dutch target Belgium; English is for everyone else. */
export const HREFLANG: Record<Lang, string> = { fr: 'fr-BE', nl: 'nl-BE', en: 'en' };
export const OG_LOCALE: Record<Lang, string> = { fr: 'fr_BE', nl: 'nl_BE', en: 'en_GB' };

// localStorage key holding the language the visitor explicitly picked in the switcher.
// Read by the inline redirect script in index.html, keep both in sync.
export const LANG_PREF_KEY = 'lft_lang';

// Internal path segment -> public segment per language. Segments not listed are the same
// everywhere. "/formations" and "/contact" stay as they are in French: Google Ads
// campaigns land on them.
const SEGMENTS: Record<Lang, Record<string, string>> = {
  fr: {
    gallery: 'galerie', level: 'niveau', firefighter: 'pompiers', civilian: 'civils', privacy: 'confidentialite',
    'fire-safety-guide': 'obligations-incendie-employeur',
  },
  nl: {
    gallery: 'galerij', formations: 'opleidingen', formation: 'opleiding', level: 'niveau',
    firefighter: 'brandweer', civilian: 'burgers', 'fire-safety-guide': 'brandpreventie-verplichtingen-werkgever',
  },
  en: {
    formations: 'courses', formation: 'course', firefighter: 'firefighters', civilian: 'civilians',
    'fire-safety-guide': 'fire-safety-obligations-employers',
  },
};

const SLUG_FIELD = { fr: 'slug', nl: 'slug_nl', en: 'slug_en' } as const;

/** French (internal) formation slug -> slug in the given language. Unknown slugs and route params pass through. */
const localizeSlug = (slug: string, lang: Lang) =>
  formations.find((f) => f.slug === slug)?.[SLUG_FIELD[lang]] ?? slug;

/** Slug as it appears in a URL of the given language -> internal (French) slug, or undefined. */
export const internalSlug = (slug: string, lang: Lang) =>
  formations.find((f) => f[SLUG_FIELD[lang]] === slug)?.slug;

/** Public segment of the given language -> internal segment, or undefined if the URL doesn't use it. */
export function internalSegment(segment: string, lang: Lang) {
  const table = SEGMENTS[lang];
  const key = Object.keys(table).find((k) => table[k] === segment);
  if (key) return key;
  // An untranslated internal key is only valid if this language doesn't translate it.
  return table[segment] ? undefined : segment;
}

const PREFIXED: Lang[] = ['nl', 'en'];

export const langFromPath = (pathname: string): Lang =>
  PREFIXED.find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)) ?? 'fr';

/** Internal path -> public URL path in the given language. Also works on route patterns (":param" kept). */
export function localizePath(path: string, lang: Lang): string {
  const segments = path.split('/').filter(Boolean);
  const out = segments.map((seg, i) =>
    segments[i - 1] === 'formation' ? localizeSlug(seg, lang) : SEGMENTS[lang][seg] ?? seg
  );
  const localized = '/' + out.join('/');
  if (lang === 'fr') return localized;
  return localized === '/' ? `/${lang}` : `/${lang}${localized}`;
}

/** Public URL path -> internal path: "/nl/opleiding/brandbestrijding" -> "/formation/lutte-contre-incendie". */
export function stripLang(pathname: string): string {
  const lang = langFromPath(pathname);
  const rest = lang === 'fr' ? pathname : pathname.slice(3);
  const segments = rest.split('/').filter(Boolean);
  const internal: string[] = [];
  segments.forEach((seg, i) => {
    internal.push(
      internal[i - 1] === 'formation' ? internalSlug(seg, lang) ?? seg : internalSegment(seg, lang) ?? seg
    );
  });
  return '/' + internal.join('/');
}

/** Pick the field for the current language from content rows (name_fr / name_nl / name_en), French as fallback. */
export function localized<T extends object>(row: T, field: string, lang: Lang) {
  const r = row as Record<string, unknown>;
  return (r[`${field}_${lang}`] || r[`${field}_fr`]) as never;
}

/** Current language and internal path taken from the URL; `to` builds links in the current language. */
export function useLocale() {
  const { pathname } = useLocation();
  const lang = langFromPath(pathname);
  const path = stripLang(pathname);
  const to = useCallback((p: string) => localizePath(p, lang), [lang]);
  return { lang, path, to };
}
