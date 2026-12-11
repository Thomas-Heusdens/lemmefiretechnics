import { forwardRef, useState } from 'react';
import { Send, Mail, MapPin, Loader2, ChevronDown, CheckCircle2, AlertTriangle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { getAllFormations } from '../lib/content';
import { Link } from 'react-router-dom';
import { localized, useLocale, type Lang } from '../lib/locale';
import { useTranslation } from 'react-i18next'; // Import hook
import { responsiveImage } from '../lib/images';
import { SectionHead, WRAP } from './board/board';
import { track } from '../lib/analytics';

interface FormationOption {
  id: string;
  name: string; // We will map name_fr or name_nl to this
  category: 'civilian' | 'firefighter';
}

const Contact = forwardRef<HTMLDivElement>((_, ref) => {
  const { t, i18n } = useTranslation();
  const { to } = useLocale();
  const currentLang = i18n.language.split('-')[0]; // 'fr', 'nl' or 'en'

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: '',
    specific_formation: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  // Formations for the "specific formation" dropdown, in the current language
  const availableFormations: FormationOption[] = getAllFormations().map((f) => ({
    id: f.id,
    category: f.category,
    name: localized(f, 'name', currentLang as Lang),
  }));

  const getFilteredFormations = () => {
    if (formData.program === 'professional') {
      return availableFormations.filter(f => f.category === 'firefighter');
    }
    if (formData.program === 'civilian') {
      return availableFormations.filter(f => f.category === 'civilian');
    }
    return [];
  };

  const filteredFormations = getFilteredFormations();
  const showSpecificDropdown = (formData.program === 'professional' || formData.program === 'civilian') && filteredFormations.length > 0;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    setFormData(prev => {
      const newData = { ...prev, [name]: value };
      
      if (name === 'program') {
        newData.specific_formation = '';
      }
      return newData;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Translate program name for email clarity (optional, or keep raw value)
    let programLabel = 'Général';
    if (formData.program === 'professional') programLabel = 'Pompiers Professionnels';
    if (formData.program === 'civilian') programLabel = 'Civils';

    const templateParams = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      program: programLabel,
      specific_formation: formData.specific_formation || 'Non spécifié',
      message: formData.message,
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      setSubmitStatus('success');
      // The request that matters most: mark generate_lead as a key event in GA4.
      track('generate_lead', {
        form: 'contact',
        program: formData.program,
        course: formData.specific_formation || undefined,
        lang: currentLang,
      });
      setFormData({ name: '', email: '', phone: '', program: '', specific_formation: '', message: '' });
    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitStatus('error');
      track('form_error', { form: 'contact' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectWrap = 'relative';
  const chevron = <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-ink pointer-events-none" strokeWidth={2.5} />;

  return (
    <section ref={ref} className="py-20 md:py-28">
      <div className={WRAP}>
        <SectionHead title={`${t('contact.title_start')} ${t('contact.title_end')}`} lead={t('contact.subtitle')} />

        <div data-reveal-stagger className="mt-10 md:mt-14 grid lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* LEFT: who you write to, on a black panel */}
          <aside className="panel panel-ink lg:col-span-5 order-2 lg:order-1 flex flex-col">
            <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[16rem] overflow-hidden">
              <img
                {...responsiveImage('/groupe/group_with_masker.jpg', '(min-width: 1024px) 38vw, 100vw')}
                alt={t('contact.photo_alt')}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
              />
            </div>
            <div className="p-6 sm:p-9">
              <h3 className="font-display text-[2rem]">{t('contact.info_title')}</h3>
              <dl className="mt-5 grid gap-3">
                <div className="rounded-2xl bg-white/[0.08] px-5 py-4">
                  <dt className="label text-white/70 mb-1.5">{t('contact.email_label')}</dt>
                  <dd>
                    <a
                      href="mailto:david.leemans@fire.brussels"
                      className="flex items-center gap-2.5 text-[1.0625rem] sm:text-lg font-semibold text-white underline decoration-2 decoration-white/40 hover:decoration-tag-yellow hover:text-tag-yellow [overflow-wrap:anywhere]"
                    >
                      <Mail className="hidden sm:block w-5 h-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                      david.leemans@fire.brussels
                    </a>
                  </dd>
                </div>
                <div className="rounded-2xl bg-white/[0.08] px-5 py-4">
                  <dt className="label text-white/70 mb-1.5">{t('contact.location_label')}</dt>
                  <dd className="flex items-center gap-2.5 text-lg text-white">
                    <MapPin className="hidden sm:block w-5 h-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                    {t('contact.location_value')}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>

          {/* RIGHT: the request form, a sheet pinned to the board */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <form
              onSubmit={handleSubmit}
              className="panel panel-white h-full p-6 sm:p-9 space-y-5"
            >
              <div>
                <label htmlFor="name" className="label">
                  {t('contact.form_name')} *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="field"
                  placeholder={t('contact.placeholder_name')}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="label">
                    {t('contact.form_email')} *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="field"
                    placeholder="jean@exemple.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="label">
                    {t('contact.form_phone')} *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="field tnum"
                    placeholder="+32 456 789 012"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="program" className="label">
                  {t('contact.form_interested')} *
                </label>
                <div className={selectWrap}>
                  <select
                    id="program"
                    name="program"
                    required
                    value={formData.program}
                    onChange={handleChange}
                    className="field appearance-none cursor-pointer pr-11"
                  >
                    <option value="">{t('contact.select_program')}</option>
                    <option value="civilian">{t('contact.opt_civil')}</option>
                    <option value="professional">{t('contact.opt_pro')}</option>
                    <option value="general">{t('contact.opt_general')}</option>
                  </select>
                  {chevron}
                </div>
              </div>

              {showSpecificDropdown && (
                <div>
                  <label htmlFor="specific_formation" className="label">
                    {t('contact.form_specific')} *
                  </label>
                  <div className={selectWrap}>
                    <select
                      id="specific_formation"
                      name="specific_formation"
                      required
                      value={formData.specific_formation}
                      onChange={handleChange}
                      className="field appearance-none cursor-pointer pr-11"
                    >
                      <option value="">{t('contact.choose_formation')}</option>
                      {filteredFormations.map((formation) => (
                        <option key={formation.id} value={formation.name}>
                          {formation.name}
                        </option>
                      ))}
                    </select>
                    {chevron}
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="message" className="label">
                  {t('contact.form_message')} *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="field resize-y min-h-[8rem]"
                  placeholder={t('contact.placeholder_message')}
                ></textarea>
              </div>

              <div aria-live="polite">
                {submitStatus === 'success' && (
                  <p className="enter-status flex items-start gap-3 rounded-2xl bg-tag-green/10 px-4 py-3 text-[0.9375rem] font-medium text-[#0F5A2E]">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    {t('contact.success_msg')}
                  </p>
                )}
                {submitStatus === 'error' && (
                  <p role="alert" className="enter-status flex items-start gap-3 rounded-2xl bg-fire/10 px-4 py-3 text-[0.9375rem] font-medium text-fire-dark">
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    {t('contact.error_msg')}
                  </p>
                )}
              </div>

              <p className="text-sm text-ink-3 leading-relaxed">
                {t('contact.privacy_note')}{' '}
                <Link to={to('/privacy')} className="underline text-ink-2 hover:text-ink">
                  {t('privacy.link')}
                </Link>
              </p>

              <button type="submit" disabled={isSubmitting} className="btn btn-fire w-full min-h-[3.5rem] text-lg">
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                    <span>{t('contact.sending')}</span>
                  </>
                ) : (
                  <>
                    <span>{t('contact.send_btn')}</span>
                    <Send className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
});

Contact.displayName = 'Contact';

export default Contact;