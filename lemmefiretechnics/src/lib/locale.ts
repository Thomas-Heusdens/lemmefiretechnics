import { useCallback } from 'react';
import { useLocation } from 'react-router-dom';

// French lives at the root (existing URLs keep their rankings and ad links),
// Dutch lives under /nl. The URL is the only source of truth for the language,
// so crawlers can index both versions.
export type Lang = 'fr' | 'nl';
export const LANGS: Lang[] = ['fr', 'nl'];

// localStorage key holding the language the visitor explicitly picked in the switcher.
// Read by the inline redirect script in index.html, keep both in sync.
export const LANG_PREF_KEY = 'lft_lang';

export const langFromPath = (pathname: string): Lang =>
  pathname === '/nl' || pathname.startsWith('/nl/') ? 'nl' : 'fr';

/** Path without its language prefix: "/nl/contact" -> "/contact", "/nl" -> "/". */
export const stripLang = (pathname: string): string =>
  langFromPath(pathname) === 'nl' ? pathname.slice(3) || '/' : pathname;

/** "/contact" -> "/nl/contact" for Dutch, unchanged for French. */
export const localizePath = (path: string, lang: Lang): string => {
  if (lang === 'fr') return path;
  return path === '/' ? '/nl' : `/nl${path}`;
};

/** Current language and path (without prefix) taken from the URL. */
export function useLocale() {
  const { pathname } = useLocation();
  const lang = langFromPath(pathname);
  const path = stripLang(pathname);
  const to = useCallback((p: string) => localizePath(p, lang), [lang]);
  return { lang, path, to };
}
