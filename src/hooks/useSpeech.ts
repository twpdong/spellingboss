import { useCallback, useEffect, useRef, useState } from 'react';
import { pickVoice, speechConfig } from '../utils/speechConfig';

export function useSpeech() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [supported] = useState(() => typeof window !== 'undefined' && 'speechSynthesis' in window);
  const cancelRef = useRef(false);

  useEffect(() => {
    if (!supported) return;
    const load = () => setVoices(window.speechSynthesis.getVoices());
    load();
    window.speechSynthesis.onvoiceschanged = load;
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [supported]);

  const speakOnce = useCallback(
    (text: string): Promise<void> =>
      new Promise((resolve) => {
        if (!supported) return resolve();
        const utter = new SpeechSynthesisUtterance(text);
        const voice = pickVoice(voices);
        if (voice) utter.voice = voice;
        utter.lang = speechConfig.lang;
        utter.rate = speechConfig.rate;
        utter.pitch = speechConfig.pitch;
        utter.volume = speechConfig.volume;
        utter.onend = () => resolve();
        utter.onerror = () => resolve();
        window.speechSynthesis.speak(utter);
      }),
    [voices, supported],
  );

  const wait = (ms: number) =>
    new Promise<void>((resolve) => {
      const t = setTimeout(resolve, ms);
      if (cancelRef.current) clearTimeout(t);
    });

  const cancel = useCallback(() => {
    if (!supported) return;
    cancelRef.current = true;
    window.speechSynthesis.cancel();
    setTimeout(() => (cancelRef.current = false), 50);
  }, [supported]);

  const speakSequence = useCallback(
    async (parts: Array<string | number>) => {
      for (const p of parts) {
        if (cancelRef.current) break;
        if (typeof p === 'number') await wait(p);
        else await speakOnce(p);
      }
    },
    [speakOnce],
  );

  return { supported, speakOnce, speakSequence, cancel };
}
