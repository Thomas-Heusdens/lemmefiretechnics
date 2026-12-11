import { useEffect, useRef } from 'react';

// Red dry-erase marker strokes that annotate the board: an underline, a loop around a word,
// an arrow pointing at the action. Each one is drawn in the prerendered HTML; after load, a
// stroke still below the fold is hidden and draws itself once when it scrolls into view
// (never with reduced motion). Styles: .marker in src/index.css.

const SHAPES = {
  underline: { viewBox: '0 0 300 16', d: 'M3 11 C 55 6, 120 4, 185 7 S 268 11, 297 5' },
  loop: {
    viewBox: '0 0 300 100',
    d: 'M168 8 C 92 2, 14 18, 9 50 C 5 82, 96 96, 168 93 C 246 90, 294 72, 291 44 C 288 15, 214 3, 120 11',
  },
  arrow: { viewBox: '0 0 80 50', d: 'M76 45 C 58 42, 22 38, 11 10 M11 10 L 8 27 M11 10 L 27 15' },
} as const;

export type MarkerShape = keyof typeof SHAPES;

export default function Marker({
  shape,
  className = '',
  width = 3,
  intro = false,
}: {
  shape: MarkerShape;
  className?: string;
  /** Stroke width in CSS pixels. */
  width?: number;
  /** Draw once on page load (hero strokes, already on screen). */
  intro?: boolean;
}) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (intro || !el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) return; // already on screen: stays drawn
    el.setAttribute('data-armed', '');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.removeAttribute('data-armed');
          io.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [intro]);

  const { viewBox, d } = SHAPES[shape];
  return (
    <svg
      ref={ref}
      aria-hidden="true"
      focusable="false"
      viewBox={viewBox}
      preserveAspectRatio="none"
      fill="none"
      data-shape={shape}
      data-intro={intro ? '' : undefined}
      className={`marker pointer-events-none ${className}`}
    >
      <path
        d={d}
        stroke="#D7261E"
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
