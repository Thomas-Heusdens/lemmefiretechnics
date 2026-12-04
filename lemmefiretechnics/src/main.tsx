import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import './i18n/config';
import './index.css';
import App from './App.tsx';
import { PrerenderDataProvider, type PrerenderStore } from './lib/prerenderData';

const store: PrerenderStore = { data: window.__PRERENDER_DATA__ ?? {} };

const app = (
  <StrictMode>
    <PrerenderDataProvider store={store}>
      <HelmetProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </HelmetProvider>
    </PrerenderDataProvider>
  </StrictMode>
);

const root = document.getElementById('root')!;

// Prerendered pages (scripts/prerender.mjs) already contain the HTML: hydrate it.
// spa.html (pages that aren't prerendered) and `npm run dev` start empty: render.
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
