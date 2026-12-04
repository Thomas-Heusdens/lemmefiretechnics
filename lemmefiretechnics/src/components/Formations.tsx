import { forwardRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { localized, useLocale } from '../lib/locale';
import { responsiveImage } from '../lib/images';
import { getAllFormations, getFormationDetail } from '../lib/content';
import { Magnets, SectionHead, WRAP, formationTone, toneClass } from './board/board';

type Column = {
  id: 'civilians' | 'firefighters';
  key: 'civil' | 'pro';
  category: 'civilian' | 'firefighter';
  image: string;
};

// Companies first: the civilian column leads.
const COLUMNS: Column[] = [
  { id: 'civilians', key: 'civil', category: 'civilian', image: '/cours/entreprise.jpeg' },
  { id: 'firefighters', key: 'pro', category: 'firefighter', image: '/st_vl/car_in_truck.jpg' },
];

const Formations = forwardRef<HTMLDivElement>((_props, ref) => {
  const { t } = useTranslation();
  const { lang, to } = useLocale();
  const all = getAllFormations();

  return (
    <section ref={ref} className="py-16 md:py-24 bg-board-deep">
      <div className={WRAP}>
        <SectionHead
          title={`${t('home_formations.title_start')} ${t('home_formations.title_end')}`}
          lead={t('home_formations.subtitle')}
        />

        <div className="mt-10 md:mt-14 grid lg:grid-cols-2 border-t-[3px] border-ink">
          {COLUMNS.map((col, i) => {
            const courses = all
              .filter((f) => f.category === col.category)
              .sort((a, b) => (formationTone(a) === 'yellow' ? 0 : 1) - (formationTone(b) === 'yellow' ? 0 : 1));
            return (
              <div
                key={col.id}
                id={col.id}
                className={`flex flex-col pt-8 pb-4 lg:pb-0 ${
                  i ? 'border-t-[3px] lg:border-t-0 lg:border-l-[3px] border-ink mt-10 lg:mt-0 lg:pl-10' : 'lg:pr-10'
                }`}
              >
                <h3 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] text-ink">{t(`home_formations.${col.key}.title`)}</h3>
                <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2 max-w-[56ch]">
                  {t(`home_formations.${col.key}.desc`)}
                </p>

                <figure className={`print relative mt-8 ${i ? 'rotate-[0.5deg]' : '-rotate-[0.5deg]'}`}>
                  <Magnets />
                  <img
                    {...responsiveImage(col.image, '(min-width: 1024px) 40vw, 92vw')}
                    alt={t(`home_formations.${col.key}.title`)}
                    className="block w-full aspect-[16/9] object-cover"
                    loading="lazy"
                    onContextMenu={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                  />
                </figure>

                {/* The courses of this column, as tags */}
                <ul className="mt-8 flex flex-wrap gap-2.5">
                  {courses.map((f) => (
                    <li key={f.id}>
                      <Link
                        to={to(`/formation/${f.slug}`)}
                        className={`tag ${toneClass[formationTone(f)]} flex flex-col px-3.5 py-2.5`}
                      >
                        <span className="font-display text-[1.15rem]">{localized(f, 'name', lang)}</span>
                        <span className="mt-1 text-[0.8125rem] tnum opacity-90">
                          {t('board.levels', { count: getFormationDetail(f.slug).levels.length })}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <ul className="mt-8 border-t-2 border-ink">
                  {[1, 2, 3, 4].map((n) => (
                    <li key={n} className="py-3 border-b border-ink/25 text-[1.0625rem] text-ink">
                      {t(`home_formations.${col.key}.point_${n}`)}
                    </li>
                  ))}
                </ul>

                <Link
                  to={to(`/formations/${col.category}`)}
                  className="btn btn-ink mt-8 self-start min-h-[3.25rem]"
                >
                  {t(`home_formations.${col.key}.btn`)}
                  <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

Formations.displayName = 'Formations';

export default Formations;
