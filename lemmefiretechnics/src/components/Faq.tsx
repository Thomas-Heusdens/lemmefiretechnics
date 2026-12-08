import { Mail, Plus } from 'lucide-react';
import { FAQ } from '../data/faq';
import { useLocale } from '../lib/locale';
import { WRAP } from './board/board';

/** Questions under the contact form: the title stays in view on the left, the answers open on the right. */
export default function Faq() {
  const { lang } = useLocale();
  const faq = FAQ[lang];

  return (
    <section className="pb-20 md:pb-28" aria-labelledby="faq-title">
      <div className={`${WRAP} grid lg:grid-cols-12 gap-8 lg:gap-12`}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 id="faq-title" className="font-display text-[clamp(2.5rem,5.5vw,4.25rem)] text-ink">
              {faq.title}
            </h2>
            <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-ink-2">{faq.lead}</p>
            <a href="mailto:david.leemans@fire.brussels" className="btn btn-line mt-7">
              <Mail className="w-5 h-5" strokeWidth={2.25} aria-hidden="true" />
              {faq.other}
            </a>
          </div>
        </div>

        <div className="lg:col-span-8 grid gap-3">
          {faq.items.map((item) => (
            <details key={item.q} className="group panel panel-white !rounded-2xl">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 sm:px-7 sm:py-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[1.125rem] sm:text-xl font-semibold leading-snug text-ink [text-wrap:pretty]">{item.q}</h3>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-board text-ink transition-[transform,background-color,color] duration-300 ease-out group-open:rotate-45 group-open:bg-ink group-open:text-white">
                  <Plus className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
                </span>
              </summary>
              <p className="px-5 pb-6 sm:px-7 sm:pb-7 -mt-1 max-w-[68ch] text-[1.0625rem] leading-relaxed text-ink-2">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
