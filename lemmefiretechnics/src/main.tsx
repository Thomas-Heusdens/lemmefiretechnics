import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import './i18n/config';
import './index.css';
import App from './App.tsx';

const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

const root = document.getElementById('root')!;

// Prerendered pages (scripts/prerender.mjs) already contain the HTML: hydrate it.
// `npm run dev` starts from the empty index.html, and 404.html is shared by every
// unknown URL (data-render-fresh): render.
if (root.hasChildNodes() && !root.hasAttribute('data-render-fresh')) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
