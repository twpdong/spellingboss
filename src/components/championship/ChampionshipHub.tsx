import { phase1Bank, phase2Bank, phase3Bank } from '../../data/championshipWords';

export type ChampionshipMode = 'p1' | 'p2' | 'p3';

interface Props {
  onSelect: (mode: ChampionshipMode) => void;
  onBack: () => void;
}

const MODES: {
  id: ChampionshipMode;
  num: string;
  title: string;
  tagline: string;
  desc: string;
  meta: string;
}[] = [
  {
    id: 'p1',
    num: '01',
    title: 'Dictation',
    tagline: 'Multiple Mind Benders',
    desc: 'Hear a word and a sentence twice. Type the correct spelling in 20 seconds.',
    meta: `${phase1Bank.length} words · 20s each`,
  },
  {
    id: 'p2',
    num: '02',
    title: 'Sudden Death',
    tagline: 'Write It Right',
    desc: 'Word only — no sentence. One mistake and you are out. How far can you go?',
    meta: `${phase2Bank.length} hard words · elimination`,
  },
  {
    id: 'p3',
    num: '03',
    title: 'Speed Spell',
    tagline: 'Last Minute',
    desc: 'Read the definition. Type fast. 60 seconds, unlimited words.',
    meta: `${phase3Bank.length} words · 60s round`,
  },
];

export function ChampionshipHub({ onSelect, onBack }: Props) {
  return (
    <div className="min-h-dvh px-5 pt-8 pb-10 max-w-lg mx-auto">
      <button onClick={onBack} className="text-white/60 hover:text-white text-sm mb-6">← Back</button>

      <header className="mb-8">
        <div className="text-xs text-accent uppercase tracking-[0.25em] mb-2">Championship Trainer</div>
        <h1 className="text-3xl font-bold leading-tight">Pick your round</h1>
        <p className="text-white/60 text-sm mt-2">
          Mirrors the NSB 2025 Level 4 format — practice each phase individually.
        </p>
      </header>

      <div className="space-y-3">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => onSelect(m.id)}
            className="group w-full text-left p-5 bg-bg-800 hover:bg-bg-700 border border-white/10 hover:border-accent/50 rounded-2xl transition"
          >
            <div className="flex items-start gap-4">
              <div className="font-mono text-3xl font-bold text-white/20 group-hover:text-accent transition w-12 shrink-0">
                {m.num}
              </div>
              <div className="flex-1">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <h3 className="text-lg font-bold">{m.title}</h3>
                  <span className="text-xs text-white/40 uppercase tracking-wider">{m.tagline}</span>
                </div>
                <p className="text-sm text-white/70 mt-1 leading-relaxed">{m.desc}</p>
                <p className="text-xs text-white/40 mt-2 font-mono">{m.meta}</p>
              </div>
              <svg className="w-5 h-5 text-white/30 group-hover:text-accent mt-2 transition" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
