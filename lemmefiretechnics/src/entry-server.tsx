import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import i18n from './i18n/config';
import App from './App';
import { PrerenderDataProvider, type PrerenderStore } from './lib/prerenderData';
import { langFromPath } from './lib/locale';

export { fetchAllFormationIds } from './lib/queries';

// Build-time only (scripts/prerender.mjs): renders one URL to HTML.
// Renders in passes: each pass registers the Supabase fetches it meets, we await them,
// and render again until nothing new is requested.
export async function render(url: string) {
  await i18n.changeLanguage(langFromPath(url));

  const store: PrerenderStore = { data: {} };
  const MAX_PASSES = 5;

  for (let pass = 1; ; pass++) {
    store.pending = new Map();
    const helmetContext: { helmet?: HelmetServerState } = {};

    const html = renderToString(
      <StrictMode>
        <PrerenderDataProvider store={store}>
          <HelmetProvider context={helmetContext}>
            <StaticRouter location={url}>
              <App />
            </StaticRouter>
          </HelmetProvider>
        </PrerenderDataProvider>
      </StrictMode>
    );

    if (store.pending.size === 0) {
      const helmet = helmetContext.helmet!;
      return {
        html,
        data: store.data,
        head: [helmet.title, helmet.meta, helmet.link, helmet.script].map((t) => t.toString()).join('\n'),
        htmlAttributes: helmet.htmlAttributes.toString(),
      };
    }
    if (pass >= MAX_PASSES) throw new Error(`${url}: data still loading after ${MAX_PASSES} render passes`);

    const keys = [...store.pending.keys()];
    const values = await Promise.all(store.pending.values());
    keys.forEach((key, i) => {
      store.data[key] = values[i];
    });
  }
}
