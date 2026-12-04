import { useState } from 'react';
import { ArrowLeft, ArrowRight, BadgeCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import { getFormationDetail } from '../lib/content';
import { localized, useLocale } from '../lib/locale';
import { imageUrl, responsiveImage } from '../lib/images';
import SEO, { SITE_URL } from './SEO';
import BrevetsModal from './BrevetsModal';
import NotFound from './NotFound';
import Marker from './board/Marker';
import { Magnets, Page, WRAP, formationTone, toneClass } from './board/board';

interface FormationDetailProps {
  /** The formation's slug, from the URL. */
  formationId: string;
  onBack: () => void;
}

// A course page: the course on top, then every level posted on the board (no carousel:
// a buyer compares levels at a glance).
export default function FormationDetail({ formationId }: FormationDetailProps) {
  const { formation, levels, brevet } = getFormationDetail(formationId);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { t } = useTranslation();
  const { pathname } = useLocation();
  const { lang, to } = useLocale();

  // Unknown or deleted formation id
  if (!formation) return <NotFound />;

  const name = localized(formation, 'name', lang) as string;
  const description = localized(formation, 'description', lang) as string;
  const tone = formationTone(formation);
  const firefighter = formation.category === 'firefighter';

  // Course structured data (schema.org) so search engines understand what is taught.
  // Every formation can be given in French, Dutch or English.
  const teaches = [...new Set(levels.flatMap((l) => (localized(l, 'competencies', lang) as string[]) || []))].filter(Boolean);
  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name,
    description,
    url: `${SITE_URL}${pathname}`,
    image: formation.image_url ? `${SITE_URL}${imageUrl(formation.image_url)}` : undefined,
    inLanguage: ['fr', 'nl', 'en'],
    provider: { '@id': `${SITE_URL}/#org` },
    ...(teaches.length > 0 && { teaches }),
    ...(levels.length > 0 && {
      hasPart: levels.map((l) => ({
        '@type': 'Course',
        name: localized(l, 'name', lang),
        description: localized(l, 'description', lang),
        provider: { '@id': `${SITE_URL}/#org` },
      })),
    }),
  };

  return (
    <Page>
      <SEO
        title={(localized(formation, 'seo_title', lang) as string) || name}
        description={(localized(formation, 'seo_description', lang) as string) || description}
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(courseSchema)}</script>
      </Helmet>
      <div className={WRAP}>
        <Link
          to={to(`/formations/${formation.category}`)}
          className="inline-flex items-center gap-2 font-display text-[1.05rem] text-ink-2 hover:text-ink"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2.75} aria-hidden="true" />
          {t('formation_detail.back_formations')}
        </Link>

        {/* COURSE */}
        <div className="mt-8 grid lg:grid-cols-12 gap-x-12 gap-y-10 items-start">
          <div className="lg:col-span-7">
            <h1 className="font-display text-ink text-[clamp(2.6rem,6vw,4.75rem)]">
              {(localized(formation, 'h1', lang) as string) || name}
            </h1>
            <p className="mt-7 text-lg md:text-xl leading-relaxed text-ink-2 max-w-[54ch]">{description}</p>
            <Link
              to={to(`/formations/${formation.category}`)}
              className={`tag ${toneClass[tone]} inline-block mt-6 font-display text-[1rem] px-3 py-1.5`}
            >
              {firefighter ? t('nav.firefighters') : t('nav.civilians')}
            </Link>

            {brevet && (
              <button type="button" onClick={() => setIsModalOpen(true)} className="mt-8 flex items-start gap-3 text-left group">
                <BadgeCheck className="w-7 h-7 shrink-0 text-ink" strokeWidth={2} aria-hidden="true" />
                <span>
                  <span className="block label mb-0.5 text-ink-2">{t('formation_detail.brevet_required')}</span>
                  <span className="block text-lg font-semibold text-ink underline decoration-2 underline-offset-[0.2em] group-hover:text-fire">
                    {localized(brevet, 'name', lang)}
                  </span>
                  {localized(brevet, 'description', lang) && (
                    <span className="block mt-1 text-ink-2">{localized(brevet, 'description', lang)}</span>
                  )}
                </span>
              </button>
            )}

            {firefighter && (
              <p className="relative mt-9 max-w-[54ch] bg-white px-5 pt-6 pb-4 text-ink -rotate-[0.4deg] shadow-[0_1px_2px_rgba(0,0,0,0.16),0_10px_20px_-12px_rgba(0,0,0,0.3)]">
                <Magnets single />
                {t('formation_detail.firefighter_disclaimer')}
              </p>
            )}
          </div>

          <figure className="print relative lg:col-span-5 rotate-[0.6deg]">
            <Magnets />
            <img
              {...responsiveImage(formation.image_url, '(min-width: 1024px) 36vw, 92vw')}
              alt={name}
              className="block w-full aspect-[4/3] object-cover"
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
            />
          </figure>
        </div>

        {/* LEVELS */}
        {levels.length > 0 && (
          <section className="mt-16 md:mt-24">
            <h2 className="tape text-[clamp(1.75rem,3.6vw,2.6rem)]">{t('formation_detail.levels_title')}</h2>
            <ol className="mt-8 border-t-[3px] border-ink">
              {levels.map((level) => {
                const levelName = localized(level, 'name', lang) as string;
                const href = to(`/formation/${formation.slug}/level/${level.display_order}`);
                return (
                  <li key={level.id} className="grid md:grid-cols-12 gap-x-10 gap-y-6 py-8 md:py-10 border-b-[3px] border-ink">
                    <Link to={href} className="print relative md:col-span-4 lg:col-span-3 self-start block" tabIndex={-1} aria-hidden="true">
                      <img
                        {...responsiveImage(level.image_url, '(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 92vw')}
                        alt=""
                        className="block w-full aspect-[4/3] object-cover"
                        loading="lazy"
                        onContextMenu={(e) => e.preventDefault()}
                        onDragStart={(e) => e.preventDefault()}
                      />
                    </Link>
                    <div className="md:col-span-8 lg:col-span-9">
                      <h3 className="font-display text-ink text-[clamp(1.75rem,3vw,2.4rem)]">
                        <Link to={href} className="hover:underline decoration-[3px]">
                          {levelName}
                        </Link>
                      </h3>
                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                        <span className={`tag ${toneClass[tone]} font-display text-[0.95rem] px-2.5 py-1`}>
                          {t('formation_detail.module')} <span className="tnum">{level.display_order}</span>
                        </span>
                        {!firefighter && (
                          <span className="tnum text-ink-2">
                            {localized(level, 'duration', lang)}
                            {level.sessions_per_week ? ` · ${level.sessions_per_week}${t('formation_detail.per_week')}` : ''}
                          </span>
                        )}
                      </div>
                      <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-2 max-w-[64ch]">
                        {localized(level, 'description', lang)}
                      </p>
                      <Link to={href} className="btn btn-line mt-6 min-h-[3rem]">
                        {firefighter ? t('formation_detail.view_module') : t('formation_detail.view_program')}
                        <ArrowRight className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        <div className="mt-14 md:mt-20 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
          <span className="relative self-start">
            <Link to={to('/contact')} className="btn btn-fire min-h-[3.5rem] px-7 text-lg">
              {t('formation_detail.contact_us')}
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
            </Link>
            <Marker shape="loop" width={3} className="absolute -left-5 -top-3 h-[calc(100%+1.5rem)] w-[calc(100%+2.5rem)]" />
          </span>
          <p className="text-ink-2 max-w-[48ch]">{t('contact.subtitle')}</p>
        </div>
      </div>
      <BrevetsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </Page>
  );
}
