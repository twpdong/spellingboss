import { useEffect, useMemo, useRef, useState } from 'react';
import { phase2Bank, shuffleArray, ChampionshipWord } from '../../data/championshipWords';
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
}

const WORD_SECONDS = 20;
const HIGHSCORE_KEY = 'spellingboss.phase2.highscore';

export function Phase2SuddenDeath({ onExit }: Props) {
  const { supported, speakSequence, cancel } = useSpeech();
  const { resolve } = useAccent();
  const pool = useMemo(() => shuffleArray(phase2Bank), []);
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [phase, setPhase] = useState<'reading' | 'answer' | 'eliminated'>('reading');
  const [survived, setSurvived] = useState(0);
  const [killer, setKiller] = useState<{ word: ChampionshipWord; answer: string } | null>(null);
  const [playingAccent, setPlayingAccent] = useState<Accent | null>(null);
  const [highScore, setHighScore] = useState<number>(() =>
    Number(localStorage.getItem(HIGHSCORE_KEY) || 0),
  );
  const inputRef = useRef<HTMLInputElement>(null);

  const current = pool[idx % pool.length];

  const readAloud = async (w: ChampionshipWord) => {
    setPhase('reading');
    const accent = resolve();
    setPlayingAccent(accent);
    await speakSequence([w.word, 600, w.word], accent);
    setPhase('answer');
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  useEffect(() => {
    if (phase === 'eliminated') return;
    setInput('');
    readAloud(current);
    return () => cancel();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  const submit = (timedOut = false) => {
    if (phase !== 'answer') return;
    const ok = !timedOut && isCorrect(input, current.word);
    cancel();
    if (ok) {
      setSurvived((s) => s + 1);
      setIdx((i) => i + 1);
    } else {
      setKiller({ word: current, answer: input });
      setPhase('eliminated');
      if (survived > highScore) {
        setHighScore(survived);
        localStorage.setItem(HIGHSCORE_KEY, String(survived));
      }
    }
  };

  const { remaining } = useTimer({
    seconds: WORD_SECONDS,
    active: phase === 'answer',
    onExpire: () => submit(true),
  });

  const restart = () => {
    setIdx(0);
    setSurvived(0);
    setKiller(null);
    setPhase('reading');
  };

  if (!supported) {
    return (
      <div className="p-6 text-center">
        <p className="text-danger font-semibold mb-2">Browser not supported</p>
        <button onClick={onExit} className="mt-4 px-4 py-2 bg-bg-700 rounded">Back</button>
      </div>
    );
  }

  if (phase === 'eliminated' && killer) {
    return (
      <div className="min-h-dvh px-5 pt-10 pb-8 max-w-lg mx-auto flex flex-col">
        <div className="text-center flex-1 flex flex-col justify-center">
          <div className="text-danger text-6xl mb-4">✗</div>
          <div className="text-danger tracking-[0.3em] text-sm font-bold mb-2">ELIMINATED</div>
          <div className="text-white/60 text-sm mb-8">Sudden Death · Phase 2</div>

          <div className="bg-bg-800 border border-white/10 rounded-xl p-5 mb-6">
            <div className="text-white/50 text-xs uppercase tracking-widest mb-2">You survived</div>
            <div className="text-5xl font-bold font-mono">{survived}</div>
            <div className="text-white/50 text-xs mt-1">word{survived === 1 ? '' : 's'}</div>
          </div>

          <div className="bg-bg-800 border border-danger/30 rounded-xl p-4 mb-6 text-left">
            <div className="text-white/50 text-xs uppercase tracking-widest mb-1">Correct spelling</div>
            <div className="font-mono text-2xl font-bold mb-1">{killer.word.word}</div>
            {killer.answer && (
              <div className="font-mono text-white/40 line-through text-sm">{killer.answer}</div>
            )}
            {killer.word.spellingTip && (
              <p className="text-white/70 text-sm mt-2">{killer.word.spellingTip}</p>
            )}
          </div>

          <div className="text-white/60 text-xs mb-6">
            High score: <span className="font-mono text-white">{Math.max(highScore, survived)}</span>
          </div>

          <div className="flex gap-3">
            <button onClick={restart} className="flex-1 py-3 bg-accent hover:bg-accent-hover rounded-full font-semibold">
              Try Again
            </button>
            <button onClick={onExit} className="flex-1 py-3 bg-bg-700 hover:bg-bg-600 rounded-full font-semibold">
              Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh flex flex-col px-5 pt-6 pb-8 max-w-lg mx-auto w-full">
      <div className="flex items-center justify-between mb-5 gap-2">
        <button onClick={onExit} className="text-white/60 hover:text-white text-sm shrink-0">← Exit</button>
        <div className="text-xs text-white/50 tracking-widest uppercase hidden sm:block">Sudden Death</div>
        <div className="flex items-center gap-2 shrink-0">
          <AccentChip currentlyPlaying={playingAccent ?? undefined} />
          <div className="text-xs font-mono text-white/50">HI {highScore}</div>
        </div>
      </div>

      <Timer remaining={remaining} total={WORD_SECONDS} />

      <div className="mt-5 flex items-center justify-between bg-bg-800 border border-white/10 rounded-lg px-4 py-2">
        <span className="text-xs text-white/50 uppercase tracking-widest">Survived</span>
        <span className="font-mono text-2xl font-bold text-success">{survived}</span>
      </div>

      <div className="flex-1 flex flex-col justify-center mt-8">
        {phase === 'reading' && (
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent text-sm font-medium animate-pulse-fast">
              <span className="inline-block w-2 h-2 rounded-full bg-accent" />
              Listen closely — no sentence
            </div>
            <p className="text-white/50 text-sm mt-6">Word spoken twice. One mistake = elimination.</p>
          </div>
        )}

        {phase === 'answer' && (
          <div>
            <p className="text-center text-white/60 text-sm mb-3">Spell the word</p>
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
              <AudioButton onClick={() => readAloud(current)} label="Replay" />
              <button
                onClick={() => submit()}
                className="px-6 py-2 bg-accent hover:bg-accent-hover rounded-full font-semibold"
              >
                Submit
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
