import { championshipWordBank } from '../data/championshipWords';
import { lessons } from '../data/lessons';
import { ACCENT_LABELS } from '../data/audioManifest';
import { useAccent } from '../context/AccentContext';

interface Props {
  onStartChampionship: () => void;
  onStartLearn: () => void;
  onChangeAccent: () => void;
}

export function Dashboard({ onStartChampionship, onStartLearn, onChangeAccent }: Props) {
  const { pref } = useAccent();
  const accentInfo = pref === 'shuffle'
    ? { flag: '🎲', name: 'Shuffle' }
    : ACCENT_LABELS[pref];

  return (
    <div className="min-h-dvh px-5 pt-12 pb-10 max-w-lg mx-auto flex flex-col">
      <header className="mb-10">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-blue-600 flex items-center justify-center font-bold">
              S
            </div>
            <span className="font-bold tracking-tight">SpellingBoss</span>
          </div>
          <button
            onClick={onChangeAccent}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-bg-800 hover:bg-bg-700 border border-white/10 hover:border-accent/40 text-xs transition"
            title="Change training accent"
          >
            <span className="text-sm leading-none">{accentInfo.flag}</span>
            <span className="font-medium text-white/90">{accentInfo.name}</span>
            <span className="text-[10px] text-white/40">change</span>
          </button>
        </div>
        <h1 className="text-4xl font-bold leading-tight">
          Train for the<br />
          <span className="text-accent">National Spelling Bee.</span>
        </h1>
        <p className="text-white/60 mt-3 text-sm leading-relaxed">
          Level 4 · NSB 2025 · Sunday 19 April · Thammasat Rangsit
        </p>
      </header>

      <button
        onClick={onStartLearn}
        className="group w-full p-5 mb-3 bg-bg-800 hover:bg-bg-700 border border-white/10 hover:border-accent/40 rounded-2xl text-left transition"
      >
        <div className="flex items-center justify-between mb-1">
          <div className="text-xs uppercase tracking-[0.25em] text-accent">📚 Learn · {lessons.length} sessions</div>
          <svg className="w-5 h-5 text-white/40 group-hover:translate-x-1 group-hover:text-accent transition" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="text-xl font-bold">Spelling Mastery</div>
        <p className="text-white/70 text-sm mt-1">
          Rules, exceptions, Greek & Latin roots, exam strategy.
        </p>
      </button>

      <button
        onClick={onStartChampionship}
        className="group w-full p-6 bg-gradient-to-br from-accent to-blue-700 hover:from-accent-hover hover:to-blue-800 rounded-2xl text-left transition shadow-lg shadow-accent/20"
      >
        <div className="flex items-center justify-between mb-1">
          <div className="text-xs uppercase tracking-[0.25em] text-white/70">⚡ Practice · 3 modes</div>
          <svg className="w-5 h-5 text-white/80 group-hover:translate-x-1 transition" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="text-2xl font-bold">Championship Trainer</div>
        <p className="text-white/80 text-sm mt-1">
          Dictation · Sudden Death · Speed Spell.
        </p>
      </button>

      <div className="mt-4 p-5 bg-bg-800 border border-white/10 rounded-2xl opacity-60">
        <div className="flex items-center justify-between mb-1">
          <div className="text-xs uppercase tracking-[0.25em] text-white/50">Phase B · Coming</div>
          <span className="text-xs text-white/40">Soon</span>
        </div>
        <div className="text-xl font-bold">Preliminary Drill</div>
        <p className="text-white/60 text-sm mt-1">80-question mock test · 12 categories.</p>
      </div>

      <div className="mt-auto pt-10 text-center">
        <div className="inline-flex items-center gap-6 text-xs text-white/40 font-mono">
          <span>{championshipWordBank.length} words</span>
          <span>·</span>
          <span>{lessons.length} lessons</span>
          <span>·</span>
          <span>offline-ready</span>
        </div>
      </div>
    </div>
  );
}
