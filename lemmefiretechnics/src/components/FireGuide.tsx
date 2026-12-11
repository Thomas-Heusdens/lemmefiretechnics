import { ArrowRight, ExternalLink } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { GUIDE, OFFICIAL_URL } from '../data/guide';
import { useLocale } from '../lib/locale';
import SEO, { SITE_URL } from './SEO';
import { Page, WRAP } from './board/board';

// Guide: the employer's fire-fighting obligations in Belgium, and the course that meets them.
export default function FireGuide() {
  const { lang, to } = useLocale();
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const g = GUIDE[lang];

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.h1,
    description: g.seoDescription,
    inLanguage: lang,
    url: `${SITE_URL}${pathname}`,
    dateModified: '2026-12-08',
    author: {
      '@type': 'Person',
      name: 'David Leemans',
      jobTitle: lang === 'nl' ? 'Sergeant brandweer' : lang === 'en' ? 'Fire sergeant' : 'Sergent pompier',
      worksFor: { '@id': `${SITE_URL}/#org` },
    },
    publisher: { '@id': `${SITE_URL}/#org` },
    about: lang === 'nl' ? 'Brandpreventie op de arbeidsplaats in België' : lang === 'en' ? 'Workplace fire safety in Belgium' : 'Prévention incendie sur les lieux de travail en Belgique',
  };

  return (
    <Page>
      <SEO title={g.seoTitle} description={g.seoDescription} type="article" />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      </Helmet>
      <div className={WRAP}>
        <header className="max-w-[60rem]">
          <h1 className="font-display text-ink text-[clamp(2.5rem,6vw,4.75rem)]">{g.h1}</h1>
          <p className="mt-4 text-sm text-ink-3">{g.updated} · David Leemans</p>
          <p className="mt-7 max-w-[64ch] text-lg md:text-xl leading-relaxed text-ink-2">{g.intro}</p>
        </header>

        <div className="mt-12 md:mt-16 grid lg:grid-cols-12 gap-5 lg:gap-6 items-start">
          <div data-reveal-stagger className="lg:col-span-8 grid gap-5">
            {g.sections.map((s) => (
              <section key={s.h2} className="panel panel-white p-6 sm:p-9">
                <h2 className="font-display text-ink text-[clamp(1.75rem,3vw,2.4rem)]">{s.h2}</h2>
                <div className="mt-4 space-y-4 text-[1.0625rem] leading-relaxed text-ink-2 max-w-[66ch]">
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {s.list && (
                    <ul className="grid gap-2">
                      {s.list.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-[0.5em] w-2 h-2 shrink-0 rounded-full bg-ink" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}

            <p className="px-1 text-sm leading-relaxed text-ink-3 max-w-[66ch]">
              {g.disclaimer}{' '}
              <a
                href={OFFICIAL_URL[lang]}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline text-ink-2 hover:text-ink"
              >
                {g.official}
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </p>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <div data-reveal className="panel panel-yellow p-6 sm:p-8">
              <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)]">{g.helpTitle}</h2>
              <div className="mt-4 space-y-3 leading-relaxed text-ink-2">
                {g.help.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-7 flex flex-col gap-2.5">
                <Link to={to('/contact')} className="btn btn-fire">
                  {t('hero.cta_contact')}
                  <ArrowRight className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
                </Link>
                <Link to={to('/formation/equipier-premiere-intervention')} className="btn btn-ink">
                  {g.courseLink}
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </Page>
  );
}
