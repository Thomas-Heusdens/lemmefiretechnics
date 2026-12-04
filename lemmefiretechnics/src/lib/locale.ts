import { useCallback } from 'react';
import { useLocation } from 'react-router-dom';

// French lives at the root (existing URLs keep their rankings and ad links),
// Dutch under /nl and English under /en. The URL is the only source of truth for
// the language, so crawlers can index every version.
export type Lang = 'fr' | 'nl' | 'en';
export const LANGS: Lang[] = ['fr', 'nl', 'en'];
/** Languages with a URL prefix (French has none). */
const PREFIXED: Lang[] = ['nl', 'en'];

/** hreflang value per language. French and Dutch target Belgium; English is for everyone else. */
export const HREFLANG: Record<Lang, string> = { fr: 'fr-BE', nl: 'nl-BE', en: 'en' };
export const OG_LOCALE: Record<Lang, string> = { fr: 'fr_BE', nl: 'nl_BE', en: 'en_GB' };

// localStorage key holding the language the visitor explicitly picked in the switcher.
// Read by the inline redirect script in index.html, keep both in sync.
export const LANG_PREF_KEY = 'lft_lang';

export const langFromPath = (pathname: string): Lang =>
  PREFIXED.find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)) ?? 'fr';

/** Path without its language prefix: "/nl/contact" -> "/contact", "/en" -> "/". */
export const stripLang = (pathname: string): string =>
  langFromPath(pathname) === 'fr' ? pathname : pathname.slice(3) || '/';

/** "/contact" -> "/nl/contact" for Dutch, "/en/contact" for English, unchanged for French. */
export const localizePath = (path: string, lang: Lang): string => {
  if (lang === 'fr') return path;
  return path === '/' ? `/${lang}` : `/${lang}${path}`;
};

/** Pick the field for the current language from content rows (name_fr / name_nl / name_en), French as fallback. */
export function localized<T extends object>(row: T, field: string, lang: Lang) {
  const r = row as Record<string, unknown>;
  return (r[`${field}_${lang}`] || r[`${field}_fr`]) as never;
}

/** Current language and path (without prefix) taken from the URL. */
export function useLocale() {
  const { pathname } = useLocation();
  const lang = langFromPath(pathname);
  const path = stripLang(pathname);
  const to = useCallback((p: string) => localizePath(p, lang), [lang]);
  return { lang, path, to };
}
