import { useEffect, useMemo, useRef, useState } from 'react';
import { phase3Bank, shuffleArray, ChampionshipWord } from '../../data/championshipWords';
import { useTimer } from '../../hooks/useTimer';
import { isCorrect } from '../../utils/scoring';
import { Timer } from '../shared/Timer';

interface Props {
  onExit: () => void;
}

const ROUND_SECONDS = 60;
const HIGHSCORE_KEY = 'spellingboss.phase3.highscore';

type Log = { word: string; input: string; correct: boolean; skipped?: boolean };

export function Phase3SpeedSpell({ onExit }: Props) {
  const [started, setStarted] = useState(false);
  const pool = useMemo(() => shuffleArray(phase3Bank), [started]);
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [log, setLog] = useState<Log[]>([]);
  const [done, setDone] = useState(false);
  const [flash, setFlash] = useState<'ok' | 'fail' | null>(null);
  const [highScore, setHighScore] = useState<number>(() =>
    Number(localStorage.getItem(HIGHSCORE_KEY) || 0),
  );
  const inputRef = useRef<HTMLInputElement>(null);

  const current: ChampionshipWord = pool[idx % pool.length];

  const finish = () => {
    setDone(true);
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem(HIGHSCORE_KEY, String(score));
    }
  };

  const { remaining } = useTimer({
    seconds: ROUND_SECONDS,
    active: started && !done,
    onExpire: finish,
  });

  useEffect(() => {
    if (started && !done) setTimeout(() => inputRef.current?.focus(), 50);
  }, [started, done, idx]);

  const advance = (entry: Log) => {
    setLog((l) => [...l, entry]);
    setInput('');
    setIdx((i) => i + 1);
  };

  const submit = () => {
    if (done) return;
    const ok = isCorrect(input, current.word);
    if (ok) {
      setScore((s) => s + 1);
      setFlash('ok');
      advance({ word: current.word, input, correct: true });
    } else {
      setFlash('fail');
      advance({ word: current.word, input, correct: false });
    }
    setTimeout(() => setFlash(null), 180);
  };

  const skip = () => {
    if (done) return;
    advance({ word: current.word, input: '', correct: false, skipped: true });
  };

  if (!started) {
    return (
      <div className="min-h-dvh px-5 pt-10 pb-8 max-w-lg mx-auto flex flex-col">
        <button onClick={onExit} className="text-white/60 text-sm self-start mb-8">← Exit</button>
        <div className="flex-1 flex flex-col justify-center text-center">
          <div className="text-xs uppercase tracking-widest text-white/50 mb-1">Phase 3</div>
          <h1 className="text-4xl font-bold mb-3">Speed Spell</h1>
          <p className="text-white/70 mb-6 max-w-sm mx-auto">
            Read the definition, type the word, press <span className="font-mono bg-bg-700 px-2 py-0.5 rounded">Enter</span>.
            60 seconds. Most correct wins.
          </p>
          <div className="bg-bg-800 border border-white/10 rounded-xl p-4 mb-8 text-left max-w-sm mx-auto w-full">
            <div className="text-white/50 text-xs uppercase tracking-widest mb-1">High score</div>
            <div className="font-mono text-3xl font-bold">{highScore}</div>
          </div>
          <button
            onClick={() => setStarted(true)}
            className="mx-auto px-10 py-4 bg-accent hover:bg-accent-hover rounded-full font-bold text-lg"
          >
            Start
          </button>
        </div>
      </div>
    );
  }

  if (done) {
    const correct = log.filter((l) => l.correct).length;
    return (
      <div className="min-h-dvh px-5 pt-10 pb-8 max-w-lg mx-auto">
        <div className="text-center mb-8">
          <div className="text-xs uppercase tracking-widest text-white/50">Phase 3 · Speed Spell</div>
          <h1 className="text-3xl font-bold mt-1">Time's Up</h1>
          <div className="mt-6 inline-flex items-center justify-center w-32 h-32 rounded-full bg-bg-800 border-4 border-accent/40">
            <div>
              <div className="text-5xl font-bold font-mono">{correct}</div>
              <div className="text-xs text-white/50 mt-1">correct</div>
            </div>
          </div>
          <div className="mt-4 text-white/60 text-sm">
            High score: <span className="font-mono text-white">{highScore}</span>
          </div>
        </div>
        <div className="space-y-2 mb-8">
          {log.map((l, i) => (
            <div
              key={i}
              className={`flex items-center justify-between px-4 py-2 rounded-lg border text-sm ${
                l.correct
                  ? 'bg-success/5 border-success/30'
                  : 'bg-danger/5 border-danger/30'
              }`}
            >
              <div className="font-mono">
                <span className={l.correct ? 'text-success' : 'text-danger'}>
                  {l.correct ? '✓' : l.skipped ? '»' : '✗'}
                </span>{' '}
                <span className="font-semibold">{l.word}</span>
              </div>
              {!l.correct && !l.skipped && l.input && (
                <div className="font-mono text-xs text-white/50">{l.input}</div>
              )}
            </div>
          ))}
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => {
              setStarted(false);
              setDone(false);
              setIdx(0);
              setInput('');
              setScore(0);
              setLog([]);
            }}
            className="flex-1 py-3 bg-accent hover:bg-accent-hover rounded-full font-semibold"
          >
            Play Again
          </button>
          <button onClick={onExit} className="flex-1 py-3 bg-bg-700 hover:bg-bg-600 rounded-full font-semibold">
            Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-dvh flex flex-col px-5 pt-6 pb-8 max-w-lg mx-auto w-full transition-colors ${
        flash === 'ok' ? 'bg-success/10' : flash === 'fail' ? 'bg-danger/10' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-5">
        <button onClick={onExit} className="text-white/60 hover:text-white text-sm">← Exit</button>
        <div className="text-xs text-white/50 tracking-widest uppercase">Phase 3 · Speed</div>
        <div className="font-mono text-xl font-bold text-success">{score}</div>
      </div>

      <Timer remaining={remaining} total={ROUND_SECONDS} />

      <div className="flex-1 flex flex-col justify-center mt-6">
        <div className="text-center mb-6">
          <div className="text-xs text-accent uppercase tracking-widest mb-2">
            {current.partOfSpeech}
          </div>
          <p className="text-xl text-white/90 leading-snug max-w-md mx-auto">
            {current.definition}
          </p>
        </div>

        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') submit();
          }}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className="w-full text-center font-mono text-3xl tracking-wider py-4 bg-bg-800 border-2 border-white/10 focus:border-accent rounded-xl outline-none"
          placeholder="type & press Enter"
        />

        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            onClick={skip}
            className="px-5 py-2 bg-bg-700 hover:bg-bg-600 border border-white/10 rounded-full text-sm font-medium"
          >
            Skip →
          </button>
          <button
            onClick={submit}
            className="px-6 py-2 bg-accent hover:bg-accent-hover rounded-full font-semibold"
          >
            Enter
          </button>
        </div>
      </div>
    </div>
  );
}
