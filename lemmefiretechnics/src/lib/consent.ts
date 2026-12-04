// Cookie consent (GDPR / Belgian DPA). Nothing from Google loads before the visitor
// agrees: the inline script in index.html only applies a choice saved earlier, and
// this module saves new choices. Keep the key and format in sync with index.html.

export interface Consent {
  v: 1;
  /** Google Analytics: visit statistics. */
  analytics: boolean;
  /** Google Ads measurement: did an ad lead to a contact request. */
  ads: boolean;
  /** When the choice was made (ms). Asked again after CONSENT_MAX_AGE. */
  at: number;
}

const KEY = 'lft_consent';
export const CONSENT_MAX_AGE = 182 * 864e5; // ~6 months
/** Fired on window to reopen the banner (footer "Cookies" link). */
export const OPEN_CONSENT_EVENT = 'lft:open-consent';

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    gtag?: Gtag;
    lftLoadAnalytics?: () => void;
  }
}

export function readConsent(): Consent | null {
  try {
    const c = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (c && c.v === 1 && Date.now() - c.at < CONSENT_MAX_AGE) return c;
  } catch {
    /* storage blocked: treat as no choice */
  }
  return null;
}

/** Google's own cookies, removed when consent is withdrawn. */
function deleteGoogleCookies() {
  const host = location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  for (const raw of document.cookie.split(';')) {
    const name = raw.split('=')[0].trim();
    if (!/^(_ga|_gid|_gat|_gcl)/.test(name)) continue;
    for (const d of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ''}`;
    }
  }
}

export function saveConsent(analytics: boolean, ads: boolean) {
  const previous = readConsent();
  const consent: Consent = { v: 1, analytics, ads, at: Date.now() };
  try {
    localStorage.setItem(KEY, JSON.stringify(consent));
  } catch {
    /* storage blocked: the choice applies to this page view only */
  }

  window.gtag?.('consent', 'update', {
    analytics_storage: analytics ? 'granted' : 'denied',
    ad_storage: ads ? 'granted' : 'denied',
    ad_user_data: ads ? 'granted' : 'denied',
    ad_personalization: ads ? 'granted' : 'denied',
  });
  if (analytics || ads) window.lftLoadAnalytics?.();

  // Withdrawing consent must also undo it: remove what Google already stored.
  if ((previous?.analytics && !analytics) || (previous?.ads && !ads) || (!analytics && !ads)) {
    deleteGoogleCookies();
  }
}
