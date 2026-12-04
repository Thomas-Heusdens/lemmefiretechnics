import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import BrevetsModal from './BrevetsModal';
import { responsiveImage } from '../lib/images';
import { Magnets, SectionHead, WRAP, Underlined } from './board/board';

// Prints pinned in the China block: [image, rotation].
const CHINA_PRINTS: [string, string][] = [
  ['/chine/cours_3.jpeg', '-rotate-[1.2deg]'],
  ['/chine/group_photo_4.jpeg', 'rotate-[0.9deg] sm:translate-y-6'],
  ['/chine/voiture_3.jpeg', 'rotate-[0.7deg]'],
  ['/chine/cours_2.jpeg', '-rotate-[1deg] sm:translate-y-6'],
];

export default function WhatWeDo() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useTranslation();

  // Three columns of the board, divided by tape.
  const columns = [
    { title: t('what_we_do.card_expertise_title'), body: <>{t('what_we_do.card_expertise_text')}</> },
    {
      title: t('what_we_do.card_qualification_title'),
      body: (
        <>
          {t('what_we_do.card_qualification_text_1')}{' '}
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="font-semibold text-ink underline decoration-2 underline-offset-[0.2em] hover:text-fire"
          >
            {t('what_we_do.card_qualification_link')}
          </button>{' '}
          {t('what_we_do.card_qualification_text_2')}
        </>
      ),
    },
    { title: t('what_we_do.card_specialization_title'), body: <>{t('what_we_do.card_specialization_text')}</> },
  ];

  return (
    <section className="pt-4 pb-16 md:pt-6 md:pb-24">
      <div className={WRAP}>
        <div className="rule mb-12 md:mb-16" />
        <SectionHead title={`${t('what_we_do.title_start')} ${t('what_we_do.title_end')}`} lead={t('what_we_do.intro')} />

        <div className="mt-10 md:mt-14 grid md:grid-cols-3 border-y-[3px] border-ink">
          {columns.map((c, i) => (
            <div
              key={i}
              className={`py-7 md:py-9 md:px-8 ${i ? 'border-t-[3px] md:border-t-0 md:border-l-[3px] border-ink' : 'md:pl-0'} ${
                i === columns.length - 1 ? 'md:pr-0' : ''
              }`}
            >
              <h3 className="font-display text-[1.75rem] md:text-[2rem] text-ink">{c.title}</h3>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-ink-2">{c.body}</p>
            </div>
          ))}
        </div>

        {/* CHINA */}
        <div className="mt-16 md:mt-24 grid lg:grid-cols-12 gap-x-12 gap-y-12 items-start">
          <div className="lg:col-span-5">
            <h3 className="font-display text-[clamp(2rem,4vw,3rem)] text-ink">
              {t('what_we_do.china_title_prefix')}{' '}
              <Underlined text={t('what_we_do.china_title_suffix')} width={4} />
            </h3>
            <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-ink-2">
              <p>{t('what_we_do.china_text_1')}</p>
              <p>{t('what_we_do.china_text_2')}</p>
            </div>

            {/* A note pinned to the board */}
            <div className="relative mt-9 bg-white px-6 pt-7 pb-6 rotate-[-0.6deg] shadow-[0_1px_2px_rgba(0,0,0,0.16),0_12px_24px_-12px_rgba(0,0,0,0.3)]">
              <Magnets single />
              <h4 className="font-display text-[1.4rem] text-ink">{t('what_we_do.china_card_title')}</h4>
              <p className="mt-2.5 leading-relaxed text-ink-2">{t('what_we_do.china_card_text')}</p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-5 sm:gap-7 pt-2">
            {CHINA_PRINTS.map(([src, tilt], i) => (
              <figure key={src} className={`print relative ${tilt}`}>
                <Magnets single />
                <img
                  {...responsiveImage(src, '(min-width: 1024px) 28vw, 46vw')}
                  alt={`${t('what_we_do.china_title_suffix')} (${i + 1})`}
                  className="block w-full aspect-[4/3] object-cover"
                  loading="lazy"
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                />
              </figure>
            ))}
          </div>
        </div>
      </div>

      <BrevetsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
