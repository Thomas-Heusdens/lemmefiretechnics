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
import { Page, WRAP, formationTone, toneClass } from './board/board';
import { COURSE_AUDIENCE, COURSE_LABELS } from '../data/courseInfo';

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
  const L = COURSE_LABELS[lang];
  const audience = COURSE_AUDIENCE[formation.slug]?.[lang];
  // The fire team is the course that answers the employer's legal obligation.
  const legal = formation.slug === 'equipier-premiere-intervention';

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
          className="inline-flex items-center gap-2 font-display text-[1.0625rem] text-ink-2 hover:text-ink"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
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
              className={`tag ${toneClass[tone]} inline-block mt-6 font-display text-[0.9375rem] rounded-full px-4 py-1.5`}
            >
              {firefighter ? t('nav.firefighters') : t('nav.civilians')}
            </Link>

            {brevet && (
              <button type="button" onClick={() => setIsModalOpen(true)} className="mt-8 flex items-start gap-3 rounded-2xl bg-white px-5 py-4 text-left group lift shadow-[0_1px_2px_rgba(17,17,17,0.06),0_16px_32px_-22px_rgba(17,17,17,0.35)]">
                <BadgeCheck className="w-6 h-6 shrink-0 text-ink" strokeWidth={2.5} aria-hidden="true" />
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
              <p className="mt-8 max-w-[54ch] rounded-2xl bg-tag-yellow px-5 py-4 text-ink font-medium">
                {t('formation_detail.firefighter_disclaimer')}
              </p>
            )}
          </div>

          <figure className="panel relative lg:col-span-5">
            <img
              {...responsiveImage(formation.image_url, '(min-width: 1024px) 36vw, 92vw')}
              alt={name}
              className="block w-full aspect-[4/3] object-cover"
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
            />
          </figure>
        </div>

        {/* WHO, PRACTICAL, LAW */}
        <div data-reveal-stagger className={`mt-14 md:mt-20 grid gap-5 md:gap-6 ${legal ? 'lg:grid-cols-3' : 'md:grid-cols-2'}`}>
          {audience && (
            <section className="panel panel-white p-6 sm:p-8">
              <h2 className="font-display text-ink text-[clamp(1.75rem,2.6vw,2.25rem)]">{L.audience}</h2>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2">{audience}</p>
            </section>
          )}
          <section className="panel panel-ink p-6 sm:p-8">
            <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)]">{L.practical}</h2>
            <dl className="mt-5 grid gap-2.5">
              <div className="rounded-2xl bg-white/[0.08] px-4 py-3">
                <dt className="label text-white/70 mb-1">{L.place}</dt>
                <dd>{firefighter ? L.placePro : L.placeCivil}</dd>
              </div>
              <div className="rounded-2xl bg-white/[0.08] px-4 py-3">
                <dt className="label text-white/70 mb-1">{L.languages}</dt>
                <dd>{lang === 'nl' ? 'Nederlands · Français · English' : lang === 'en' ? 'English · Français · Nederlands' : 'Français · Nederlands · English'}</dd>
              </div>
              {!firefighter && (
                <>
                  <div className="rounded-2xl bg-white/[0.08] px-4 py-3">
                    <dt className="label text-white/70 mb-1">{L.programme}</dt>
                    <dd>{L.programmeCivil}</dd>
                  </div>
                  <div className="rounded-2xl bg-white/[0.08] px-4 py-3">
                    <dt className="label text-white/70 mb-1">{L.durations}</dt>
                    <dd>
                      <ul className="grid gap-1">
                        {levels.map((l) => (
                          <li key={l.id} className="flex justify-between gap-4">
                            <span>{localized(l, 'name', lang)}</span>
                            <span className="tnum shrink-0 text-white/80">{localized(l, 'duration', lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </>
              )}
            </dl>
          </section>
          {legal && (
            <section className="panel panel-yellow p-6 sm:p-8 flex flex-col">
              <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)]">{L.legal}</h2>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2">{L.legalText}</p>
              <Link to={to('/fire-safety-guide')} className="btn btn-ink mt-6 self-start">
                {L.legalLink}
                <ArrowRight className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </section>
          )}
        </div>

        {/* LEVELS */}
        {levels.length > 0 && (
          <section className="mt-16 md:mt-24">
            <h2 data-reveal className="font-display text-ink text-[clamp(2.5rem,5.5vw,4.25rem)]">{t('formation_detail.levels_title')}</h2>
            <ol data-reveal-stagger className={`mt-8 grid md:grid-cols-2 gap-5 md:gap-6 ${levels.length % 3 === 0 ? 'lg:grid-cols-3' : ''}`}>
              {levels.map((level) => {
                const levelName = localized(level, 'name', lang) as string;
                const href = to(`/formation/${formation.slug}/level/${level.display_order}`);
                return (
                  <li key={level.id} className="panel panel-white group flex flex-col">
                    <Link to={href} className="relative block aspect-[16/10] overflow-hidden" tabIndex={-1} aria-hidden="true">
                      <img
                        {...responsiveImage(level.image_url, '(min-width: 768px) 48vw, 100vw')}
                        alt=""
                        className="zoom-img absolute inset-0 h-full w-full object-cover"
                        loading="lazy"
                        onContextMenu={(e) => e.preventDefault()}
                        onDragStart={(e) => e.preventDefault()}
                      />
                    </Link>
                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <h3 className="font-display text-ink text-[clamp(1.75rem,3vw,2.4rem)]">
                        <Link to={href} className="hover:underline decoration-[3px]">
                          {levelName}
                        </Link>
                      </h3>
                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                        <span className={`tag ${toneClass[tone]} font-display text-[0.9375rem] rounded-full px-3 py-1`}>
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
                      {((localized(level, 'competencies', lang) as string[]) || []).length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={L.topics}>
                          {(localized(level, 'competencies', lang) as string[]).map((c) => (
                            <li key={c} className="chip bg-board text-ink text-[0.8125rem]">
                              {c}
                            </li>
                          ))}
                        </ul>
                      )}
                      <div className="mb-7" />
                      <Link to={href} className="btn btn-line mt-auto self-start min-h-[3rem]">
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

        <div data-reveal className="mt-14 md:mt-20 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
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
