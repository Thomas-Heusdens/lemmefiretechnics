import { ArrowRight, Mail, Plus } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FAQ } from '../data/faq';
import { FACTS } from '../data/facts';
import { useLocale } from '../lib/locale';
import { WRAP } from './board/board';
import { track } from '../lib/analytics';

/** Questions under the contact form: the title stays in view on the left, the answers open on the right. */
export default function Faq() {
  const { lang, path, to } = useLocale();
  const faq = FAQ[lang];
  const facts = FACTS[lang];

  // FAQPage markup on the home page only (/contact and /formations render the same section).
  // Google no longer shows FAQ snippets, but search and AI tools still read the questions.
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <section className="pb-20 md:pb-28" aria-labelledby="faq-title">
      {path === '/' && (
        <Helmet>
          <script type="application/ld+json">{JSON.stringify(schema)}</script>
        </Helmet>
      )}
      <div className={`${WRAP} grid lg:grid-cols-12 gap-8 lg:gap-12`}>
        <div data-reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 id="faq-title" className="font-display text-[clamp(2.5rem,5.5vw,4.25rem)] text-ink">
              {faq.title}
            </h2>
            <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-ink-2">{faq.lead}</p>
            <a href="mailto:david.leemans@fire.brussels" className="btn btn-line mt-7">
              <Mail className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
              {faq.other}
            </a>

            {/* Key facts, easy to quote */}
            <div className="panel panel-ink mt-8 p-5 sm:p-6">
              <h3 className="font-display text-[1.5rem] text-tag-yellow">{facts.title}</h3>
              <dl className="mt-3 grid gap-2.5 text-[0.9375rem]">
                {facts.rows.map(([k, v]) => (
                  <div key={k}>
                    <dt className="label text-white/60 !mb-0.5">{k}</dt>
                    <dd className="leading-snug text-white">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div data-reveal-stagger className="lg:col-span-8 grid gap-3">
          {faq.items.map((item) => (
            <details
              key={item.q}
              className="group panel panel-white !rounded-2xl"
              onToggle={(e) => e.currentTarget.open && track('faq_open', { question: item.q.slice(0, 100), lang })}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 sm:px-7 sm:py-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[1.125rem] sm:text-xl font-semibold leading-snug text-ink [text-wrap:pretty]">{item.q}</h3>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-board text-ink transition-[transform,background-color,color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-open:rotate-45 group-open:bg-ink group-open:text-white">
                  <Plus className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
                </span>
              </summary>
              <div className="faq-answer px-5 pb-6 sm:px-7 sm:pb-7 -mt-1 max-w-[68ch]">
                <p className="text-[1.0625rem] leading-relaxed text-ink-2">{item.a}</p>
                {item.guide && (
                  <Link
                    to={to('/fire-safety-guide')}
                    className="mt-3 inline-flex items-center gap-1.5 font-semibold text-ink underline decoration-2 hover:text-fire"
                  >
                    {faq.guideLink}
                    <ArrowRight className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
