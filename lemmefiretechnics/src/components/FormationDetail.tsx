import { useState } from 'react';
import { getFormationDetail } from '../lib/content';
import { ChevronLeft, ChevronRight, Lock, Clock, Calendar, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import { useLocale } from '../lib/locale';
import SEO, { SITE_URL } from './SEO';
import BrevetsModal from './BrevetsModal';
import NotFound from './NotFound';
import VideoCard from './VideoCard';
import { isoDuration, videoInfo } from '../lib/videos';

import type { Formation, FormationLevel } from '../data/formations';
import type { Brevet } from '../data/brevets';
import { imageUrl, responsiveImage } from '../lib/images';

interface FormationDetailProps {
  /** The formation's slug, from the URL. */
  formationId: string;
  onBack: () => void;
}

export default function FormationDetail({ formationId, onBack }: FormationDetailProps) {
  const data = getFormationDetail(formationId);
  const formation = data.formation as Formation | null;
  const levels = data.levels as FormationLevel[];
  const brevet = data.brevet as Brevet | null;
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { t, i18n } = useTranslation();
  const currentLang = i18n.language.split('-')[0]; // 'fr', 'nl' or 'en'
  const { pathname } = useLocation();
  const { to } = useLocale();

  // Helper to get translated content safely
  const getContent = (obj: any, field: string) => {
    if (!obj) return '';
    const val = obj[`${field}_${currentLang}`];
    return val || obj[`${field}_fr`]; // Fallback to French
  };

  const changeLevel = (direction: 'next' | 'prev') => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    setTimeout(() => {
      if (direction === 'next') {
        setCurrentLevelIndex((prev) => Math.min(levels.length - 1, prev + 1));
      } else {
        setCurrentLevelIndex((prev) => Math.max(0, prev - 1));
      }
      setIsAnimating(false);
    }, 300);
  };

  // Unknown or deleted formation id
  if (!formation) return <NotFound />;

  const currentLevel = levels[currentLevelIndex];
  const hasMultipleLevels = levels.length > 1;

  // Prepare dynamic data for current level
  const levelName = getContent(currentLevel, 'name');
  const levelDesc = getContent(currentLevel, 'description');
  const levelDuration = getContent(currentLevel, 'duration');

  // Course structured data (schema.org) so search engines understand what is taught.
  // Every formation can be given in French, Dutch or English.
  const teaches = [
    ...new Set(
      levels.flatMap((l) => ((l as any)[`competencies_${currentLang}`] || l.competencies_fr || []) as string[])
    ),
  ].filter(Boolean);
  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: getContent(formation, 'name'),
    description: getContent(formation, 'description'),
    url: `${SITE_URL}${pathname}`,
    image: formation.image_url ? `${SITE_URL}${imageUrl(formation.image_url)}` : undefined,
    inLanguage: ['fr', 'nl', 'en'],
    provider: { '@id': `${SITE_URL}/#org` },
    ...(teaches.length > 0 && { teaches }),
    ...(levels.length > 0 && {
      hasPart: levels.map((l) => ({
        '@type': 'Course',
        name: getContent(l, 'name'),
        description: getContent(l, 'description'),
        provider: { '@id': `${SITE_URL}/#org` },
      })),
    }),
  };

  // VideoObject per clip, so the videos can show up in Google's video results.
  const videoSchemas = (formation.videos ?? []).flatMap((v) => {
    const info = videoInfo(v.url);
    if (!info) return [];
    const name = getContent(v, 'title');
    return [{
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name,
      description: `${name} - ${getContent(formation, 'name')}, Lemme Fire Technics`,
      thumbnailUrl: `${SITE_URL}${info.poster}`,
      contentUrl: `${SITE_URL}${v.url}`,
      uploadDate: '2026-12-04',
      duration: isoDuration(info.duration),
      publisher: { '@id': `${SITE_URL}/#org` },
    }];
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-32 pb-20">
      <SEO 
        title={getContent(formation, 'name')} 
        description={getContent(formation, 'description')}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(courseSchema)}</script>
        {videoSchemas.map((v) => (
          <script key={v.contentUrl} type="application/ld+json">{JSON.stringify(v)}</script>
        ))}
      </Helmet>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <button
          onClick={onBack}
          className="group mb-12 text-gray-400 hover:text-white transition-colors flex items-center space-x-2 font-medium"
        >
          <div className="p-2 bg-white/5 rounded-full group-hover:bg-red-600 transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </div>
          <span>{t('formation_detail.back_formations', 'Retour aux formations')}</span>
        </button>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-start">
          
          {/* COLONNE GAUCHE : INFO GÉNÉRALES */}
          <div className="space-y-4 md:space-y-8">
            <div className="relative h-80 rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <img
                {...responsiveImage(formation.image_url, '(min-width: 1024px) 50vw, 100vw')}
                alt={getContent(formation, 'name')}
                className="w-full h-full object-cover"
                loading="lazy"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-4 md:p-8">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-600/90 text-white text-xs font-bold uppercase tracking-wider mb-2 border border-red-400/30">
                  {formation.category === 'firefighter' 
                    ? t('common.pro', 'Professionnel') 
                    : t('common.civilian', 'Civil')}
                </div>
                <h1 className="text-xl md:text-3xl font-bold text-white mb-2">
                  {getContent(formation, 'name')}
                </h1>
              </div>
            </div>

            <div className="prose prose-invert max-w-none">
              <h3 className="text-lg md:text-2xl text-center md:text-left font-bold text-white mb-4">
                {t('formation_detail.about_course', 'À propos de ce cursus')}
              </h3>
              <p className="text-gray-300 text-center md:text-left text-base md:text-lg leading-relaxed">
                {getContent(formation, 'description')}
              </p>
            </div>

            {brevet && (
              <button 
                onClick={() => setIsModalOpen(true)}
                className="w-full text-left p-6 bg-gradient-to-br from-gray-900 to-gray-800 border border-red-900/30 rounded-2xl flex items-start gap-5 shadow-lg relative overflow-hidden group hover:border-red-600/50 transition-all duration-300 cursor-pointer focus:outline-none"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-full blur-2xl -mr-16 -mt-16 group-hover:bg-red-600/30 transition-all"></div>
                <div className="p-3 bg-red-500/10 rounded-xl border border-red-500/20 text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors duration-300">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-red-400 font-bold tracking-wide text-xs mb-1">
                    {t('formation_detail.brevet_required', 'Brevet Applicable')}
                  </h4>
                  <div className="text-xl font-bold text-white mb-1 group-hover:text-red-400 transition-colors duration-300">
                    {getContent(brevet, 'name')}
                  </div>
                  <p className="text-sm text-gray-400">
                    {getContent(brevet, 'description')}
                  </p>
                </div>
              </button>
            )}

            {levels.length === 0 && (
               <button className="w-full py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-2xl border border-white/10 transition-all">
                 {t('formation_detail.contact_us', "Nous contacter pour plus d'infos")}
               </button>
            )}
          </div>

          {/* COLONNE DROITE : CAROUSEL DES NIVEAUX */}
          {currentLevel && (
            <div className="relative w-full">
              <div className="group bg-gray-900 border border-white/10 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl flex flex-col relative h-full">
                
                {/* 1. IMAGE SECTION */}
                <div className="relative h-56 sm:h-72 shrink-0 overflow-hidden bg-gray-800">
                  <div 
                    key={currentLevel.image_url} 
                    className={`w-full h-full transition-opacity duration-500 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}
                  >
                    <img
                      {...responsiveImage(currentLevel.image_url, '(min-width: 1024px) 50vw, 100vw')}
                      alt={levelName}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onContextMenu={(e) => e.preventDefault()}
                      onDragStart={(e) => e.preventDefault()}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent"></div>
                  
                  {hasMultipleLevels && (
                    <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-black/40 backdrop-blur-md border border-white/20 text-white px-3 py-1 md:px-4 md:py-2 rounded-lg md:rounded-xl font-bold text-xs md:text-lg shadow-lg z-20">
                      <span className="text-white">{currentLevelIndex + 1}</span>
                      <span className="text-white/60 text-[10px] md:text-sm ml-1">/ {levels.length}</span>
                    </div>
                  )}

                  {/* MOBILE NAV ARROWS */}
                  {hasMultipleLevels && (
                    <div className="md:hidden absolute inset-0 flex justify-between items-center px-2 z-10 pointer-events-none">
                      <button 
                        onClick={() => changeLevel('prev')} 
                        disabled={currentLevelIndex === 0}
                        className="pointer-events-auto p-2 bg-black/30 backdrop-blur-sm rounded-full disabled:opacity-0 transition-opacity"
                      >
                        <ChevronLeft className="w-6 h-6 text-white" />
                      </button>
                      <button 
                        onClick={() => changeLevel('next')} 
                        disabled={currentLevelIndex === levels.length - 1}
                        className="pointer-events-auto p-2 bg-black/30 backdrop-blur-sm rounded-full disabled:opacity-0 transition-opacity"
                      >
                        <ChevronRight className="w-6 h-6 text-white" />
                      </button>
                    </div>
                  )}
                </div>

                {/* 2. CONTENT SECTION */}
                <div className="flex-1 p-5 md:p-8 flex flex-col relative">
                  
                  {/* DESKTOP NAV ARROWS */}
                  {hasMultipleLevels && (
                    <>
                      <button 
                        onClick={() => changeLevel('prev')} 
                        disabled={currentLevelIndex === 0}
                        className="hidden md:flex absolute left-0 top-0 bottom-0 w-16 items-center justify-center bg-gradient-to-r from-black/50 to-transparent hover:from-black/70 transition-all disabled:hidden group/nav z-10"
                      >
                        <ChevronLeft className="w-10 h-10 text-white/50 group-hover/nav:text-white group-hover/nav:scale-110 transition-all" />
                      </button>
                      <button 
                        onClick={() => changeLevel('next')} 
                        disabled={currentLevelIndex === levels.length - 1}
                        className="hidden md:flex absolute right-0 top-0 bottom-0 w-16 items-center justify-center bg-gradient-to-l from-black/50 to-transparent hover:from-black/70 transition-all disabled:hidden group/nav z-10"
                      >
                        <ChevronRight className="w-10 h-10 text-white/50 group-hover/nav:text-white group-hover/nav:scale-110 transition-all" />
                      </button>
                    </>
                  )}

                  <div className={`flex-1 transition-all duration-300 transform ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
                    <h3 className="text-white text-xl md:text-3xl font-bold leading-tight mb-3 text-center px-4 md:px-8">
                      {levelName}
                    </h3>
                    <p className="text-gray-300 text-sm md:text-base mb-6 leading-relaxed text-center max-w-lg mx-auto px-2 md:px-0">
                      {levelDesc}
                    </p>

                    {/* CONDITIONAL RENDER BASED ON CATEGORY */}
                    {formation.category === 'firefighter' ? (
                      <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-5 md:p-6 mb-6">
                        <p className="text-red-400 text-sm md:text-base text-center font-medium leading-relaxed">
                          {t('formation_detail.firefighter_disclaimer', "Ces formations spécifiques sont dispensées par David directement à l'école des pompiers de Bruxelles.")}
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="grid grid-cols-3 gap-2 md:gap-4 mb-6 md:mb-8">
                          <div className="flex flex-col items-center p-2 md:p-4 bg-white/5 rounded-xl border border-white/5">
                            <Clock className="w-4 h-4 md:w-5 md:h-5 text-red-500 mb-1 md:mb-2" />
                            <span className="text-[10px] md:text-xs text-gray-500 uppercase font-semibold mb-0.5">{t('formation_detail.duration', 'Durée')}</span>
                            <span className="text-white font-bold text-xs md:text-base text-center">{levelDuration}</span>
                          </div>
                          <div className="flex flex-col items-center p-2 md:p-4 bg-white/5 rounded-xl border border-white/5">
                            <Calendar className="w-4 h-4 md:w-5 md:h-5 text-red-500 mb-1 md:mb-2" />
                            <span className="text-[10px] md:text-xs text-gray-500 uppercase font-semibold mb-0.5">{t('formation_detail.sessions', 'Séances')}</span>
                            <span className="text-white font-bold text-xs md:text-base text-center">{currentLevel.sessions_per_week}{t('formation_detail.per_week', '/sem')}</span>
                          </div>
                          <div className="flex flex-col items-center p-2 md:p-4 bg-white/5 rounded-xl border border-white/5">
                            <TrendingUp className="w-4 h-4 md:w-5 md:h-5 text-red-500 mb-1 md:mb-2" />
                            <span className="text-[10px] md:text-xs text-gray-500 uppercase font-semibold mb-0.5">{t('formation_detail.module', 'Module')}</span>
                            <span className="text-white font-bold text-xs md:text-base text-center">{currentLevel.display_order}</span>
                          </div>
                        </div>

                        <Link
                          to={to(`/formation/${formation.slug}/level/${currentLevel.display_order}`)}
                          className="block text-center w-full py-3 md:py-4 bg-red-600 hover:bg-red-700 text-white text-sm md:text-base font-bold rounded-xl transition-all duration-300 shadow-lg shadow-red-900/20 hover:shadow-red-900/40 hover:-translate-y-1 relative z-20 active:scale-95"
                        >
                          {t('formation_detail.view_program', "VOIR LE PROGRAMME & S'INSCRIRE")}
                        </Link>
                      </>
                    )}
                  </div>
                </div>

                {hasMultipleLevels && (
                  <div className="absolute bottom-0 left-0 right-0 flex h-1 md:h-1.5 z-20">
                    {levels.map((_, index) => (
                      <div
                        key={index}
                        className={`flex-1 transition-all duration-500 ${
                          index === currentLevelIndex 
                            ? 'bg-red-600 shadow-[0_-4px_10px_rgba(220,38,38,0.5)]' 
                            : 'bg-gray-800'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {formation.videos?.length > 0 && (
          <section className="mt-16 md:mt-24">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8">
              {t('videos.title')}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {formation.videos.map((v) => (
                <VideoCard key={v.url} url={v.url} title={getContent(v, 'title')} className="aspect-[3/4]" />
              ))}
            </div>
          </section>
        )}
      </div>
      <BrevetsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}