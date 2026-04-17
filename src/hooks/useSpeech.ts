import { useCallback, useEffect, useRef, useState } from 'react';
import { audioManifest, textHash, Accent } from '../data/audioManifest';
import { pickVoice, speechConfig } from '../utils/speechConfig';

/**
 * Speech hook.
 *
 * Tries pre-generated MP3 via audioManifest first; falls back to Web Speech API
 * if the clip is missing (e.g., brand-new word not yet generated, or manifest
 * drift). Callers pass an optional accent — when omitted, the browser's
 * default voice is used.
 *
 * Sequence parts: strings are spoken; numbers are pauses in ms.
 */
export function useSpeech() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [supported] = useState(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window,
  );
  const cancelRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!supported) return;
    const load = () => setVoices(window.speechSynthesis.getVoices());
    load();
    window.speechSynthesis.onvoiceschanged = load;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [supported]);

  const lookupUrl = (text: string, accent?: Accent): string | null => {
    if (!accent) return null;
    const entry = audioManifest[textHash(text)];
    return entry?.[accent] ?? null;
  };

  const playMp3 = (url: string): Promise<void> =>
    new Promise((resolve) => {
      const el = new Audio(url);
      audioRef.current = el;
      el.onended = () => resolve();
      el.onerror = () => resolve();
      el.play().catch(() => resolve());
    });

  const speakWebSpeech = (text: string, accent?: Accent): Promise<void> =>
    new Promise((resolve) => {
      if (!supported) return resolve();
      const utter = new SpeechSynthesisUtterance(text);
      const voice = pickVoice(voices, accent);
      if (voice) utter.voice = voice;
      utter.lang = accent ?? speechConfig.lang;
      utter.rate = speechConfig.rate;
      utter.pitch = speechConfig.pitch;
      utter.volume = speechConfig.volume;
      utter.onend = () => resolve();
      utter.onerror = () => resolve();
      window.speechSynthesis.speak(utter);
    });

  const speakOnce = useCallback(
    async (text: string, accent?: Accent): Promise<void> => {
      const url = lookupUrl(text, accent);
      if (url) return playMp3(url);
      return speakWebSpeech(text, accent);
    },
    [voices, supported],
  );

  const wait = (ms: number) =>
    new Promise<void>((resolve) => {
      const t = setTimeout(resolve, ms);
      if (cancelRef.current) clearTimeout(t);
    });

  const cancel = useCallback(() => {
    cancelRef.current = true;
    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.src = '';
      } catch {}
      audioRef.current = null;
    }
    if (supported) window.speechSynthesis.cancel();
    setTimeout(() => (cancelRef.current = false), 50);
  }, [supported]);

  const speakSequence = useCallback(
    async (parts: Array<string | number>, accent?: Accent) => {
      cancelRef.current = false;
      for (const p of parts) {
        if (cancelRef.current) break;
        if (typeof p === 'number') await wait(p);
        else await speakOnce(p, accent);
      }
    },
    [speakOnce],
  );

  return { supported, speakOnce, speakSequence, cancel };
}
