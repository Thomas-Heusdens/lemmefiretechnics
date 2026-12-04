import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

// Lets components that load their content from Supabase be prerendered.
//
// At build time (scripts/prerender.mjs) the app is rendered on the server in passes:
// the first pass registers every fetch it meets, the script awaits them, and the
// next pass renders with the data. The data is then embedded in the page as
// window.__PRERENDER_DATA__, so the browser hydrates with exactly the same content
// instead of showing a loader and fetching again.

export interface PrerenderStore {
  data: Record<string, unknown>;
  /** Only set on the server: fetches registered during the current render pass. */
  pending?: Map<string, Promise<unknown>>;
}

declare global {
  interface Window {
    __PRERENDER_DATA__?: Record<string, unknown>;
  }
}

const PrerenderContext = createContext<PrerenderStore | null>(null);

export function PrerenderDataProvider({ store, children }: { store: PrerenderStore; children: ReactNode }) {
  return <PrerenderContext.Provider value={store}>{children}</PrerenderContext.Provider>;
}

/**
 * Loads data once per key. `data` is undefined while loading and null if the fetch failed.
 * The fetcher must throw on error, so a broken fetch fails the build instead of
 * publishing an empty page.
 */
export function usePrerenderedData<T>(key: string, fetcher: () => Promise<T>) {
  const store = useContext(PrerenderContext);
  const [state, setState] = useState<{ key: string; data: T | null | undefined }>(() => ({
    key,
    data: store?.data[key] as T | undefined,
  }));

  // Server render pass: register the fetch so the prerender script can await it.
  if (store?.pending && !(key in store.data) && !store.pending.has(key)) {
    store.pending.set(key, fetcher());
  }

  useEffect(() => {
    if (store && key in store.data) {
      // Hydrated from the prerendered page: use it once, fetch fresh data on later visits.
      delete store.data[key];
      if (state.key === key && state.data !== undefined) return;
    }

    let cancelled = false;
    setState((s) => (s.key === key ? s : { key, data: undefined }));
    fetcher()
      .then((data) => {
        if (!cancelled) setState({ key, data });
      })
      .catch((error) => {
        console.error(`Error loading ${key}:`, error);
        if (!cancelled) setState({ key, data: null });
      });
    return () => {
      cancelled = true;
    };
    // The key identifies the request; the fetcher is a new closure on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const data = state.key === key ? state.data : undefined;
  return { data, loading: data === undefined };
}
