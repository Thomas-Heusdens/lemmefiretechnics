import { useState } from 'react';
import { Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { formatDuration, videoInfo } from '../lib/videos';

// A video that costs nothing until it's wanted: a still frame with a play button, and the
// <video> element (which starts the download) only after a click. Shown as a print on the board.
export default function VideoCard({ url, title, className = '' }: { url: string; title: string; className?: string }) {
  const { t } = useTranslation();
  const [playing, setPlaying] = useState(false);
  const info = videoInfo(url);
  if (!info) return null;

  return (
    <figure className={`print flex flex-col ${className}`}>
      <div className="relative aspect-[3/4] bg-ink overflow-hidden">
        {playing ? (
          <video
            src={url}
            poster={info.poster}
            controls
            autoPlay
            playsInline
            className="absolute inset-0 w-full h-full object-contain"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`${t('videos.play')}: ${title}`}
            className="group absolute inset-0 w-full h-full"
          >
            <img
              src={info.poster}
              alt=""
              width={info.w}
              height={info.h}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex items-center justify-center w-14 h-14 rounded-[3px] bg-white text-ink shadow-[0_1px_0_rgba(0,0,0,0.35),0_6px_14px_-4px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:-translate-y-0.5">
                <Play className="w-6 h-6 translate-x-0.5" fill="currentColor" aria-hidden="true" />
              </span>
            </span>
            <span className="absolute top-2 right-2 tag tag-ink px-1.5 py-0.5 text-xs font-semibold tnum">
              {formatDuration(info.duration)}
            </span>
          </button>
        )}
      </div>
      <figcaption className="pt-2.5 pb-1 px-0.5 font-display text-[1.0625rem] text-ink min-w-0 break-words hyphens-auto">
        {title}
      </figcaption>
    </figure>
  );
}
