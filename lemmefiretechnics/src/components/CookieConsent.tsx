import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useLocale } from '../lib/locale';
import { OPEN_CONSENT_EVENT, readConsent, saveConsent } from '../lib/consent';

// Cookie banner. Rules it follows (GDPR, Belgian Data Protection Authority):
// - nothing non-essential runs before a choice (see index.html);
// - "Refuse" is as visible and as easy as "Accept", and the site works the same either way;
// - one switch per purpose, none pre-ticked;
// - the footer "Cookies" link reopens it, so consent is as easy to withdraw as to give.
// Rendered only in the browser (after hydration): crawlers and the prerendered HTML never see it.

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 flex-shrink-0 rounded-full border transition-colors ${
        checked ? 'bg-red-600 border-red-500' : 'bg-gray-700 border-gray-600'
      }`}
    >
      <span
        className={`absolute top-0.5 h-[18px] w-[18px] rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-[22px]' : 'translate-x-0.5'
        }`}
      />
    </button>
  );
}

export default function CookieConsent() {
  const { t } = useTranslation();
  const { to } = useLocale();
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [ads, setAds] = useState(false);

  useEffect(() => {
    if (!readConsent()) setOpen(true);
    const reopen = () => {
      const c = readConsent();
      setAnalytics(c?.analytics ?? false);
      setAds(c?.ads ?? false);
      setDetails(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!open) return null;

  const decide = (a: boolean, d: boolean) => {
    saveConsent(a, d);
    setOpen(false);
    setDetails(false);
  };

  // Both main buttons share one style: refusing must not look like the lesser option.
  const choiceBtn =
    'flex-1 px-4 py-2.5 rounded-lg text-sm font-semibold bg-white text-gray-900 hover:bg-gray-200 transition-colors';

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-title"
      data-nosnippet
      className="fixed z-[60] bottom-3 left-3 right-3 sm:left-4 sm:right-auto sm:bottom-4 sm:max-w-md bg-gray-950/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/60 p-5 text-sm text-gray-300 max-h-[85vh] overflow-y-auto"
    >
      <h2 id="cookie-title" className="text-white font-bold text-base mb-2">
        {t('cookies.title')}
      </h2>
      <p className="leading-relaxed">{t('cookies.text')}</p>

      {details && (
        <div className="mt-4 space-y-3">
          <div className="flex items-start justify-between gap-4 p-3 rounded-xl bg-white/5 border border-white/5">
            <div>
              <p className="text-white font-semibold">{t('cookies.necessary_title')}</p>
              <p className="text-xs text-gray-400 mt-1 leading-relaxed">{t('cookies.necessary_text')}</p>
            </div>
            <span className="text-xs text-gray-500 whitespace-nowrap mt-0.5">{t('cookies.always_on')}</span>
          </div>
          <div className="flex items-start justify-between gap-4 p-3 rounded-xl bg-white/5 border border-white/5">
            <div>
              <p className="text-white font-semibold">{t('cookies.analytics_title')}</p>
              <p className="text-xs text-gray-400 mt-1 leading-relaxed">{t('cookies.analytics_text')}</p>
            </div>
            <Toggle checked={analytics} onChange={setAnalytics} label={t('cookies.analytics_title')} />
          </div>
          <div className="flex items-start justify-between gap-4 p-3 rounded-xl bg-white/5 border border-white/5">
            <div>
              <p className="text-white font-semibold">{t('cookies.ads_title')}</p>
              <p className="text-xs text-gray-400 mt-1 leading-relaxed">{t('cookies.ads_text')}</p>
            </div>
            <Toggle checked={ads} onChange={setAds} label={t('cookies.ads_title')} />
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            {t('cookies.google_note')}{' '}
            <a
              href="https://policies.google.com/technologies/cookies"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-gray-300"
            >
              {t('cookies.google_link')}
            </a>
            {' · '}
            <Link to={to('/privacy')} className="underline hover:text-gray-300">
              {t('privacy.link')}
            </Link>
          </p>
        </div>
      )}

      <div className="mt-4 flex gap-2">
        <button type="button" className={choiceBtn} onClick={() => decide(false, false)}>
          {t('cookies.refuse')}
        </button>
        <button type="button" className={choiceBtn} onClick={() => decide(true, true)}>
          {t('cookies.accept')}
        </button>
      </div>
      {details ? (
        <button
          type="button"
          onClick={() => decide(analytics, ads)}
          className="mt-2 w-full px-4 py-2.5 rounded-lg text-sm font-semibold border border-white/20 text-white hover:bg-white/10 transition-colors"
        >
          {t('cookies.save')}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setDetails(true)}
          className="mt-3 text-xs text-gray-400 underline hover:text-white"
        >
          {t('cookies.customize')}
        </button>
      )}
    </div>
  );
}
