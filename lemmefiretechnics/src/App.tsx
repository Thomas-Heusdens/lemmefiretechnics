import { useRef, useEffect, type RefObject } from 'react';
import { Routes, Route, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from './components/SEO';
import NotFound from './components/NotFound';
import { LANGS, internalSegment, internalSlug, langFromPath, localizePath, localized, stripLang, useLocale } from './lib/locale';
import { getFormationDetail, getLevel } from './lib/content';

import Navigation from './components/Navigation';
import Hero from './components/Hero';
import WhatWeDo from './components/WhatWeDo';
import Contact from './components/Contact';
import Faq from './components/Faq';
import { listenForClicks, trackPageType } from './lib/analytics';
import FireGuide from './components/FireGuide';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import Gallery from './components/Gallery';
import Privacy from './components/Privacy';
import FormationsList from './components/FormationsList';
import FormationDetail from './components/FormationDetail';
import LevelDetail from './components/LevelDetail';
import Formations from './components/Formations';
import { formationTone } from './components/board/board';
import { useReveal } from './lib/reveal';

// --- HOME COMPONENT ---
function Home() {
  const { t } = useTranslation();
  const location = useLocation();
  const { path } = useLocale();
  const formationsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const NAV_OFFSET = 80;

  const scrollToRef = (
    ref: RefObject<HTMLDivElement>,
    behavior: ScrollBehavior = 'smooth'
  ) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top: Math.max(0, top), behavior });
  };

  useEffect(() => {
    let target: RefObject<HTMLDivElement> | null = null;
    if (path === '/contact' || location.hash === '#contact') {
      target = contactRef;
    } else if (path === '/formations' || location.hash === '#formations') {
      target = formationsRef;
    }
    if (!target) return;
    const ref = target;

    // Already-loaded page (e.g. clicking the nav while browsing)
    if (document.readyState === 'complete') {
      const timer = setTimeout(() => scrollToRef(ref, 'smooth'), 100);
      return () => clearTimeout(timer);
    }

    // Fresh load (e.g. a visitor landing here from an ad)
    let lastTop = NaN;
    let ticks = 0;
    const id = setInterval(() => {
      ticks += 1;
      const el = ref.current;
      if (el) {
        const top = Math.max(
          0,
          Math.round(el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET)
        );
        window.scrollTo({ top, behavior: 'auto' });
        if (top === lastTop) clearInterval(id);
        lastTop = top;
      }
      if (ticks >= 10) clearInterval(id);
    }, 150);
    return () => clearInterval(id);
  }, [location]);

  const pageSeo =
    path === '/contact'
      ? { title: t('seo.contact.title'), description: t('seo.contact.description') }
      : path === '/formations'
      ? { title: t('seo.formations.title'), description: t('seo.formations.description') }
      : { title: t('seo.home.title'), description: t('seo.home.description') };

  return (
    <>
      <SEO
        title={pageSeo.title}
        description={pageSeo.description}
      />
      {/* Hero CTAs link to /formations and /contact; the effect above scrolls to the section. */}
      <Hero />
      <WhatWeDo />
      <Formations ref={formationsRef} />
      <div ref={contactRef}>
        <Contact />
      </div>
      <Faq />
    </>
  );
}

// --- MAIN APP COMPONENT ---
// Pages as internal paths (see src/lib/locale.ts). Each one is registered once per language,
// with its translated URL: /galerie, /nl/galerij, /en/gallery… (see Routes below).
// Keep in sync with the route list in scripts/prerender.mjs.
const PAGES: { path: string; element: JSX.Element }[] = [
  { path: '/', element: <Home /> },
  { path: '/contact', element: <Home /> },
  { path: '/formations', element: <Home /> },
  { path: '/gallery', element: <Gallery /> },
  { path: '/privacy', element: <Privacy /> },
  { path: '/fire-safety-guide', element: <FireGuide /> },
  { path: '/formations/:category', element: <FormationsListWrapper /> },
  { path: '/formation/:formationId', element: <FormationDetailWrapper /> },
  { path: '/formation/:formationId/level/:levelId', element: <LevelDetailWrapper /> },
];

function App() {
  const location = useLocation();
  const { i18n } = useTranslation();
  const lang = langFromPath(location.pathname);

  // The URL decides the language (back/forward between languages included).
  useEffect(() => {
    if (i18n.language !== lang) i18n.changeLanguage(lang);
  }, [lang, i18n]);

  // Analytics events (src/lib/analytics.ts): email and contact clicks, course and level views.
  useEffect(() => listenForClicks(), []);
  useEffect(() => trackPageType(location.pathname), [location.pathname]);

  useEffect(() => {
    const page = stripLang(location.pathname);
    const isSectionRoute = page === '/contact' || page === '/formations';
    if (!location.hash && !isSectionRoute) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  // Scroll reveal for the page's blocks (runs after the scroll above).
  useReveal(location.pathname);

  return (
    <div className="min-h-screen bg-board text-ink flex flex-col">
      {/* Global fallback: page-level <SEO> components further down override these tags. */}
      <SEO
        title="Lemme Fire Technics"
        description="Formation et éducation professionnelles à la sécurité incendie pour les pompiers et les civils."
        fallback
      />

      <Navigation />

      <div className="flex-1">
        <Routes>
          {LANGS.flatMap((l) =>
            PAGES.map(({ path, element }) => (
              <Route key={`${l}${path}`} path={localizePath(path, l)} element={element} />
            ))
          )}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <Footer />
      <CookieConsent />
    </div>
  );
}

// --- WRAPPERS ---
function FormationsListWrapper() {
  const params = useParams<{ category: string }>();
  const navigate = useNavigate();
  const { lang, to } = useLocale();
  // The URL holds the translated category (pompiers, brandweer, firefighters…).
  const category = params.category && internalSegment(params.category, lang);

  // Unknown category: real 404 instead of a silent redirect home
  if (category !== 'civilian' && category !== 'firefighter') {
     return <NotFound />;
  }

  return (
    <FormationsList
      category={category}
      onBack={() => navigate(to('/'))}
    />
  );
}

function FormationDetailWrapper() {
  const params = useParams<{ formationId: string }>();
  const navigate = useNavigate();
  const { lang, to } = useLocale();

  // The URL holds the slug of its own language; components work with the French (internal) one.
  const formationId = params.formationId && internalSlug(params.formationId, lang);
  if (!formationId) return <NotFound />;
  const { formation } = getFormationDetail(formationId);

  return (
    <FormationDetail
      formationId={formationId}
      // Explicit parent page, not history.back(): visitors often land here straight from Google.
      onBack={() => navigate(to(formation ? `/formations/${formation.category}` : '/formations'))}
    />
  );
}

function LevelDetailWrapper() {
  const params = useParams<{ formationId: string; levelId: string }>();
  const navigate = useNavigate();
  const { lang, to } = useLocale();
  const formationId = params.formationId && internalSlug(params.formationId, lang);
  const levelId = params.levelId;

  const found = formationId && levelId ? getLevel(formationId, Number(levelId)) : null;
  if (!found) return <NotFound />;
  const { formation, level } = found;

  return (
    <LevelDetail
        {...level}
        formationName={localized(formation, 'name', lang)}
        level={level.display_order}
        imageUrl={level.image_url}
        videoUrl={level.video_url ?? undefined}
        firefighter={formation.category === 'firefighter'}
        tone={formationTone(formation)}
        backTo={to(`/formation/${formation.slug}`)}
        galleryUrls={level.gallery_urls ?? undefined}
        sessionsPerWeek={level.sessions_per_week ?? 0}
        onClose={() => navigate(to(`/formation/${formation.slug}`))}
        onEnroll={() => navigate(to('/contact'))}
      />
  );
}

export default App;