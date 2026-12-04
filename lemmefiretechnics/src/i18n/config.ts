import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { langFromPath } from '../lib/locale';

import fr from './locales/fr.json';
import nl from './locales/nl.json';
import en from './locales/en.json';

// The language comes from the URL (/nl/... = Dutch, /en/... = English, else French), never
// from the browser, so every URL always serves the same language to Google.
// Visitors with a Dutch browser are sent to /nl by the inline script in index.html.
// On the server (prerender) the language is set per page in entry-server.tsx.
i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: fr },
    nl: { translation: nl },
    en: { translation: en },
  },
  lng: typeof window !== 'undefined' ? langFromPath(window.location.pathname) : 'fr',
  supportedLngs: ['fr', 'nl', 'en'],
  load: 'languageOnly',
  fallbackLng: 'fr',
  // Resources are bundled: initialise synchronously so the very first render (hydration
  // of the prerendered HTML) already has translations and never suspends.
  initAsync: false,
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
