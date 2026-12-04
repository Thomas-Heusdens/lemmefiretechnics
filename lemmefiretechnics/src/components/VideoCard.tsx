import { useState } from 'react';
import { Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { formatDuration, videoInfo } from '../lib/videos';

// A video that costs nothing until it's wanted: a still frame with a play button, and the
// <video> element (which starts the download) only after a click.
export default function VideoCard({ url, title, className = '' }: { url: string; title: string; className?: string }) {
  const { t } = useTranslation();
  const [playing, setPlaying] = useState(false);
  const info = videoInfo(url);
  if (!info) return null;

  return (
    <div className={`relative overflow-hidden rounded-xl bg-black border border-white/10 ${className}`}>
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
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex items-center justify-center w-14 h-14 rounded-full bg-red-600/90 shadow-lg shadow-black/50 transition-transform duration-300 group-hover:scale-110">
              <Play className="w-6 h-6 text-white translate-x-0.5" fill="currentColor" />
            </span>
          </span>
          <span className="absolute bottom-0 left-0 right-0 p-3 flex items-end justify-between gap-2 text-left">
            <span className="min-w-0 break-words hyphens-auto text-white text-sm font-semibold leading-tight">{title}</span>
            <span className="shrink-0 text-xs text-gray-200 bg-black/60 rounded px-1.5 py-0.5 tabular-nums">
              {formatDuration(info.duration)}
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
