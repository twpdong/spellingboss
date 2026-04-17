import { useEffect } from 'react';
import { Lesson } from '../../data/lessons';

interface Props {
  lesson: Lesson;
  onBack: () => void;
  onNext?: () => void;
  onPrev?: () => void;
  totalLessons: number;
}

export function LessonViewer({ lesson, onBack, onNext, onPrev, totalLessons }: Props) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [lesson.id]);

  return (
    <div className="min-h-dvh px-5 pt-6 pb-12 max-w-2xl mx-auto">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={onBack} className="text-white/60 hover:text-white text-sm">
          ← Lessons
        </button>
        <div className="text-xs text-white/50 tracking-widest font-mono">
          {String(lesson.number).padStart(2, '0')} / {String(totalLessons).padStart(2, '0')}
        </div>
      </div>

      {/* Hero */}
      <div className="mb-8">
        <div className="text-5xl mb-3">{lesson.icon}</div>
        <div className="text-xs text-accent uppercase tracking-[0.25em] mb-2">
          Session {lesson.number} · {lesson.duration}
        </div>
        <h1 className="text-3xl font-bold leading-tight mb-2">{lesson.title}</h1>
        <p className="text-white/60">{lesson.subtitle}</p>
      </div>

      {/* Intro */}
      <div className="mb-10 p-5 bg-bg-800 border border-white/10 rounded-2xl">
        <p className="text-white/90 leading-relaxed">{lesson.intro}</p>
      </div>

      {/* Sections */}
      {lesson.sections.map((s, i) => (
        <section key={i} className="mb-10">
          <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
            <span className="w-1 h-5 bg-accent rounded-full" />
            {s.heading}
          </h2>
          <p className="text-white/80 leading-relaxed mb-4">{s.body}</p>

          {s.rules && s.rules.length > 0 && (
            <div className="space-y-2 mb-4">
              {s.rules.map((r, ri) => (
                <div key={ri} className="p-4 bg-accent/5 border-l-2 border-accent rounded-r-lg">
                  <div className="font-semibold text-white">{r.rule}</div>
                  <div className="font-mono text-sm text-white/70 mt-1">{r.example}</div>
                  {r.note && <div className="text-xs text-white/50 mt-1.5 italic">{r.note}</div>}
                </div>
              ))}
            </div>
          )}

          {s.exceptions && s.exceptions.length > 0 && (
            <div className="space-y-2">
              {s.exceptions.map((e, ei) => (
                <div key={ei} className="p-4 bg-warn/5 border-l-2 border-warn rounded-r-lg">
                  <div className="text-warn text-xs uppercase tracking-widest font-semibold mb-1">
                    ⚠ Exception
                  </div>
                  <div className="text-white/90 text-sm mb-2">{e.note}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {e.words.map((w) => (
                      <span key={w} className="font-mono text-sm px-2 py-0.5 bg-bg-700 rounded border border-white/10">
                        {w}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      ))}

      {/* Key Words */}
      {lesson.keyWords.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-accent rounded-full" />
            Key Words in Context
          </h2>
          <div className="space-y-3">
            {lesson.keyWords.map((w, i) => (
              <div key={i} className="p-4 bg-bg-800 border border-white/10 rounded-xl">
                <div className="flex items-baseline gap-3 flex-wrap mb-1">
                  <span className="font-mono text-xl font-bold text-accent">{w.word}</span>
                  {w.breakdown && <span className="font-mono text-xs text-white/40">{w.breakdown}</span>}
                </div>
                <p className="text-white/80 text-sm italic">"{w.sentence}"</p>
                {w.note && <p className="text-xs text-white/50 mt-1.5">💡 {w.note}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tips */}
      {lesson.tips.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-success rounded-full" />
            Tips & Techniques
          </h2>
          <div className="space-y-3">
            {lesson.tips.map((t, i) => (
              <div key={i} className="p-5 bg-success/5 border border-success/30 rounded-xl">
                <div className="flex items-start gap-2 mb-2">
                  <span className="text-success text-lg leading-none mt-0.5">💡</span>
                  <h3 className="font-bold text-white">{t.title}</h3>
                </div>
                <p className="text-white/80 text-sm leading-relaxed">{t.body}</p>
                {t.mnemonic && (
                  <div className="mt-3 p-3 bg-bg-800 rounded-lg font-mono text-sm text-success border border-success/20">
                    ♫ {t.mnemonic}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Pitfalls */}
      {lesson.pitfalls && lesson.pitfalls.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-danger rounded-full" />
            Common Pitfalls
          </h2>
          <div className="p-4 bg-danger/5 border border-danger/30 rounded-xl space-y-2">
            {lesson.pitfalls.map((p, i) => (
              <div key={i} className="text-white/80 text-sm font-mono">
                {p}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Exam focus */}
      {lesson.examFocus && (
        <section className="mb-10">
          <div className="p-5 bg-gradient-to-br from-accent/15 to-accent/5 border border-accent/40 rounded-2xl">
            <div className="text-xs text-accent uppercase tracking-widest font-semibold mb-2">
              🎯 Exam focus
            </div>
            <p className="text-white/90 text-sm leading-relaxed">{lesson.examFocus}</p>
          </div>
        </section>
      )}

      {/* Nav */}
      <div className="flex gap-3 pt-4 border-t border-white/10">
        <button
          onClick={onPrev}
          disabled={!onPrev}
          className="flex-1 py-3 bg-bg-800 hover:bg-bg-700 border border-white/10 rounded-full font-semibold disabled:opacity-30 disabled:cursor-not-allowed"
        >
          ← Previous
        </button>
        <button
          onClick={onNext}
          disabled={!onNext}
          className="flex-1 py-3 bg-accent hover:bg-accent-hover rounded-full font-semibold disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
