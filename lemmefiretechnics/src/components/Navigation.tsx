import { useState, useEffect, useRef } from 'react';
import { Flame, ChevronDown, Menu, X, Globe, Check } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LANG_PREF_KEY, localizePath, useLocale, type Lang } from '../lib/locale';

export default function Navigation() {
  const [isFormationOpen, setIsFormationOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Nouvel état pour le dropdown de langue
  const [isLangOpen, setIsLangOpen] = useState(false); 
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  
  // Refs pour le dropdown langue
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const langButtonRef = useRef<HTMLButtonElement>(null);

  const location = useLocation();
  const { t, i18n } = useTranslation(); // Hook de traduction
  const { lang, path, to } = useLocale();

  const isFormationsActive = path.startsWith('/formations') || path.startsWith('/formation/');
  const currentLang = lang.toUpperCase(); // "FR" ou "NL"

  // Fermeture au resize
  useEffect(() => {
    const handleResize = () => setIsMobileMenuOpen(false);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Gestion du click outside (pour les 2 dropdowns)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      // Dropdown Formations
      if (
        isFormationOpen &&
        dropdownRef.current && !dropdownRef.current.contains(target) &&
        buttonRef.current && !buttonRef.current.contains(target)
      ) {
        setIsFormationOpen(false);
      }

      // Dropdown Langue
      if (
        isLangOpen &&
        langDropdownRef.current && !langDropdownRef.current.contains(target) &&
        langButtonRef.current && !langButtonRef.current.contains(target)
      ) {
        setIsLangOpen(false);
      }
    };

    const handleScroll = () => {
      if (isFormationOpen) setIsFormationOpen(false);
      if (isLangOpen) setIsLangOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('scroll', handleScroll);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isFormationOpen, isLangOpen]);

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
    setIsLangOpen(false);
    setIsMobileMenuOpen(false); // Ferme aussi le menu mobile si ouvert
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-red-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          <Link to={to('/')} onClick={closeMenus} className="flex items-center space-x-2 md:space-x-3">
          <div className="relative flex items-center justify-center">
            <img 
              src="/logo.png" 
              alt="Lemme Fire Technics Logo" 
              className="w-8 h-8 md:w-10 md:h-10 object-contain relative z-10" 
              loading='lazy'
            />
            <div className="absolute inset-0 bg-red-600 blur-xl opacity-50"></div>
          </div>
          <span className="text-base md:text-xl font-bold bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent truncate">
            LEMME FIRE TECHNICS
          </span>
        </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to={to('/')} onClick={closeMenus}
              className={`text-sm font-medium transition-colors ${
                path === '/' ? 'text-red-500' : 'text-gray-300 hover:text-red-400'
              }`}
            >
              {t('nav.home')}
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setIsFormationOpen(true)}
              onMouseLeave={() => setIsFormationOpen(false)}
            >
              <Link
                ref={buttonRef}
                to={to('/formations')} onClick={closeMenus}
                className={`flex items-center space-x-1 text-sm font-medium transition-colors ${
                  isFormationsActive ? 'text-red-500' : 'text-gray-300 hover:text-red-400'
                }`}
              >
                <span>{t('nav.formations')}</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isFormationOpen ? 'rotate-180' : ''}`} />
              </Link>

              {isFormationOpen && (
                <div
                  ref={dropdownRef}
                  className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-48"
                >
                  <div className="bg-gray-900 border border-red-900/30 rounded-lg shadow-xl shadow-black/50 overflow-hidden">
                    <Link
                      to={to('/formations/firefighter')} onClick={closeMenus}
                      className="block w-full text-center px-4 py-3 text-sm text-gray-300 hover:bg-red-900/20 hover:text-red-400 transition-colors border-b border-gray-800"
                    >
                      {t('nav.firefighters')}
                    </Link>
                    <Link
                      to={to('/formations/civilian')} onClick={closeMenus}
                      className="block w-full text-center px-4 py-3 text-sm text-gray-300 hover:bg-red-900/20 hover:text-red-400 transition-colors"
                    >
                      {t('nav.civilians')}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to={to('/gallery')} onClick={closeMenus}
              className={`text-sm font-medium transition-colors ${
                path === '/gallery' ? 'text-red-500' : 'text-gray-300 hover:text-red-400'
              }`}
            >
              {t('nav.gallery')}
            </Link>

            <Link
              to={to('/contact')} onClick={closeMenus}
              className={`text-sm font-medium transition-colors ${
                path === '/contact' ? 'text-red-500' : 'text-gray-300 hover:text-red-400'
              }`}
            >
              {t('nav.contact')}
            </Link>

            {/* --- LANGUE DROPDOWN (DESKTOP) --- */}
            <div className="relative ml-4">
              <button
                ref={langButtonRef}
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center space-x-1.5 text-sm font-medium text-gray-300 hover:text-white border border-gray-700/50 hover:border-gray-500 bg-white/5 rounded-full px-3 py-1.5 transition-all"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{currentLang}</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isLangOpen ? 'rotate-180' : ''}`} />
              </button>

              {isLangOpen && (
                <div
                  ref={langDropdownRef}
                  className="absolute top-full right-0 mt-2 w-36 bg-gray-900 border border-white/10 rounded-lg shadow-xl shadow-black/50 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200"
                >
                  <Link
                    to={langHref('fr')}
                    state={location.state}
                    hrefLang="fr"
                    onClick={() => changeLanguage('fr')}
                    className="w-full flex items-center justify-between px-4 py-3 text-sm text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <span>Français</span>
                    {currentLang === 'FR' && <Check className="w-3 h-3 text-red-500" />}
                  </Link>
                  <Link
                    to={langHref('nl')}
                    state={location.state}
                    hrefLang="nl"
                    onClick={() => changeLanguage('nl')}
                    className="w-full flex items-center justify-between px-4 py-3 text-sm text-gray-300 hover:bg-white/10 hover:text-white transition-colors border-t border-white/5"
                  >
                    <span>Nederlands</span>
                    {currentLang === 'NL' && <Check className="w-3 h-3 text-red-500" />}
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* MOBILE HAMBURGER + LANGUE */}
          <div className="flex items-center gap-4 md:hidden">
            {/* Langue Mobile (Simplifié) */}
            <Link
                to={langHref(lang === 'fr' ? 'nl' : 'fr')}
                state={location.state}
                hrefLang={lang === 'fr' ? 'nl' : 'fr'}
                onClick={() => changeLanguage(lang === 'fr' ? 'nl' : 'fr')}
                className="flex items-center space-x-1 text-xs font-bold text-gray-300 border border-gray-700/50 rounded px-2 py-1"
            >
                {currentLang}
                <span className="text-gray-600">|</span>
                <span className="text-gray-500">{currentLang === 'FR' ? 'NL' : 'FR'}</span>
            </Link>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-red-500 transition-colors p-2"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/95 border-t border-red-900/30 backdrop-blur-xl animate-in slide-in-from-top-5 duration-200">
          <div className="px-4 py-8 flex flex-col items-center space-y-6">
            <Link to={to('/')} onClick={closeMenus} className="text-lg font-medium tracking-wide text-gray-300">
              {t('nav.home')}
            </Link>
            <div className="w-12 h-px bg-gray-800/80"></div>
            <div className="flex flex-col items-center space-y-4">
              <Link
                to={to('/formations')} onClick={closeMenus}
                className="text-xs font-semibold text-gray-500 hover:text-red-400 uppercase tracking-[0.2em] transition-colors"
              >
                {t('nav.formations')}
              </Link>
              <Link to={to('/formations/firefighter')} onClick={closeMenus} className="text-lg font-medium text-gray-300">
                {t('nav.firefighters')}
              </Link>
              <Link to={to('/formations/civilian')} onClick={closeMenus} className="text-lg font-medium text-gray-300">
                {t('nav.civilians')}
              </Link>
            </div>
            <div className="w-12 h-px bg-gray-800/80"></div>
            <Link to={to('/gallery')} onClick={closeMenus} className="text-lg font-medium tracking-wide text-gray-300">
              {t('nav.gallery')}
            </Link>
            <div className="w-12 h-px bg-gray-800/80"></div>
            <Link to={to('/contact')} onClick={closeMenus} className="text-lg font-medium tracking-wide text-gray-300">
              {t('nav.contact')}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}