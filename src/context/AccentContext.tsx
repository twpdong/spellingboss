import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import type { Accent } from '../data/audioManifest';
import { ACCENTS } from '../data/audioManifest';

export type AccentPref = Accent | 'shuffle';

interface AccentContextValue {
  pref: AccentPref;
  setPref: (p: AccentPref) => void;
  /** Resolves to a concrete accent — handles shuffle mode. */
  resolve: () => Accent;
  /** Has the user made an initial choice? */
  configured: boolean;
  /** Reset the picker so first-visit flow fires again. */
  reset: () => void;
}

const STORAGE_KEY = 'spellingboss.accent';

const AccentContext = createContext<AccentContextValue | null>(null);

export function AccentProvider({ children }: { children: ReactNode }) {
  const [pref, setPrefState] = useState<AccentPref | null>(() => {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (v && (ACCENTS.includes(v as Accent) || v === 'shuffle')) return v as AccentPref;
    } catch {}
    return null;
  });

  const setPref = useCallback((p: AccentPref) => {
    setPrefState(p);
    try {
      localStorage.setItem(STORAGE_KEY, p);
    } catch {}
  }, []);

  const reset = useCallback(() => {
    setPrefState(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }, []);

  const resolve = useCallback((): Accent => {
    if (pref && pref !== 'shuffle') return pref;
    return ACCENTS[Math.floor(Math.random() * ACCENTS.length)];
  }, [pref]);

  const value = useMemo<AccentContextValue>(
    () => ({
      pref: pref ?? 'en-US',
      setPref,
      resolve,
      configured: pref !== null,
      reset,
    }),
    [pref, setPref, resolve, reset],
  );

  return <AccentContext.Provider value={value}>{children}</AccentContext.Provider>;
}

export function useAccent() {
  const ctx = useContext(AccentContext);
  if (!ctx) throw new Error('useAccent must be used inside AccentProvider');
  return ctx;
}
