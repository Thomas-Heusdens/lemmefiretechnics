import type { ReactNode } from 'react';
import Marker from './Marker';
import type { Formation } from '../../data/formations';

// Shared pieces of the duty board.

/** Tag colour per course: yellow = fire team (EPI), green = first aid, black = firefighter modules. */
export type Tone = 'yellow' | 'green' | 'ink';
export function formationTone(f: Pick<Formation, 'slug' | 'category'>): Tone {
  if (f.category === 'firefighter') return 'ink';
  return f.slug === 'aide-medicale-urgente' ? 'green' : 'yellow';
}
export const toneClass: Record<Tone, string> = {
  yellow: 'tag-yellow',
  green: 'tag-green',
  ink: 'tag-ink',
};

/** Section heading: a strip of black tape, then an optional lead paragraph. */
export function SectionHead({
  title,
  lead,
  as: Tag = 'h2',
  className = '',
}: {
  title: ReactNode;
  lead?: ReactNode;
  as?: 'h1' | 'h2';
  className?: string;
}) {
  return (
    <div className={className}>
      <Tag className="tape text-[clamp(1.9rem,4.6vw,3.25rem)]">{title}</Tag>
      {lead && <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-ink-2">{lead}</p>}
    </div>
  );
}

/** Two round magnets on the top edge of a print or a note. */
export function Magnets({ single = false }: { single?: boolean }) {
  return single ? (
    <span className="magnet -top-2 left-1/2 -translate-x-1/2" aria-hidden="true" />
  ) : (
    <>
      <span className="magnet -top-2 left-6" aria-hidden="true" />
      <span className="magnet -top-2 right-6" aria-hidden="true" />
    </>
  );
}

/** Page wrapper below the fixed header. */
export function Page({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`pt-24 md:pt-32 pb-20 md:pb-28 ${className}`}>{children}</div>;
}

export const WRAP = 'max-w-board mx-auto px-5 sm:px-8 lg:px-10';

/** Text whose last word gets a red marker underline (it stays on one line, so the stroke fits it). */
export function Underlined({ text, width = 5 }: { text: string; width?: number }) {
  const i = text.trimEnd().lastIndexOf(' ');
  const head = i > 0 ? text.slice(0, i + 1) : '';
  const last = i > 0 ? text.slice(i + 1) : text;
  return (
    <>
      {head}
      <span className="relative inline-block">
        {last}
        <Marker shape="underline" width={width} className="absolute left-0 -bottom-[0.14em] h-[0.2em] w-full" />
      </span>
    </>
  );
}
