import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ShieldCheck, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { useTranslation } from 'react-i18next'; // 1. Import hook
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';
import SEO, { SITE_URL } from './SEO';
import VideoCard from './VideoCard';
import { responsiveImage } from '../lib/images';
import { isoDuration, videoInfo } from '../lib/videos';
import type { FormationVideo } from '../data/formations';
import { Page, WRAP, toneClass, type Tone } from './board/board';

interface LevelDetailProps {
  // DB Fields (New Multilingual Schema)
  name_fr?: string; name_nl?: string; name_en?: string;
  description_fr?: string; description_nl?: string; description_en?: string;
  goals_fr?: string; goals_nl?: string; goals_en?: string;
  competencies_fr?: string[]; competencies_nl?: string[]; competencies_en?: string[];
  duration_fr?: string; duration_nl?: string; duration_en?: string;
  
  // Common Fields
  formationName?: string; // Note: passed from parent, might need adjustment later
  sessionsPerWeek: number;
  level: number | null;
  imageUrl: string;
  galleryUrls?: string[];
  videoUrl?: string;
  /** The level's own clips (public/videos). */
  videos?: FormationVideo[];
  /** Firefighter levels are taught at the fire school: no enrolment, a contact button instead. */
  firefighter?: boolean;
  /** Link back to the course page. */
  backTo?: string;
  /** Tag colour of the course. */
  tone?: Tone;
  
  // Legacy Fallbacks (to prevent crashes if parent isn't fully updated)
  levelName?: string;
  description?: string;
  duration?: string;
  goals?: string;
  competencies?: string[];

  onClose: () => void;
  onEnroll: () => void;
}

export default function LevelDetail({
  // Props with defaults or optionals
  formationName,
  sessionsPerWeek,
  level,
  imageUrl,
  galleryUrls,
  videoUrl,
  videos = [],
  firefighter = false,
  backTo,
  tone = 'yellow',
  onClose,
  onEnroll,
  ...props // Spread the rest to handle FR/NL fields easily
}: LevelDetailProps) {
  
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language.split('-')[0]; // 'fr', 'nl' or 'en'

  // Helper to pick the right language or fallback
  const getContent = (field: string, fallback?: any) => {
    // 1. Try specific language field (e.g. description_nl)
    // @ts-ignore - Dynamic access
    const val = props[`${field}_${currentLang}`];
    if (val) return val;

    // 2. Try French default (e.g. description_fr)
    // @ts-ignore
    if (props[`${field}_fr`]) return props[`${field}_fr`];

    // 3. Fallback to legacy prop (e.g. description)
    // @ts-ignore
    return props[field] || fallback;
  };

  const imagesToUse = (galleryUrls && galleryUrls.length > 0) ? galleryUrls : [imageUrl];
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  // Fade only photos the visitor switched to, never the first one (it is the page's main image).
  const [photoSwitched, setPhotoSwitched] = useState(false);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoSwitched(true);
    setSelectedImageIndex((prev) => (prev === 0 ? imagesToUse.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoSwitched(true);
    setSelectedImageIndex((prev) => (prev === imagesToUse.length - 1 ? 0 : prev + 1));
  };

  const getYoutubeEmbedUrl = (url: string) => {
    if (!url) return null;
    const cleanUrl = url.trim();
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = cleanUrl.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
  };

  const embedVideoUrl = videoUrl ? getYoutubeEmbedUrl(videoUrl) : null;
  // YouTube sets cookies, so its player only loads when the visitor asks for it.
  const [youtubeOn, setYoutubeOn] = useState(false);
  const { pathname } = useLocation();
  const videoTitle = (v: FormationVideo) =>
    (v as any)[`title_${currentLang}`] || v.title_fr;

  // Prepare Data using helper
  const title = getContent('name', props.levelName);
  const description = getContent('description');
  const goals = getContent('goals');
  const duration = getContent('duration');
  const competencies = getContent('competencies', []);

  // VideoObject per clip, so the videos can show up in Google's video results.
  const videoSchemas = videos.flatMap((v) => {
    const info = videoInfo(v.url);
    if (!info) return [];
    const name = videoTitle(v);
    return [{
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name,
      description: `${name} - ${title}, ${formationName}. Lemme Fire Technics.`,
      thumbnailUrl: `${SITE_URL}${info.poster}`,
      contentUrl: `${SITE_URL}${v.url}`,
      uploadDate: '2026-12-04',
      duration: isoDuration(info.duration),
      isPartOf: { '@type': 'WebPage', url: `${SITE_URL}${pathname}` },
      publisher: { '@id': `${SITE_URL}/#org` },
    }];
  });

  const ctaLabel = firefighter ? t('level_detail.contact') : t('level_detail.enroll_now');
  const ctaNote = firefighter ? t('formation_detail.firefighter_disclaimer') : t('level_detail.disclaimer');
  const subHead = 'font-display text-ink text-[clamp(2rem,3.6vw,2.75rem)]';

  return (
    <Page className="pb-32 md:pb-28">
      <SEO
        title={getContent('seo_title') || `${title} | ${formationName}`}
        description={getContent('seo_description') || description}
      />
      {videoSchemas.length > 0 && (
        <Helmet>
          {videoSchemas.map((v) => (
            <script key={v.contentUrl} type="application/ld+json">{JSON.stringify(v)}</script>
          ))}
        </Helmet>
      )}
      <div className={WRAP}>
        {backTo ? (
          <Link to={backTo} className="inline-flex items-center gap-2 font-display text-[1.0625rem] text-ink-2 hover:text-ink">
            <ArrowLeft className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
            {formationName}
          </Link>
        ) : (
          <button type="button" onClick={onClose} className="inline-flex items-center gap-2 font-display text-[1.0625rem] text-ink-2 hover:text-ink">
            <ArrowLeft className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
            {formationName}
          </button>
        )}

        {/* HEADER */}
        <div className="mt-8 grid lg:grid-cols-12 gap-x-12 gap-y-10 items-start">
          <div className="lg:col-span-7">
            <h1 className="font-display text-ink text-[clamp(2.5rem,5.8vw,4.5rem)]">{getContent('h1') || title}</h1>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {level && (
                <span className={`tag ${toneClass[tone]} font-display text-[0.9375rem] rounded-full px-4 py-1.5`}>
                  {t('level_detail.module')} <span className="tnum">{level}</span>
                </span>
              )}
              <span className="tag tag-white inline-flex items-center gap-1.5 font-display text-[0.9375rem] rounded-full px-4 py-1.5">
                <ShieldCheck className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                {t('level_detail.certified_badge')}
              </span>
            </div>

            {/* Practical details: three tiles */}
            <dl className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-3">
              <div className="rounded-2xl bg-white px-4 py-4 sm:px-5">
                <dt className="label text-ink-2 mb-1">{t('level_detail.duration')}</dt>
                <dd className="font-display tnum text-[1.5rem] md:text-[2rem] text-ink">{duration}</dd>
              </div>
              <div className="rounded-2xl bg-white px-4 py-4 sm:px-5">
                <dt className="label text-ink-2 mb-1">{t('level_detail.frequency')}</dt>
                <dd className="font-display tnum text-[1.5rem] md:text-[2rem] text-ink">
                  {sessionsPerWeek ? `${sessionsPerWeek} ${t('level_detail.sessions_week')}` : '—'}
                </dd>
              </div>
              <div className={`rounded-2xl px-4 py-4 sm:px-5 ${tone === 'ink' ? 'bg-ink text-white' : tone === 'green' ? 'bg-tag-green text-white' : 'bg-tag-yellow text-ink'}`}>
                <dt className="label mb-1 opacity-80">{t('level_detail.certified')}</dt>
                <dd className="font-display text-[1.5rem] md:text-[2rem]">{t('common.yes')}</dd>
              </div>
            </dl>

            <div className="mt-8 hidden md:flex items-center gap-6">
              <button type="button" onClick={onEnroll} className="btn btn-fire min-h-[3.5rem] px-7 text-lg shrink-0">
                {ctaLabel}
                <ArrowRight className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
              </button>
              <p className="text-sm text-ink-2 max-w-[36ch]">{ctaNote}</p>
            </div>
          </div>

          {/* Photos */}
          <div className="lg:col-span-5">
            <figure className="panel panel-white p-2.5">
              <img
                key={imagesToUse[selectedImageIndex]}
                {...responsiveImage(imagesToUse[selectedImageIndex], '(min-width: 1024px) 36vw, 92vw')}
                alt={title}
                className={`${photoSwitched ? 'enter-fade ' : ''}block w-full aspect-[4/3] object-cover rounded-[1.1rem]`}
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
              />
              {imagesToUse.length > 1 && (
                <figcaption className="flex items-center justify-between px-1 pt-2.5">
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label={t('common.previous_photo')}
                    className="w-11 h-11 flex items-center justify-center rounded-full bg-board text-ink hover:bg-ink hover:text-white transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" strokeWidth={2.5} />
                  </button>
                  <span className="font-display tnum text-ink">
                    {selectedImageIndex + 1} / {imagesToUse.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label={t('common.next_photo')}
                    className="w-11 h-11 flex items-center justify-center rounded-full bg-board text-ink hover:bg-ink hover:text-white transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" strokeWidth={2.5} />
                  </button>
                </figcaption>
              )}
            </figure>
          </div>
        </div>

        {/* CONTENT */}
        <div className="mt-16 md:mt-20 grid lg:grid-cols-12 gap-x-12 gap-y-14">
          <div data-reveal-stagger className="lg:col-span-7 space-y-14">
            <section>
              <h2 className={subHead}>{t('level_detail.description_title')}</h2>
              <p className="mt-6 text-[1.0625rem] md:text-lg leading-relaxed text-ink-2 max-w-[64ch]">{description}</p>
            </section>

            {competencies && competencies.length > 0 && (
              <section>
                <h2 className={subHead}>{t('level_detail.competencies_title')}</h2>
                <ul className="panel panel-white mt-6 grid gap-1 p-3 sm:p-4">
                  {competencies.map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-3.5 rounded-xl px-3 py-3 text-[1.0625rem] text-ink">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-tag-green text-white" aria-hidden="true">
                        <Check className="h-4 w-4" strokeWidth={2.5} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {videos.length > 0 && (
              <section>
                <h2 className={subHead}>{t('videos.title')}</h2>
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-5">
                  {videos.map((v) => (
                    <VideoCard key={v.url} url={v.url} title={videoTitle(v)} />
                  ))}
                </div>
              </section>
            )}

            {embedVideoUrl && (
              <section>
                <h2 className={subHead}>{t('level_detail.video_title')}</h2>
                <div className="panel mt-6">
                  <div className="relative w-full aspect-video bg-ink">
                    {youtubeOn ? (
                      <iframe
                        src={`${embedVideoUrl}?autoplay=1`}
                        title={title}
                        className="absolute inset-0 w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setYoutubeOn(true)}
                        className="group absolute inset-0 w-full h-full flex flex-col items-center justify-center gap-4"
                      >
                        <span className="flex items-center justify-center w-16 h-16 bg-white text-ink rounded-full transition-transform duration-200 group-hover:-translate-y-0.5">
                          <Play className="w-7 h-7 translate-x-0.5" fill="currentColor" aria-hidden="true" />
                        </span>
                        <span className="text-sm text-white px-6 text-center">{t('videos.youtube_note')}</span>
                      </button>
                    )}
                  </div>
                </div>
              </section>
            )}
          </div>

          {goals && (
            <aside className="lg:col-span-5">
              <div data-reveal className="panel panel-yellow px-7 py-8 lg:sticky lg:top-28">
                <h2 className="font-display text-[1.5rem] text-ink">{t('level_detail.goals_title')}</h2>
                <p className="mt-3 leading-relaxed text-ink-2">{goals}</p>
              </div>
            </aside>
          )}
        </div>
      </div>

      {/* Phone: the action stays at hand */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-board/90 backdrop-blur-md shadow-[0_-10px_30px_-18px_rgba(0,0,0,0.5)] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <button type="button" onClick={onEnroll} className="btn btn-fire w-full min-h-[3.25rem] text-lg">
          {firefighter ? t('level_detail.contact') : t('level_detail.enroll_short')}
          <ArrowRight className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
        </button>
      </div>
    </Page>
  );
}
