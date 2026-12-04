import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from './SEO';
import { useLocale } from '../lib/locale';

// Rendered for unknown URLs. The prerender also writes it to dist/404.html,
// which Vercel serves with a real 404 status.
export default function NotFound() {
  const { t } = useTranslation();
  const { to } = useLocale();

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-32 pb-20 flex items-center justify-center px-6">
      <SEO title={t('not_found.title')} description={t('not_found.text')} noindex />
      <div className="text-center max-w-xl">
        <p className="text-red-500 font-bold text-6xl mb-4">404</p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{t('not_found.title')}</h1>
        <p className="text-gray-400 mb-8">{t('not_found.text')}</p>
        <Link
          to={to('/')}
          className="inline-block px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-semibold rounded-lg transition-all duration-300"
        >
          {t('not_found.back')}
        </Link>
      </div>
    </div>
  );
}
