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
      className={`relative inline-flex h-7 w-12 flex-shrink-0 rounded-full border-2 border-ink transition-colors ${
        checked ? 'bg-fire' : 'bg-white'
      }`}
    >
      <span
        className={`absolute top-[2px] h-[20px] w-[20px] rounded-full transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          checked ? 'translate-x-[22px] bg-white' : 'translate-x-[2px] bg-ink'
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
  const choiceBtn = 'btn btn-ink flex-1 min-h-[2.75rem] px-4 text-base';

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-title"
      data-nosnippet
      className="enter-toast fixed z-[60] bottom-3 left-3 right-3 sm:left-4 sm:right-auto sm:bottom-4 sm:max-w-md bg-white rounded-[1.5rem] shadow-[0_2px_6px_rgba(0,0,0,0.12),0_24px_50px_-18px_rgba(0,0,0,0.5)] p-5 sm:p-6 text-[0.9375rem] text-ink-2 max-h-[85vh] overflow-y-auto"
    >
      <h2 id="cookie-title" className="font-display text-ink text-[1.5rem] mb-2">
        {t('cookies.title')}
      </h2>
      <p className="leading-relaxed">{t('cookies.text')}</p>

      {details && (
        <div className="mt-4 grid gap-2">
          <div className="flex items-start justify-between gap-4 rounded-2xl bg-board px-4 py-3">
            <div>
              <p className="font-semibold text-ink">{t('cookies.necessary_title')}</p>
              <p className="text-sm text-ink-2 mt-1 leading-relaxed">{t('cookies.necessary_text')}</p>
            </div>
            <span className="text-sm text-ink-3 whitespace-nowrap mt-0.5">{t('cookies.always_on')}</span>
          </div>
          <div className="flex items-start justify-between gap-4 rounded-2xl bg-board px-4 py-3">
            <div>
              <p className="font-semibold text-ink">{t('cookies.analytics_title')}</p>
              <p className="text-sm text-ink-2 mt-1 leading-relaxed">{t('cookies.analytics_text')}</p>
            </div>
            <Toggle checked={analytics} onChange={setAnalytics} label={t('cookies.analytics_title')} />
          </div>
          <div className="flex items-start justify-between gap-4 rounded-2xl bg-board px-4 py-3">
            <div>
              <p className="font-semibold text-ink">{t('cookies.ads_title')}</p>
              <p className="text-sm text-ink-2 mt-1 leading-relaxed">{t('cookies.ads_text')}</p>
            </div>
            <Toggle checked={ads} onChange={setAds} label={t('cookies.ads_title')} />
          </div>
          <p className="pt-2 text-sm text-ink-3 leading-relaxed">
            {t('cookies.google_note')}{' '}
            <a
              href="https://policies.google.com/technologies/cookies"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-ink"
            >
              {t('cookies.google_link')}
            </a>
            {' · '}
            <Link to={to('/privacy')} className="underline hover:text-ink">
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
          className="btn btn-line mt-2 w-full min-h-[2.75rem] text-base"
        >
          {t('cookies.save')}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setDetails(true)}
          className="mt-3 text-sm text-ink-2 underline hover:text-ink min-h-[2.75rem]"
        >
          {t('cookies.customize')}
        </button>
      )}
    </div>
  );
}
