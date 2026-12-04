import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from './SEO';
import { useLocale } from '../lib/locale';
import Marker from './board/Marker';
import { Page, WRAP } from './board/board';

// Rendered for unknown URLs. The prerender also writes it to dist/404.html,
// which Vercel serves with a real 404 status.
export default function NotFound() {
  const { t } = useTranslation();
  const { to } = useLocale();

  return (
    <Page className="min-h-[70vh] flex items-center">
      <SEO title={t('not_found.title')} description={t('not_found.text')} noindex />
      <div className={`${WRAP} w-full`}>
        <p className="relative inline-block font-display tnum text-ink text-[clamp(6rem,20vw,11rem)]" aria-hidden="true">
          404
          <Marker shape="loop" width={4} className="absolute -left-[8%] -top-[6%] w-[116%] h-[112%]" />
        </p>
        <h1 className="mt-8 font-display text-ink text-[clamp(2.25rem,5vw,3.5rem)]">{t('not_found.title')}</h1>
        <p className="mt-4 text-lg text-ink-2">{t('not_found.text')}</p>
        <Link to={to('/')} className="btn btn-fire mt-8 min-h-[3.5rem] px-7 text-lg">
          {t('not_found.back')}
        </Link>
      </div>
    </Page>
  );
}
