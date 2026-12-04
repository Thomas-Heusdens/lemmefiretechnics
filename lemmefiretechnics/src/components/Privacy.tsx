import { Fragment } from 'react';
import SEO from './SEO';
import { useLocale } from '../lib/locale';
import { privacy } from '../data/privacy';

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
            className="text-red-400 underline hover:text-red-300 break-words"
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
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-32 pb-20">
      <SEO title={page.seoTitle} description={page.seoDescription} />
      <article className="max-w-3xl mx-auto px-6">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">{page.title}</h1>
        <p className="text-sm text-gray-500 mb-8">{page.updated}</p>
        <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-10">{page.intro}</p>

        {page.sections.map((section) => (
          <section key={section.title} className="mb-10">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <span className="w-1.5 h-6 bg-red-600 rounded-full shrink-0"></span>
              {section.title}
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              {section.blocks.map((block, i) =>
                typeof block === 'string' ? (
                  <p key={i}>
                    <Linkified text={block} />
                  </p>
                ) : (
                  <ul key={i} className="list-disc pl-6 space-y-1.5 marker:text-red-500">
                    {block.map((item) => (
                      <li key={item}>
                        <Linkified text={item} />
                      </li>
                    ))}
                  </ul>
                )
              )}
            </div>
          </section>
        ))}
      </article>
    </div>
  );
}
