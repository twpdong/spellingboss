import { useEffect, useMemo, useRef, useState } from 'react';
import { phase1Bank, shuffleArray, ChampionshipWord } from '../../data/championshipWords';
import { useSpeech } from '../../hooks/useSpeech';
import { useTimer } from '../../hooks/useTimer';
import { isCorrect } from '../../utils/scoring';
import { Timer } from '../shared/Timer';
import { AudioButton } from '../shared/AudioButton';
import { AccentChip } from '../shared/AccentChip';
import { useAccent } from '../../context/AccentContext';
import type { Accent } from '../../data/audioManifest';

interface Props {
  onExit: () => void;
  wordCount?: number;
}

type Result = { word: ChampionshipWord; answer: string; correct: boolean };

const WORD_SECONDS = 20;

export function Phase1Dictation({ onExit, wordCount = 12 }: Props) {
  const { supported, speakSequence, cancel } = useSpeech();
  const { resolve } = useAccent();
  const words = useMemo(() => shuffleArray(phase1Bank).slice(0, wordCount), [wordCount]);
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [results, setResults] = useState<Result[]>([]);
  const [phase, setPhase] = useState<'reading' | 'answer' | 'reveal' | 'done'>('reading');
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null);
  const [playingAccent, setPlayingAccent] = useState<Accent | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const current = words[idx];

  const readAloud = async (w: ChampionshipWord) => {
    setPhase('reading');
    const accent = resolve();
    setPlayingAccent(accent);
    await speakSequence([w.word, 500, w.word, 1000, w.exampleSentence, 500, w.exampleSentence], accent);
    setPhase('answer');
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  useEffect(() => {
    if (!current) return;
    setInput('');
    setLastCorrect(null);
    readAloud(current);
    return () => cancel();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  const submit = (timedOut = false) => {
    if (!current || phase === 'reveal' || phase === 'done') return;
    const ok = !timedOut && isCorrect(input, current.word);
    setLastCorrect(ok);
    setResults((r) => [...r, { word: current, answer: input, correct: ok }]);
    setPhase('reveal');
    cancel();
  };

  const next = () => {
    if (idx + 1 >= words.length) setPhase('done');
    else setIdx((i) => i + 1);
  };

  const { remaining } = useTimer({
    seconds: WORD_SECONDS,
    active: phase === 'answer',
    onExpire: () => submit(true),
  });

  if (!supported) {
    return (
      <div className="p-6 text-center">
        <p className="text-danger font-semibold mb-2">Browser not supported</p>
        <p className="text-white/70 text-sm">Please use Chrome or Edge for audio dictation.</p>
        <button onClick={onExit} className="mt-4 px-4 py-2 bg-bg-700 rounded">Back</button>
      </div>
    );
  }

  if (phase === 'done') {
    const correct = results.filter((r) => r.correct).length;
    return (
      <ResultsView
        title="Phase 1 Complete"
        subtitle="Multiple Mind Benders"
        correct={correct}
        total={results.length}
        results={results}
        onRestart={() => {
          setIdx(0);
          setResults([]);
          setPhase('reading');
        }}
        onExit={onExit}
      />
    );
  }

  return (
    <div className="min-h-dvh flex flex-col px-5 pt-6 pb-8 max-w-lg mx-auto w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-5 gap-2">
        <button onClick={onExit} className="text-white/60 hover:text-white text-sm shrink-0">← Exit</button>
        <div className="text-xs text-white/50 tracking-widest uppercase hidden sm:block">Phase 1 · Dictation</div>
        <div className="flex items-center gap-2 shrink-0">
          <AccentChip currentlyPlaying={playingAccent ?? undefined} />
          <div className="text-sm font-mono text-white/80">
            {idx + 1}/{words.length}
          </div>
        </div>
      </div>

      {/* Timer */}
      <Timer remaining={remaining} total={WORD_SECONDS} />

      {/* Body */}
      <div className="flex-1 flex flex-col justify-center mt-8">
        {phase === 'reading' && (
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium animate-pulse-fast">
              <span className="inline-block w-2 h-2 rounded-full bg-accent" />
              Listening… the judge is reading
            </div>
            <p className="text-white/50 text-sm mt-6">Word twice → sentence twice</p>
          </div>
        )}

        {phase === 'answer' && (
          <div>
            <p className="text-center text-white/60 text-sm mb-3">Type the word you just heard</p>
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
              placeholder="_____"
            />
            <div className="mt-5 flex items-center justify-center gap-3">
              <AudioButton onClick={() => current && readAloud(current)} label="Replay" />
              <button
                onClick={() => submit()}
                className="px-6 py-2 bg-accent hover:bg-accent-hover rounded-full font-semibold"
              >
                Submit
              </button>
            </div>
          </div>
        )}

        {phase === 'reveal' && current && (
          <div
            className={`text-center ${lastCorrect ? 'animate-pop-in' : 'animate-shake'}`}
          >
            <div
              className={`text-sm font-semibold tracking-widest uppercase mb-2 ${
                lastCorrect ? 'text-success' : 'text-danger'
              }`}
            >
              {lastCorrect ? '✓ Correct' : '✗ Incorrect'}
            </div>
            <div className="font-mono text-4xl font-bold mb-2">{current.word}</div>
            {!lastCorrect && input && (
              <div className="font-mono text-white/50 line-through mb-3">{input || '(empty)'}</div>
            )}
            {current.spellingTip && (
              <p className="text-white/70 text-sm max-w-sm mx-auto">{current.spellingTip}</p>
            )}
            <button
              onClick={next}
              className="mt-6 px-8 py-3 bg-accent hover:bg-accent-hover rounded-full font-semibold"
            >
              {idx + 1 >= words.length ? 'See Results' : 'Next Word →'}
            </button>
          </div>
        )}
      </div>

      {/* Footer score */}
      <div className="mt-6 text-center text-white/50 text-sm font-mono">
        Score: {results.filter((r) => r.correct).length} / {results.length}
      </div>
    </div>
  );
}

function ResultsView(props: {
  title: string;
  subtitle: string;
  correct: number;
  total: number;
  results: Result[];
  onRestart: () => void;
  onExit: () => void;
}) {
  const pct = props.total ? Math.round((props.correct / props.total) * 100) : 0;
  return (
    <div className="min-h-dvh px-5 pt-10 pb-8 max-w-lg mx-auto">
      <div className="text-center mb-8">
        <div className="text-xs uppercase tracking-widest text-white/50">{props.subtitle}</div>
        <h1 className="text-3xl font-bold mt-1">{props.title}</h1>
        <div className="mt-6 inline-flex items-center justify-center w-32 h-32 rounded-full bg-bg-800 border-4 border-accent/40">
          <div>
            <div className="text-4xl font-bold font-mono">{pct}%</div>
            <div className="text-xs text-white/50 mt-1">
              {props.correct}/{props.total}
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-2 mb-8">
        {props.results.map((r, i) => (
          <div
            key={i}
            className={`flex items-center justify-between px-4 py-3 rounded-lg border ${
              r.correct
                ? 'bg-success/5 border-success/30'
                : 'bg-danger/5 border-danger/30'
            }`}
          >
            <div className="font-mono">
              <span className={r.correct ? 'text-success' : 'text-danger'}>
                {r.correct ? '✓' : '✗'}
              </span>{' '}
              <span className="font-semibold">{r.word.word}</span>
            </div>
            {!r.correct && (
              <div className="font-mono text-xs text-white/50">
                you wrote: {r.answer || '—'}
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="flex gap-3">
        <button
          onClick={props.onRestart}
          className="flex-1 py-3 bg-accent hover:bg-accent-hover rounded-full font-semibold"
        >
          Try Again
        </button>
        <button
          onClick={props.onExit}
          className="flex-1 py-3 bg-bg-700 hover:bg-bg-600 rounded-full font-semibold"
        >
          Home
        </button>
      </div>
    </div>
  );
}
