import { Mail, Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLocale } from '../lib/locale';
import { useTranslation } from 'react-i18next';
import { responsiveImage } from '../lib/images';
import { OPEN_CONSENT_EVENT } from '../lib/consent';
import { WRAP } from './board/board';

// The aluminium frame at the bottom of the board.
export default function Footer() {
  const { t } = useTranslation();
  const { to } = useLocale();

  // Footer links are real <Link>s so crawlers can follow them; scroll to top like before.
  const scrollTop = () => window.scrollTo(0, 0);
  const linkCls = 'font-display text-[1.05rem] text-ink-2 hover:text-ink underline-offset-[0.22em] hover:underline';
  const heading = 'font-display text-[1.15rem] text-ink mb-4';

  return (
    <footer className="alu border-t-[3px] border-ink">
      <div className={`${WRAP} pt-12 pb-8`}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                {...responsiveImage('/logo.png', '44px')}
                loading="lazy"
                alt="Lemme Fire Technics"
                width={44}
                height={44}
                className="w-11 h-11 object-contain shrink-0"
              />
              <span className="font-display text-ink text-[1.5rem] leading-none">Lemme Fire Technics</span>
            </div>
            <p className="text-ink-2 text-[0.95rem] leading-relaxed max-w-[34ch]">{t('footer.description')}</p>
          </div>

          <div>
            <h3 className={heading}>{t('footer.quick_links')}</h3>
            <ul className="space-y-2.5 text-[0.95rem]">
              <li>
                <Link to={to('/')} onClick={scrollTop} className={linkCls}>
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to={to('/formations/civilian')} onClick={scrollTop} className={linkCls}>
                  {t('home_formations.civil.title')}
                </Link>
              </li>
              <li>
                <Link to={to('/formations/firefighter')} onClick={scrollTop} className={linkCls}>
                  {t('home_formations.pro.title')}
                </Link>
              </li>
              <li>
                <Link to={to('/gallery')} onClick={scrollTop} className={linkCls}>
                  {t('nav.gallery')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className={heading}>{t('contact.title_end')}</h3>
            <a
              href="mailto:david.leemans@fire.brussels"
              className="inline-flex items-center gap-2 text-[0.95rem] font-semibold text-ink underline decoration-2 hover:text-fire break-all"
            >
              <Mail className="w-4 h-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
              david.leemans@fire.brussels
            </a>
          </div>

          <div>
            <h3 className={heading}>{t('footer.follow_us')}</h3>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://www.instagram.com/lemmefiretechnics/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line min-h-[2.75rem] px-4 text-base"
              >
                <Instagram className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                Instagram
              </a>
              <a
                href="https://www.youtube.com/@Lemmefiretechnics"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line min-h-[2.75rem] px-4 text-base"
              >
                <Youtube className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t-2 border-ink flex flex-col md:flex-row justify-between gap-3 text-sm text-ink-2">
          <p>
            &copy; {new Date().getFullYear()} Lemme Fire Technics. {t('footer.copyright')}
            {' · '}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
              className="underline hover:text-ink"
            >
              {t('cookies.footer_link')}
            </button>
            {' · '}
            <Link to={to('/privacy')} className="underline hover:text-ink">
              {t('privacy.link')}
            </Link>
          </p>
          <p>
            {t('footer.created_by')}{' '}
            <a
              href="https://www.linkedin.com/in/thomas-heusdens-0bba19258/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink underline hover:text-fire"
            >
              Thomas Heusdens
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
