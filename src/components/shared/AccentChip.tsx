import { useState, useRef, useEffect } from 'react';
import { ACCENT_LABELS, ACCENTS } from '../../data/audioManifest';
import { useAccent } from '../../context/AccentContext';

interface Props {
  /** When in shuffle mode, the actual accent playing right now. */
  currentlyPlaying?: string;
}

const SHUFFLE = { flag: '🎲', name: 'Shuffle' };

export function AccentChip({ currentlyPlaying }: Props) {
  const { pref, setPref } = useAccent();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const label = pref === 'shuffle' ? SHUFFLE : ACCENT_LABELS[pref];
  const subLabel =
    pref === 'shuffle' && currentlyPlaying
      ? ACCENT_LABELS[currentlyPlaying as keyof typeof ACCENT_LABELS]
      : null;

  return (
    <div ref={wrapRef} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-bg-800 hover:bg-bg-700 border border-white/10 hover:border-accent/40 text-xs transition"
      >
        <span className="text-sm leading-none">{label.flag}</span>
        <span className="font-medium text-white/90">{label.name}</span>
        {subLabel && (
          <span className="text-[10px] text-white/50 font-mono">· {subLabel.flag}</span>
        )}
        <svg className="w-3 h-3 text-white/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 w-56 bg-bg-800 border border-white/15 rounded-xl shadow-2xl shadow-black/50 overflow-hidden z-40 animate-pop-in">
          {ACCENTS.map((a) => {
            const info = ACCENT_LABELS[a];
            const active = pref === a;
            return (
              <button
                key={a}
                onClick={() => {
                  setPref(a);
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-left text-sm hover:bg-bg-700 transition ${
                  active ? 'bg-accent/10 text-accent' : 'text-white'
                }`}
              >
                <span className="text-lg">{info.flag}</span>
                <span className="flex-1 font-medium">{info.name}</span>
                {active && <span className="text-xs">✓</span>}
              </button>
            );
          })}
          <button
            onClick={() => {
              setPref('shuffle');
              setOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 text-left text-sm border-t border-white/10 hover:bg-bg-700 transition ${
              pref === 'shuffle' ? 'bg-accent/10 text-accent' : 'text-white'
            }`}
          >
            <span className="text-lg">{SHUFFLE.flag}</span>
            <span className="flex-1 font-medium">{SHUFFLE.name}</span>
            {pref === 'shuffle' && <span className="text-xs">✓</span>}
          </button>
        </div>
      )}
    </div>
  );
}
