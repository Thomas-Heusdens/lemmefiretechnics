import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLocale } from '../lib/locale';
import { responsiveImage } from '../lib/images';
import BrevetsModal from './BrevetsModal';
import Marker from './board/Marker';
import { Magnets, WRAP, Underlined } from './board/board';

// First view of the home page: the top of the duty board. Headline and the contact action on the
// left; David's photo pinned on the right with his crew tag.
export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useTranslation();
  const { to } = useLocale();

  return (
    <section className="relative pt-24 md:pt-32">
      <div className={`${WRAP} grid lg:grid-cols-12 gap-x-12 gap-y-10 pb-14 md:pb-20`}>
        {/* LEFT: the offer */}
        <div className="lg:col-span-7 lg:pt-6">
          <h1 className="font-display text-ink text-[clamp(2.9rem,7.4vw,5.9rem)]">
            <span className="block">{t('hero.title_start')}</span>{' '}
            <Underlined text={t('hero.title_end')} width={5} />
          </h1>

          <p className="mt-8 md:mt-10 text-lg md:text-xl leading-relaxed text-ink-2 max-w-[48ch]">
            {t('hero.description')}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link to={to('/contact')} className="btn btn-fire text-lg min-h-[3.5rem] px-7">
              {t('hero.cta_contact')}
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </Link>
            <Link to={to('/formations')} className="btn btn-line text-lg min-h-[3.5rem] px-7">
              {t('hero.cta_formations')}
            </Link>
          </div>

          <p className="mt-4 ml-2 flex items-start gap-2 text-fire font-display text-[1.35rem] leading-tight -rotate-1 origin-left">
            <Marker shape="arrow" width={3} className="w-12 h-8 shrink-0 -mt-1" />
            <span className="pt-2">{t('hero.note')}</span>
          </p>
        </div>

        {/* RIGHT: pinned photo and crew tag */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-[26rem] lg:max-w-none">
            <figure className="print relative rotate-[0.6deg]">
              <Magnets />
              <img
                {...responsiveImage('/david/david_main.jpeg', '(min-width: 1024px) 34vw, (min-width: 480px) 26rem, 92vw')}
                {...{ fetchpriority: 'high' }}
                alt={t('hero.photo_alt')}
                width={1067}
                height={1600}
                className="block w-full aspect-[4/5] object-cover object-[50%_25%]"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
              />
            </figure>

            {/* Crew tag */}
            <div className="tag tag-white !rounded-[1.35rem] relative -mt-14 ml-4 mr-6 sm:-ml-6 sm:mr-10 -rotate-[0.8deg] p-4 sm:p-5">
              <p className="font-display text-[1.9rem]">David Leemans</p>
              <p className="mt-1.5 text-[0.95rem] leading-snug text-ink-2">{t('hero.badge')}</p>
              <dl className="mt-4 grid grid-cols-3 gap-2">
                <div className="flex flex-col-reverse rounded-xl bg-board px-3 py-2.5">
                  <dt className="text-[0.8125rem] text-ink-2">{t('hero.stat_experience')}</dt>
                  <dd className="font-display tnum text-[2rem]">20+</dd>
                </div>
                <div className="flex flex-col-reverse rounded-xl bg-board px-3 py-2.5">
                  <dt className="text-[0.8125rem] text-ink-2">{t('hero.stat_students')}</dt>
                  <dd className="font-display tnum text-[2rem]">500+</dd>
                </div>
                <div className="flex flex-col-reverse rounded-xl bg-board px-3 py-2.5">
                  <dt className="text-[0.8125rem]">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(true)}
                      className="text-ink underline decoration-2 underline-offset-[0.2em] hover:text-fire"
                    >
                      {t('hero.stat_brevets')}
                    </button>
                  </dt>
                  <dd className="font-display tnum text-[2rem]">10+</dd>
                </div>
              </dl>
            </div>
          </div>

        </div>
      </div>
      <BrevetsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
