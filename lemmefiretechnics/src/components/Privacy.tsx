import { Fragment } from 'react';
import SEO from './SEO';
import { useLocale } from '../lib/locale';
import { privacy } from '../data/privacy';
import { Page, WRAP } from './board/board';

// E-mail and www. addresses in the text become links.
const LINK = /([\w.+-]+@[\w-]+\.[\w.]+\w|www\.[\w-]+\.[\w./-]*\w)/g;
function Linkified({ text }: { text: string }) {
  return (
    <>
      {text.split(LINK).map((part, i) =>
        i % 2 === 0 ? (
          <Fragment key={i}>{part}</Fragment>
        ) : (
          <a
            key={i}
            href={part.includes('@') ? `mailto:${part}` : `https://${part}`}
            {...(part.includes('@') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
            className="font-semibold text-ink underline hover:text-fire break-words"
          >
            {part}
          </a>
        )
      )}
    </>
  );
}

export default function Privacy() {
  const { lang } = useLocale();
  const page = privacy[lang];

  return (
    <Page>
      <SEO title={page.seoTitle} description={page.seoDescription} />
      <article className={WRAP}>
        <div className="max-w-[68ch]">
          <h1 className="font-display text-ink text-[clamp(2.5rem,6vw,4.25rem)]">{page.title}</h1>
          <p className="mt-4 text-sm text-ink-3">{page.updated}</p>
          <p className="mt-8 mb-10 text-lg leading-relaxed text-ink-2">{page.intro}</p>

          {page.sections.map((section) => (
            <section key={section.title} className="panel panel-white mt-5 p-6 sm:p-9">
              <h2 className="font-display text-ink text-[1.75rem] md:text-[2rem]">{section.title}</h2>
              <div className="mt-4 space-y-4 text-[1.0625rem] text-ink-2 leading-relaxed">
                {section.blocks.map((block, i) =>
                  typeof block === 'string' ? (
                    <p key={i}>
                      <Linkified text={block} />
                    </p>
                  ) : (
                    <ul key={i} className="space-y-2">
                      {block.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-[0.5em] w-2 h-2 shrink-0 rounded-full bg-ink" aria-hidden="true" />
                          <span>
                            <Linkified text={item} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  )
                )}
              </div>
            </section>
          ))}
        </div>
      </article>
    </Page>
  );
}
