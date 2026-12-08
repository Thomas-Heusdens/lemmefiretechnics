// Prerenders every public page to static HTML after `vite build`, so crawlers and link
// previews get the full content, titles and hreflang tags without running JavaScript.
// The browser then hydrates the same markup (src/main.tsx).
//
// Writes into dist/:
//   <route>.html       one per page, French at /, Dutch under /nl, English under /en (Vercel cleanUrls
//                       serves dist/nl/contact.html at /nl/contact, no trailing slash)
//   404.html            served by Vercel with a real 404 status for any unknown URL
//   sitemap.xml         every prerendered page with its FR/NL/EN alternates
//
// Formation and level pages come from the content files in src/data.

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SITE_URL = 'https://www.lemmefiretechnics.be';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const { render, getContentPaths, buildLlmsTxt, localizePath: localize, LANGS, HREFLANG } = await import(
  pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href
);

// Internal page paths (src/lib/locale.ts): localize() turns each into its translated URL
// per language. Keep in sync with PAGES in src/App.tsx.
const pages = [
  '/',
  '/contact',
  '/formations',
  '/gallery',
  '/privacy',
  '/fire-safety-guide',
  '/formations/firefighter',
  '/formations/civilian',
  ...getContentPaths(), // every /formation/<slug> and /formation/<slug>/level/<n>
];
const template = await fs.readFile(path.join(dist, 'index.html'), 'utf-8');
for (const marker of ['<div id="root"></div>', '<!--app-head-->']) {
  if (!template.includes(marker)) throw new Error(`dist/index.html: ${marker} not found`);
}

// Fallback tags that Helmet would replace in the browser: dropped from prerendered pages,
// which get their own per-page tags instead.
const stripFallbackTags = (html) =>
  html.replace(/\s*<title>[^<]*<\/title>/, '').replace(/\s*<meta data-rh="true"[^>]*>/g, '');

async function writePage(url, outFile, rootAttrs = '') {
  const { html, head, htmlAttributes } = await render(url);
  const page = stripFallbackTags(template)
    .replace(/<html[^>]*>/, `<html ${htmlAttributes}>`)
    // Before the language-redirect script in index.html, which reads the hreflang links.
    .replace('<!--app-head-->', head)
    .replace('<div id="root"></div>', `<div id="root"${rootAttrs}>${html}</div>`)
    // React/Helmet write the prop name "hrefLang". HTML is case-insensitive, but some
    // SEO checkers only match the lowercase spelling.
    .replace(/ hrefLang=/g, ' hreflang=');
  await fs.mkdir(path.dirname(outFile), { recursive: true });
  await fs.writeFile(outFile, page);
}

const fileFor = (url) =>
  url === '/' ? path.join(dist, 'index.html') : path.join(dist, ...url.split('/').filter(Boolean)) + '.html';

const urls = [];
for (const p of pages) {
  for (const lang of LANGS) {
    const url = localize(p, lang);
    await writePage(url, fileFor(url));
    urls.push(url);
  }
}

// Vercel serves this one file for every unknown URL, French or Dutch, so the browser
// renders it afresh (src/main.tsx) instead of hydrating markup that may not match.
await writePage('/404', path.join(dist, '404.html'), ' data-render-fresh');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages
  .flatMap((p) =>
    LANGS.map(
      (lang) => `  <url>
    <loc>${SITE_URL}${localize(p, lang)}</loc>
${LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${HREFLANG[l]}" href="${SITE_URL}${localize(p, l)}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${localize(p, 'fr')}"/>
  </url>`
    )
  )
  .join('\n')}
</urlset>
`;
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap);

// Summary for AI tools (llmstxt.org), from the same data as the pages.
await fs.writeFile(path.join(dist, 'llms.txt'), buildLlmsTxt());

console.log(`Prerendered ${urls.length} pages (+ 404.html, sitemap.xml)`);
