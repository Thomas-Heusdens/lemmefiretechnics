import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BadgeCheck } from 'lucide-react';
import BrevetsModal from './BrevetsModal';
import { responsiveImage } from '../lib/images';
import { SectionHead, WRAP, Underlined } from './board/board';

// China photos. Desktop: one large photo and two small ones. Phone: a row you swipe through.
const CHINA_BIG = '/david/david_chine.jpeg';
const CHINA_SMALL = ['/chine/voiture_3.jpeg', '/chine/group_photo_4.jpeg'];
const CHINA_ROW = [CHINA_BIG, '/chine/voiture_3.jpeg', '/chine/cours_3.jpeg', '/chine/group_photo_4.jpeg', '/chine/cours_2.jpeg'];

const noSave = {
  onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  onDragStart: (e: React.DragEvent) => e.preventDefault(),
};

export default function WhatWeDo() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useTranslation();
  const chinaAlt = (i: number) => `${t('what_we_do.china_title_suffix')} (${i + 1})`;

  return (
    <section className="pt-14 pb-20 md:pt-20 md:pb-28">
      <div className={WRAP}>
        <SectionHead title={`${t('what_we_do.title_start')} ${t('what_we_do.title_end')}`} lead={t('what_we_do.intro')} />

        {/* Bento: David on the left, three blocks of colour on the right */}
        <div className="mt-10 md:mt-14 grid gap-4 md:gap-5 md:grid-cols-2 lg:grid-cols-12">
          <figure className="panel relative md:col-span-2 lg:col-span-5 lg:row-span-2 min-h-[22rem] bg-ink">
            <img
              {...responsiveImage('/david/david_spa.jpeg', '(min-width: 1024px) 40vw, 100vw')}
              alt={t('hero.photo_alt')}
              className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
              loading="lazy"
              {...noSave}
            />
            <figcaption className="absolute left-4 bottom-4 sm:left-5 sm:bottom-5">
              <span className="chip bg-white text-ink shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)]">David Leemans</span>
            </figcaption>
          </figure>

          <div className="panel panel-ink md:col-span-2 lg:col-span-7 p-7 sm:p-9 lg:p-11">
            <h3 className="font-display text-[clamp(2rem,3.6vw,3rem)] max-w-[16ch]">{t('what_we_do.card_expertise_title')}</h3>
            <p className="mt-5 max-w-[60ch] text-[1.0625rem] leading-relaxed text-white/80">{t('what_we_do.card_expertise_text')}</p>
          </div>

          <div className="panel panel-yellow lg:col-span-4 p-7 sm:p-9 flex flex-col">
            <h3 className="font-display text-[clamp(1.75rem,2.3vw,2.25rem)]">{t('what_we_do.card_qualification_title')}</h3>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2">
              {t('what_we_do.card_qualification_text_1')} {t('what_we_do.card_qualification_link')}{' '}
              {t('what_we_do.card_qualification_text_2')}
            </p>
            <button type="button" onClick={() => setIsModalOpen(true)} className="btn btn-ink mt-7 self-start">
              <BadgeCheck className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
              {t('hero.stat_brevets')}
            </button>
          </div>

          <div className="panel panel-green lg:col-span-3 p-7 sm:p-9 lg:p-8">
            <h3 className="font-display text-[clamp(1.75rem,2.3vw,2.25rem)]">{t('what_we_do.card_specialization_title')}</h3>
            <p className="mt-4 text-[1.0625rem] leading-relaxed text-white/85">{t('what_we_do.card_specialization_text')}</p>
          </div>
        </div>

        {/* China */}
        <div className="panel panel-ink mt-4 md:mt-5 grid lg:grid-cols-12 gap-10 lg:gap-12 p-7 sm:p-10 lg:p-14">
          <div className="lg:col-span-5 flex flex-col">
            <h3 className="font-display text-[clamp(2.2rem,4.4vw,3.5rem)]">
              {t('what_we_do.china_title_prefix')} <Underlined text={t('what_we_do.china_title_suffix')} width={4} />
            </h3>
            <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-white/80">
              <p>{t('what_we_do.china_text_1')}</p>
              <p>{t('what_we_do.china_text_2')}</p>
            </div>
            <div className="mt-8 rounded-2xl bg-tag-yellow text-ink px-6 py-5 -rotate-1 self-start max-w-md shadow-[0_18px_30px_-18px_rgba(0,0,0,0.8)]">
              <h4 className="font-display text-[1.45rem]">{t('what_we_do.china_card_title')}</h4>
              <p className="mt-2 leading-relaxed text-ink-2">{t('what_we_do.china_card_text')}</p>
            </div>
          </div>

          {/* Desktop mosaic */}
          <div className="hidden lg:grid lg:col-span-7 grid-cols-3 grid-rows-2 gap-4 min-h-[30rem]">
            <img
              {...responsiveImage(CHINA_BIG, '38vw')}
              alt={chinaAlt(0)}
              className="col-span-2 row-span-2 h-full w-full object-cover rounded-2xl"
              loading="lazy"
              {...noSave}
            />
            {CHINA_SMALL.map((src, i) => (
              <img
                key={src}
                {...responsiveImage(src, '19vw')}
                alt={chinaAlt(i + 1)}
                className="h-full w-full object-cover rounded-2xl"
                loading="lazy"
                {...noSave}
              />
            ))}
          </div>

          {/* Phone and tablet: swipe through */}
          <ul
            className="lg:hidden -mx-7 sm:-mx-10 px-7 sm:px-10 flex gap-3 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label={t('what_we_do.china_title_suffix')}
          >
            {CHINA_ROW.map((src, i) => (
              <li key={src} className="snap-start shrink-0 w-[78%] sm:w-[46%]">
                <img
                  {...responsiveImage(src, '(min-width: 640px) 46vw, 78vw')}
                  alt={chinaAlt(i)}
                  className="block w-full aspect-[4/5] object-cover rounded-2xl"
                  loading="lazy"
                  {...noSave}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <BrevetsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
