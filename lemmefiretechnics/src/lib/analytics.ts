import { stripLang } from './locale';

// Google Analytics 4 events. gtag() (index.html) only queues them in dataLayer: Google
// receives them only if the visitor accepted statistics in the cookie banner.
// In GA4, mark "generate_lead" as a key event (Admin > Events) and import it into Google Ads.

export function track(name: string, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', name, params);
}

/** Internal page path ("/formation/<slug>") of the current URL, the same in every language. */
const page = () => stripLang(window.location.pathname);

/**
 * Clicks anywhere on the site, through one listener:
 * - email_click: a mailto: link (which block it was in: header, contact, footer…)
 * - contact_click: a link or button leading to the contact form, and from which page
 */
export function listenForClicks() {
  const onClick = (e: MouseEvent) => {
    const a = (e.target as Element | null)?.closest('a');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    const where = a.closest('footer') ? 'footer' : a.closest('nav') ? 'header' : 'page';
    if (href.startsWith('mailto:')) {
      track('email_click', { page: page(), where });
    } else if (stripLang(href.split(/[?#]/)[0]) === '/contact') {
      track('contact_click', { page: page(), where, link_text: a.textContent?.trim().slice(0, 60) });
    }
  };
  document.addEventListener('click', onClick, { capture: true });
  return () => document.removeEventListener('click', onClick, { capture: true });
}

/** view_course / view_level when a course or level page opens (internal slug, so FR/NL/EN count together). */
export function trackPageType(pathname: string) {
  const parts = stripLang(pathname).split('/').filter(Boolean);
  if (parts[0] !== 'formation' || !parts[1]) return;
  if (parts[2] === 'level' && parts[3]) track('view_level', { course: parts[1], level: Number(parts[3]) });
  else if (parts.length === 2) track('view_course', { course: parts[1] });
}
