import { forwardRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { localized, useLocale } from '../lib/locale';
import { responsiveImage } from '../lib/images';
import { getAllFormations, getFormationDetail } from '../lib/content';
import { SectionHead, WRAP, formationTone, toneClass } from './board/board';

type Column = {
  id: 'civilians' | 'firefighters';
  key: 'civil' | 'pro';
  category: 'civilian' | 'firefighter';
  image: string;
  dark: boolean;
};

// Companies first: the civilian panel leads. Civil = white panel, firefighters = black panel.
const COLUMNS: Column[] = [
  { id: 'civilians', key: 'civil', category: 'civilian', image: '/cours/entreprise.jpeg', dark: false },
  { id: 'firefighters', key: 'pro', category: 'firefighter', image: '/st_vl/car_in_truck.jpg', dark: true },
];

const Formations = forwardRef<HTMLDivElement>((_props, ref) => {
  const { t } = useTranslation();
  const { lang, to } = useLocale();
  const all = getAllFormations();

  return (
    <section ref={ref} className="py-20 md:py-28 bg-board-deep">
      <div className={WRAP}>
        <SectionHead
          title={`${t('home_formations.title_start')} ${t('home_formations.title_end')}`}
          lead={t('home_formations.subtitle')}
        />

        <div data-reveal-stagger className="mt-10 md:mt-14 grid lg:grid-cols-2 gap-5 lg:gap-6">
          {COLUMNS.map((col) => {
            const courses = all
              .filter((f) => f.category === col.category)
              .sort((a, b) => (formationTone(a) === 'yellow' ? 0 : 1) - (formationTone(b) === 'yellow' ? 0 : 1));
            return (
              <article
                key={col.id}
                id={col.id}
                className={`panel flex flex-col ${col.dark ? 'panel-ink' : 'panel-white'}`}
              >
                {/* Photo with the title on it */}
                <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden">
                  <img
                    {...responsiveImage(col.image, '(min-width: 1024px) 48vw, 100vw')}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                    onContextMenu={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" aria-hidden="true" />
                  <h3 className="absolute left-6 right-6 bottom-5 sm:left-9 sm:bottom-7 font-display text-white text-[clamp(2.4rem,5vw,3.75rem)]">
                    {t(`home_formations.${col.key}.title`)}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-9">
                  <p className={`text-[1.0625rem] leading-relaxed ${col.dark ? 'text-white/80' : 'text-ink-2'}`}>
                    {t(`home_formations.${col.key}.desc`)}
                  </p>

                  {/* Topics */}
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {[1, 2, 3, 4].map((n) => (
                      <li key={n} className={`chip ${col.dark ? 'bg-white/10 text-white' : 'bg-board text-ink'}`}>
                        {t(`home_formations.${col.key}.point_${n}`)}
                      </li>
                    ))}
                  </ul>

                  {/* The courses, each one a link */}
                  <ul className="mt-8 grid gap-2.5">
                    {courses.map((f) => {
                      const tone = formationTone(f);
                      // On the black panel, the black course tags turn white.
                      const tagClass = col.dark && tone === 'ink' ? 'tag-white' : toneClass[tone];
                      return (
                        <li key={f.id}>
                          <Link
                            to={to(`/formation/${f.slug}`)}
                            className={`tag ${tagClass} group flex items-center justify-between gap-4 rounded-2xl px-5 py-4`}
                          >
                            <span>
                              <span className="block font-display text-[1.5rem]">{localized(f, 'name', lang)}</span>
                              <span className="mt-1 block text-[0.8125rem] tnum opacity-85">
                                {t('board.levels', { count: getFormationDetail(f.slug).levels.length })}
                              </span>
                            </span>
                            <ArrowUpRight
                              className="w-6 h-6 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              strokeWidth={2.5}
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>

                  <Link
                    to={to(`/formations/${col.category}`)}
                    className={`btn mt-8 self-start ${col.dark ? 'btn-white' : 'btn-ink'}`}
                  >
                    {t(`home_formations.${col.key}.btn`)}
                    <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
});

Formations.displayName = 'Formations';

export default Formations;
