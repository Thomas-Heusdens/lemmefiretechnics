import { useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LANGS, LANG_PREF_KEY, localizePath, useLocale, type Lang } from '../lib/locale';
import { responsiveImage } from '../lib/images';
import Marker from './board/Marker';
import { WRAP } from './board/board';

const LANG_NAMES: Record<Lang, string> = { fr: 'Français', nl: 'Nederlands', en: 'English' };

// The aluminium strip on top of the board: logo, the sections, FR/NL/EN, contact.
export default function Navigation() {
  const [isFormationOpen, setIsFormationOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const location = useLocation();
  const { t, i18n } = useTranslation();
  const { lang, path, to } = useLocale();

  const isFormationsActive = path.startsWith('/formations') || path.startsWith('/formation/');

  // Close the menus on resize, scroll (dropdown only) and Escape.
  useEffect(() => {
    const onResize = () => setIsMobileMenuOpen(false);
    const onScroll = () => setIsFormationOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFormationOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  // Menu items are real <Link>s (crawlable hrefs); clicking one only needs to close the menus.
  const closeMenus = () => {
    setIsMobileMenuOpen(false);
    setIsFormationOpen(false);
  };

  // Switching language = a real link to the same page under the other language's URL
  // (crawlable, and it keeps ad parameters and level-page state). The choice is
  // remembered so the redirect script in index.html respects it on the next visit.
  const langHref = (newLang: Lang) => localizePath(path, newLang) + location.search + location.hash;
  const changeLanguage = (newLang: Lang) => {
    try {
      localStorage.setItem(LANG_PREF_KEY, newLang);
    } catch {
      // Private mode / storage disabled: switching still works, it just isn't remembered.
    }
    i18n.changeLanguage(newLang);
    setIsMobileMenuOpen(false);
  };

  const navLink = (active: boolean) =>
    `relative font-display text-[1.0625rem] tracking-[0.02em] py-2 transition-colors ${
      active ? 'text-ink' : 'text-ink-2 hover:text-ink'
    }`;
  const activeStroke = <Marker shape="underline" className="absolute -bottom-0.5 left-0 h-2 w-full" />;

  const langSwitch = (size: 'sm' | 'md') => (
    <div
      className={`flex items-stretch gap-0.5 rounded-full bg-white/70 p-1 shadow-[inset_0_0_0_1px_rgba(17,17,17,0.12)] ${
        size === 'sm' ? 'text-[0.8125rem]' : 'text-sm'
      }`}
    >
      {LANGS.map((l) => (
        <Link
          key={l}
          to={langHref(l)}
          state={location.state}
          hrefLang={l}
          aria-label={LANG_NAMES[l]}
          aria-current={lang === l ? 'true' : undefined}
          onClick={() => changeLanguage(l)}
          className={`font-display tracking-[0.04em] flex items-center rounded-full transition-colors ${
            size === 'sm' ? 'px-2.5 py-1.5' : 'px-3 py-1.5'
          } ${lang === l ? 'bg-ink text-white' : 'text-ink hover:bg-white'}`}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );

  return (
    <nav className="alu fixed top-0 left-0 right-0 z-50">
      <div className={WRAP}>
        <div className="flex justify-between items-center h-16 md:h-20 gap-4">
          <Link to={to('/')} onClick={closeMenus} className="flex items-center gap-2.5 md:gap-3 min-w-0">
            <img
              {...responsiveImage('/logo.png', '44px')}
              alt="Lemme Fire Technics"
              width={44}
              height={44}
              className="w-9 h-9 md:w-11 md:h-11 object-contain shrink-0"
            />
            <span className="font-display text-ink text-[1.0625rem] sm:text-[1.25rem] md:text-[1.5rem] leading-[0.88]">
              <span className="block sm:inline">Lemme Fire</span> <span className="block sm:inline">Technics</span>
            </span>
          </Link>

          {/* DESKTOP */}
          <div className="hidden lg:flex items-center gap-8">
            <Link to={to('/')} onClick={closeMenus} className={navLink(path === '/')}>
              {t('nav.home')}
              {path === '/' && activeStroke}
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setIsFormationOpen(true)}
              onMouseLeave={() => setIsFormationOpen(false)}
            >
              <div className="flex items-center gap-1">
                <Link to={to('/formations')} onClick={closeMenus} className={navLink(isFormationsActive)}>
                  {t('nav.formations')}
                  {isFormationsActive && activeStroke}
                </Link>
                <button
                  type="button"
                  aria-expanded={isFormationOpen}
                  aria-label={`${t('nav.formations')}: ${t('nav.civilians')}, ${t('nav.firefighters')}`}
                  onClick={() => setIsFormationOpen((o) => !o)}
                  className="p-1 text-ink-2 hover:text-ink"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${isFormationOpen ? 'rotate-180' : ''}`}
                    strokeWidth={2.5}
                  />
                </button>
              </div>

              {isFormationOpen && (
                <div className="enter-pop absolute top-full left-0 pt-3 w-60">
                  <div className="panel panel-white !rounded-2xl p-2 space-y-2">
                    <Link
                      to={to('/formations/civilian')}
                      onClick={closeMenus}
                      className="tag tag-yellow flex font-display text-lg px-3 py-2.5"
                    >
                      {t('nav.civilians')}
                    </Link>
                    <Link
                      to={to('/formations/firefighter')}
                      onClick={closeMenus}
                      className="tag tag-ink flex font-display text-lg px-3 py-2.5"
                    >
                      {t('nav.firefighters')}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link to={to('/gallery')} onClick={closeMenus} className={navLink(path === '/gallery')}>
              {t('nav.gallery')}
              {path === '/gallery' && activeStroke}
            </Link>

            {langSwitch('md')}

            <Link to={to('/contact')} onClick={closeMenus} className="btn btn-ink min-h-[2.75rem] px-5">
              {t('nav.contact')}
            </Link>
          </div>

          {/* MOBILE */}
          <div className="flex items-center gap-2 lg:hidden">
            {langSwitch('sm')}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((o) => !o)}
              aria-expanded={isMobileMenuOpen}
              aria-label={t('nav.menu')}
              className="w-11 h-11 flex items-center justify-center text-ink"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU: big blocks, one per destination */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-board h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain">
          <div className={`${WRAP} enter-menu py-5 grid gap-2.5`}>
            <Link to={to('/')} onClick={closeMenus} className="panel panel-white !rounded-2xl block font-display text-[2.25rem] px-5 py-4 text-ink">
              {t('nav.home')}
            </Link>
            <div className="panel panel-white !rounded-2xl px-5 pt-4 pb-5">
              <Link to={to('/formations')} onClick={closeMenus} className="block font-display text-[2.25rem] text-ink">
                {t('nav.formations')}
              </Link>
              <div className="mt-3.5 grid grid-cols-2 gap-2">
                <Link to={to('/formations/civilian')} onClick={closeMenus} className="tag tag-yellow !rounded-xl font-display text-xl px-3.5 py-3">
                  {t('nav.civilians')}
                </Link>
                <Link to={to('/formations/firefighter')} onClick={closeMenus} className="tag tag-ink !rounded-xl font-display text-xl px-3.5 py-3">
                  {t('nav.firefighters')}
                </Link>
              </div>
            </div>
            <Link to={to('/gallery')} onClick={closeMenus} className="panel panel-white !rounded-2xl block font-display text-[2.25rem] px-5 py-4 text-ink">
              {t('nav.gallery')}
            </Link>
            <Link to={to('/contact')} onClick={closeMenus} className="btn btn-fire w-full mt-2 text-xl min-h-[3.5rem]">
              {t('nav.contact')}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
