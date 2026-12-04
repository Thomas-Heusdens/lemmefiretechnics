// Prerenders every public page to static HTML after `vite build`, so crawlers and link
// previews get the full content, titles and hreflang tags without running JavaScript.
// The browser then hydrates the same markup (src/main.tsx).
//
// Writes into dist/:
//   <route>.html       one per page, French at /, Dutch under /nl (Vercel cleanUrls
//                       serves dist/nl/contact.html at /nl/contact, no trailing slash)
//   spa.html            empty shell for pages that can't be prerendered (see vercel.json)
//   404.html            served by Vercel with a real 404 status
//   sitemap.xml         every prerendered page with its FR/NL alternates
//
// Formation pages come from Supabase at build time: a formation added later only gets
// its prerendered page on the next deploy (until then it still works via spa.html).

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SITE_URL = 'https://www.lemmefiretechnics.be';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const { render, fetchAllFormationIds } = await import(
  pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href
);

// Page paths without language prefix. Keep in sync with PAGES in src/App.tsx.
const formationIds = await fetchAllFormationIds();
const pages = [
  '/',
  '/contact',
  '/formations',
  '/gallery',
  '/formations/firefighter',
  '/formations/civilian',
  ...formationIds.map((id) => `/formation/${id}`),
];
const localize = (p, lang) => (lang === 'fr' ? p : p === '/' ? '/nl' : `/nl${p}`);

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf-8');
if (!template.includes('<div id="root"></div>')) throw new Error('dist/index.html: root element not found');

// Fallback tags that Helmet would replace in the browser: dropped from prerendered pages,
// which get their own per-page tags instead.
const stripFallbackTags = (html) =>
  html.replace(/\s*<title>[^<]*<\/title>/, '').replace(/\s*<meta data-rh="true"[^>]*>/g, '');

// JSON inside <script>: escape "<" so data can never close the tag.
const serialize = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

async function writePage(url, outFile) {
  const { html, head, htmlAttributes, data } = await render(url);
  const page = stripFallbackTags(template)
    .replace(/<html[^>]*>/, `<html ${htmlAttributes}>`)
    .replace('</head>', `${head}\n  </head>`)
    .replace(
      '<div id="root"></div>',
      `<div id="root">${html}</div>\n    <script>window.__PRERENDER_DATA__=${serialize(data)}</script>`
    )
    // React/Helmet write the prop name "hrefLang". HTML is case-insensitive, but some
    // SEO checkers only match the lowercase spelling.
    .replace(/ hrefLang=/g, ' hreflang=');
  await fs.mkdir(path.dirname(outFile), { recursive: true });
  await fs.writeFile(outFile, page);
}

const fileFor = (url) =>
  url === '/' ? path.join(dist, 'index.html') : path.join(dist, ...url.split('/').filter(Boolean)) + '.html';

// The plain template first, before dist/index.html is overwritten by the home page.
await fs.writeFile(path.join(dist, 'spa.html'), template);

const urls = [];
for (const p of pages) {
  for (const lang of ['fr', 'nl']) {
    const url = localize(p, lang);
    await writePage(url, fileFor(url));
    urls.push(url);
  }
}

await writePage('/404', path.join(dist, '404.html'));

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages
  .flatMap((p) =>
    ['fr', 'nl'].map(
      (lang) => `  <url>
    <loc>${SITE_URL}${localize(p, lang)}</loc>
    <xhtml:link rel="alternate" hreflang="fr-BE" href="${SITE_URL}${localize(p, 'fr')}"/>
    <xhtml:link rel="alternate" hreflang="nl-BE" href="${SITE_URL}${localize(p, 'nl')}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${localize(p, 'fr')}"/>
  </url>`
    )
  )
  .join('\n')}
</urlset>
`;
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap);

console.log(`Prerendered ${urls.length} pages (+ 404.html, spa.html, sitemap.xml)`);
