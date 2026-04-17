import { useEffect, useState } from 'react';
import { lessons, Lesson } from '../../data/lessons';

const PROGRESS_KEY = 'spellingboss.learn.completed';

interface Props {
  onSelect: (lesson: Lesson) => void;
  onBack: () => void;
  refreshKey?: number;
}

export function LearnHub({ onSelect, onBack, refreshKey }: Props) {
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (raw) setCompleted(new Set(JSON.parse(raw)));
    } catch {}
  }, [refreshKey]);

  const pct = Math.round((completed.size / lessons.length) * 100);

  return (
    <div className="min-h-dvh px-5 pt-8 pb-12 max-w-2xl mx-auto">
      <button onClick={onBack} className="text-white/60 hover:text-white text-sm mb-6">← Back</button>

      <header className="mb-8">
        <div className="text-xs text-accent uppercase tracking-[0.25em] mb-2">Learning Module</div>
        <h1 className="text-3xl font-bold leading-tight">Spelling Mastery</h1>
        <p className="text-white/60 text-sm mt-2 leading-relaxed">
          Twelve bite-sized sessions covering every pattern, rule, and exception you need for NSB 2025.
        </p>
      </header>

      {/* Progress bar */}
      <div className="mb-8 p-4 bg-bg-800 border border-white/10 rounded-xl">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-white/60 uppercase tracking-widest">Your progress</span>
          <span className="font-mono text-sm text-white">
            {completed.size} / {lessons.length}
          </span>
        </div>
        <div className="h-1.5 bg-bg-700 rounded-full overflow-hidden">
          <div className="h-full bg-accent transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {/* Lesson grid */}
      <div className="space-y-3">
        {lessons.map((l) => {
          const done = completed.has(l.id);
          return (
            <button
              key={l.id}
              onClick={() => onSelect(l)}
              className="group w-full text-left p-4 bg-bg-800 hover:bg-bg-700 border border-white/10 hover:border-accent/50 rounded-2xl transition flex items-start gap-4"
            >
              <div className="shrink-0 w-12 h-12 rounded-xl bg-bg-700 group-hover:bg-accent/20 flex items-center justify-center text-2xl transition">
                {l.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 mb-0.5">
                  <span className="font-mono text-xs text-white/40">
                    {String(l.number).padStart(2, '0')}
                  </span>
                  {done && <span className="text-xs text-success">✓ done</span>}
                </div>
                <h3 className="font-bold text-white truncate">{l.title}</h3>
                <p className="text-xs text-white/60 mt-0.5 truncate">{l.subtitle}</p>
                <p className="text-xs text-white/40 mt-1 font-mono">{l.duration}</p>
              </div>
              <svg className="w-5 h-5 text-white/30 group-hover:text-accent mt-2 transition shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function markLessonComplete(id: string) {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    const set = new Set<string>(raw ? JSON.parse(raw) : []);
    set.add(id);
    localStorage.setItem(PROGRESS_KEY, JSON.stringify([...set]));
  } catch {}
}
