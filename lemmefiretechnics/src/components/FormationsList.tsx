import { useState } from 'react';
import { ArrowLeft, ArrowRight, BadgeCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getFormationDetail, getFormationsList } from '../lib/content';
import { localized, useLocale } from '../lib/locale';
import { responsiveImage } from '../lib/images';
import SEO from './SEO';
import BrevetsModal from './BrevetsModal';
import { Page, WRAP, formationTone, toneClass, Underlined } from './board/board';

interface FormationsListProps {
  category: 'civilian' | 'firefighter';
  onBack: () => void;
}

// One category of courses, posted on the board: a row per course with its levels as tags.
export default function FormationsList({ category }: FormationsListProps) {
  const { formations, brevets } = getFormationsList(category);
  const { lang, to } = useLocale();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useTranslation();
  const seoKey = category === 'firefighter' ? 'pro' : 'civil';

  // The fire team (EPI) first for companies.
  const list = [...formations].sort(
    (a, b) => (formationTone(a) === 'yellow' ? 0 : 1) - (formationTone(b) === 'yellow' ? 0 : 1)
  );

  return (
    <Page>
      <SEO title={t(`seo.formations_list.${seoKey}.title`)} description={t(`seo.formations_list.${seoKey}.description`)} />
      <div className={WRAP}>
        <Link to={to('/')} className="inline-flex items-center gap-2 font-display text-[1.0625rem] text-ink-2 hover:text-ink">
          <ArrowLeft className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
          {t('formations_list.back_home')}
        </Link>

        <h1 className="mt-8 font-display text-ink text-[clamp(2.6rem,6.4vw,5rem)] max-w-[16ch]">
          {t(`formations_list.h1_${category}_start`)}{' '}
          <Underlined text={t(`formations_list.h1_${category}_end`)} width={5} />
        </h1>
        <p className="mt-8 text-lg md:text-xl leading-relaxed text-ink-2 max-w-[56ch]">
          {category === 'civilian' ? t('formations_list.desc_civilian') : t('formations_list.desc_firefighter')}
        </p>

        {list.length > 0 ? (
          <div data-reveal-stagger className="mt-12 md:mt-16 grid gap-5 md:gap-6">
            {list.map((formation, i) => {
              const name = localized(formation, 'name', lang) as string;
              const levels = getFormationDetail(formation.slug).levels;
              const brevet = formation.brevet_id ? brevets[formation.brevet_id] : undefined;
              const tone = formationTone(formation);
              return (
                <article
                  key={formation.id}
                  className="panel panel-white grid md:grid-cols-12"
                >
                  <figure className="relative md:col-span-5 lg:col-span-4 aspect-[4/3] md:aspect-auto md:min-h-[20rem] overflow-hidden">
                    <img
                      {...responsiveImage(formation.image_url, '(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 92vw')}
                      alt={name}
                      className="absolute inset-0 h-full w-full object-cover"
                      loading={i ? 'lazy' : undefined}
                      onContextMenu={(e) => e.preventDefault()}
                      onDragStart={(e) => e.preventDefault()}
                    />
                  </figure>

                  <div className="md:col-span-7 lg:col-span-8 p-6 sm:p-9 lg:p-11">
                    <h2 className="font-display text-ink text-[clamp(2rem,3.8vw,3rem)]">
                      <Link to={to(`/formation/${formation.slug}`)} className="hover:underline decoration-[3px]">
                        {name}
                      </Link>
                    </h2>
                    <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2 max-w-[60ch]">
                      {localized(formation, 'description', lang)}
                    </p>

                    {levels.length > 0 && (
                      <ul className="mt-7 flex flex-wrap gap-2.5">
                        {levels.map((level) => (
                          <li key={level.id}>
                            <Link
                              to={to(`/formation/${formation.slug}/level/${level.display_order}`)}
                              className={`tag ${toneClass[tone]} flex flex-col rounded-xl px-4 py-3 max-w-[19rem]`}
                            >
                              <span className="font-display text-[1.0625rem]">{localized(level, 'name', lang)}</span>
                              <span className="mt-1 text-[0.8125rem] tnum opacity-90">{localized(level, 'duration', lang)}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}

                    {brevet && (
                      <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="mt-7 flex items-start gap-3 rounded-2xl bg-board px-4 py-3.5 text-left group hover:bg-board-deep transition-colors"
                      >
                        <BadgeCheck className="w-6 h-6 shrink-0 text-ink" strokeWidth={2.5} aria-hidden="true" />
                        <span>
                          <span className="block label mb-0.5 text-ink-2">{t('formations_list.brevet_required')}</span>
                          <span className="block font-semibold text-ink underline decoration-2 underline-offset-[0.2em] group-hover:text-fire">
                            {localized(brevet, 'name', lang)}
                          </span>
                        </span>
                      </button>
                    )}

                    <Link to={to(`/formation/${formation.slug}`)} className="btn btn-ink mt-8 min-h-[3.25rem] flex w-full sm:inline-flex sm:w-auto">
                      {t('formations_list.see_details')}
                      <ArrowRight className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div data-reveal className="panel panel-white mt-12 p-8 sm:p-12">
            <p className="text-lg text-ink-2">{t('formations_list.no_formations')}</p>
            <Link to={to('/')} className="btn btn-line mt-6">
              {t('formations_list.back_home')}
            </Link>
          </div>
        )}

        <div data-reveal className="mt-14 md:mt-20 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
          <Link to={to('/contact')} className="btn btn-fire min-h-[3.5rem] px-7 text-lg self-start">
            {t('hero.cta_contact')}
            <ArrowRight className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
          </Link>
          <p className="text-ink-2 max-w-[48ch]">{t('contact.subtitle')}</p>
        </div>
      </div>
      <BrevetsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </Page>
  );
}
