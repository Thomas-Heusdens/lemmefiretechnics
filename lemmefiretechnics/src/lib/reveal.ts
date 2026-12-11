import { useEffect } from 'react';

// Scroll reveal: blocks fade and rise in as they enter the screen.
//
// Markup: `data-reveal` on a block, or `data-reveal-stagger` on a container whose direct
// children reveal one after another. Blocks that enter together in one batch cascade in
// reading order (70ms apart), so a grid reads as one motion wherever the visitor scrolls in.
//
// Nothing is hidden in the prerendered HTML: a block is only "armed" (hidden) after load,
// and only if it is below the fold, so search engines, no-JS visitors and the first screen
// always see the content. Reduced motion: nothing is armed. Styles: [data-rv] in index.css.

const STEP_MS = 70;
const MAX_STEPS = 6;

export function useReveal(routeKey: string) {
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
        entering.forEach((e, i) => {
          const el = e.target as HTMLElement;
          io.unobserve(el);
          el.style.setProperty('--rv-delay', `${Math.min(i, MAX_STEPS) * STEP_MS}ms`);
          el.setAttribute('data-rv', 'in');
          // Hand the element back to its own transitions (hover, press) once it has landed.
          const done = (ev: TransitionEvent) => {
            if (ev.target !== el || ev.propertyName !== 'transform') return;
            el.setAttribute('data-rv', 'done');
            el.style.removeProperty('--rv-delay');
            el.removeEventListener('transitionend', done);
          };
          el.addEventListener('transitionend', done);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );

    const arm = (el: HTMLElement) => {
      if (el.hasAttribute('data-rv')) return;
      const box = el.getBoundingClientRect();
      if (box.top < window.innerHeight && box.bottom > 0) return; // on screen: never hidden
      el.setAttribute('data-rv', 'armed');
      io.observe(el);
    };

    // After the route's own scroll (top of page, or the /contact and /formations sections).
    const timer = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(arm);
      document.querySelectorAll<HTMLElement>('[data-reveal-stagger]').forEach((box) => {
        Array.from(box.children).forEach((child) => arm(child as HTMLElement));
      });
    }, 0);

    return () => {
      window.clearTimeout(timer);
      io.disconnect();
      // Anything still hidden on a page we are leaving (or re-scanning) becomes visible.
      document.querySelectorAll<HTMLElement>('[data-rv="armed"]').forEach((el) => el.removeAttribute('data-rv'));
    };
  }, [routeKey]);
}
