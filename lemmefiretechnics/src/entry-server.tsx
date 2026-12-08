import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import i18n from './i18n/config';
import App from './App';
import { langFromPath } from './lib/locale';

export { getContentPaths } from './lib/content';
export { buildLlmsTxt } from './lib/llms';
export { localizePath, LANGS, HREFLANG } from './lib/locale';

// Build-time only (scripts/prerender.mjs): renders one URL to HTML.
// All content is static (src/data), so a single synchronous render is complete.
export async function render(url: string) {
  await i18n.changeLanguage(langFromPath(url));

  const helmetContext: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>
  );

  const helmet = helmetContext.helmet!;
  return {
    html,
    head: [helmet.title, helmet.meta, helmet.link, helmet.script].map((t) => t.toString()).join('\n'),
    htmlAttributes: helmet.htmlAttributes.toString(),
  };
}
