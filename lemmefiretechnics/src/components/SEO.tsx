import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { HREFLANG, LANGS, OG_LOCALE, langFromPath, localizePath, stripLang } from '../lib/locale';

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
  /** Error pages: noindex, and no canonical/hreflang pointing at a URL that doesn't exist. */
  noindex?: boolean;
  /** Site-wide fallback in App.tsx: only title/description/og, no canonical or hreflang. */
  fallback?: boolean;
}

export const SITE_URL = 'https://www.lemmefiretechnics.be';
const SITE_NAME = 'Lemme Fire Technics';
const DEFAULT_IMAGE = '/og-default.jpg';
const MAX_TITLE = 66;

// The organisation JSON-LD lives once, statically, in index.html.
// Helmet replaces the static tags in index.html that carry data-rh="true",
// so each page ends up with exactly one title/description/canonical/og set.
export default function SEO({ title, description, image, type = 'website', noindex = false, fallback = false }: SEOProps) {
  const { pathname } = useLocation();
  const currentLang = langFromPath(pathname);

  // Google shows about 60-65 characters of a title: the site name is added only when it
  // fits, so the keywords at the start are never cut off.
  const fullTitle =
    title.includes(SITE_NAME) || title.length + SITE_NAME.length + 3 > MAX_TITLE ? title : `${title} | ${SITE_NAME}`;

  // Path only: query strings (gclid, utm_*, fbclid…) and hashes must never end up in the canonical.
  const pageUrl = `${SITE_URL}${pathname}`;

  // hreflang: every page exists in French (root), Dutch (/nl) and English (/en); French is the default.
  const basePath = stripLang(pathname);
  const urlFor = (l: (typeof LANGS)[number]) => `${SITE_URL}${localizePath(basePath, l)}`;
  const urlTags = !noindex && !fallback;

  const imagePath = image ?? DEFAULT_IMAGE;
  const metaImage = imagePath.startsWith('http') ? imagePath : `${SITE_URL}${imagePath}`;

  return (
    <Helmet>
      <html lang={currentLang} />

      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}
      {urlTags && <link rel="canonical" href={pageUrl} />}
      {urlTags && LANGS.map((l) => <link key={l} rel="alternate" hrefLang={HREFLANG[l]} href={urlFor(l)} />)}
      {urlTags && <link rel="alternate" hrefLang="x-default" href={urlFor('fr')} />}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:locale" content={OG_LOCALE[currentLang]} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={metaImage} />
    </Helmet>
  );
}
