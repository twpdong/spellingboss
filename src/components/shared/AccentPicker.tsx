import { ACCENT_LABELS, ACCENTS } from '../../data/audioManifest';
import { useAccent, AccentPref } from '../../context/AccentContext';

interface Props {
  onDone?: () => void;
  /** When true, show as a modal overlay (first-visit). When false, full-screen picker. */
  modal?: boolean;
}

const SHUFFLE_LABEL = {
  flag: '🎲',
  name: 'Shuffle',
  tag: 'Randomize accent each word — maximum robustness',
};

export function AccentPicker({ onDone, modal = true }: Props) {
  const { setPref } = useAccent();
  const choose = (p: AccentPref) => {
    setPref(p);
    onDone?.();
  };

  const body = (
    <div className="w-full max-w-lg mx-auto">
      <div className="text-center mb-8">
        <div className="text-xs text-accent uppercase tracking-[0.25em] mb-2">🌍 Pick Your Training Accent</div>
        <h1 className="text-3xl font-bold mb-3">Which voice do you want to train with?</h1>
        <p className="text-white/60 text-sm leading-relaxed max-w-md mx-auto">
          The real judge may speak with any English accent. Pick one to focus on — or Shuffle to train all at once.
        </p>
      </div>

      <div className="space-y-3">
        {ACCENTS.map((a) => {
          const info = ACCENT_LABELS[a];
          return (
            <button
              key={a}
              onClick={() => choose(a)}
              className="group w-full p-4 bg-bg-800 hover:bg-bg-700 border border-white/10 hover:border-accent/60 rounded-2xl text-left transition flex items-center gap-4"
            >
              <div className="text-4xl">{info.flag}</div>
              <div className="flex-1">
                <div className="font-bold text-lg">{info.name}</div>
                <div className="text-xs text-white/60 mt-0.5">{info.tag}</div>
              </div>
              <svg className="w-5 h-5 text-white/30 group-hover:text-accent transition" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          );
        })}

        <button
          onClick={() => choose('shuffle')}
          className="group w-full p-4 bg-gradient-to-br from-accent/15 to-accent/5 hover:from-accent/25 hover:to-accent/10 border border-accent/40 hover:border-accent rounded-2xl text-left transition flex items-center gap-4"
        >
          <div className="text-4xl">{SHUFFLE_LABEL.flag}</div>
          <div className="flex-1">
            <div className="font-bold text-lg">{SHUFFLE_LABEL.name}</div>
            <div className="text-xs text-white/70 mt-0.5">{SHUFFLE_LABEL.tag}</div>
          </div>
          <svg className="w-5 h-5 text-accent transition" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <p className="text-center text-xs text-white/40 mt-6">
        You can change this any time from the header.
      </p>
    </div>
  );

  if (!modal) {
    return <div className="min-h-dvh flex items-center justify-center px-5 py-10">{body}</div>;
  }

  return (
    <div className="fixed inset-0 z-50 bg-bg-900/95 backdrop-blur-sm flex items-center justify-center px-5 py-10 overflow-y-auto">
      {body}
    </div>
  );
}
