import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  type?: 'website' | 'article';
}

export const SITE_URL = 'https://www.lemmefiretechnics.be';
const SITE_NAME = 'Lemme Fire Technics';
const DEFAULT_IMAGE = '/og-default.jpg';

// The organisation JSON-LD lives once, statically, in index.html.
// Helmet replaces the static tags in index.html that carry data-rh="true",
// so each page ends up with exactly one title/description/canonical/og set.
export default function SEO({ title, description, image, type = 'website' }: SEOProps) {
  const { i18n } = useTranslation();
  const { pathname } = useLocation();
  const currentLang = i18n.language.split('-')[0]; // 'fr' or 'nl'

  const fullTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`;

  // Path only: query strings (gclid, utm_*, fbclid…) and hashes must never end up in the canonical.
  const pageUrl = `${SITE_URL}${pathname}`;

  const imagePath = image ?? DEFAULT_IMAGE;
  const metaImage = imagePath.startsWith('http') ? imagePath : `${SITE_URL}${imagePath}`;

  return (
    <Helmet>
      <html lang={currentLang} />

      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={pageUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:locale" content={currentLang === 'nl' ? 'nl_BE' : 'fr_BE'} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={metaImage} />
    </Helmet>
  );
}
