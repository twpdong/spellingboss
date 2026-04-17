import { useEffect, useRef, useState } from 'react';

interface UseTimerOpts {
  seconds: number;
  active: boolean;
  onExpire?: () => void;
  tickMs?: number;
}

export function useTimer({ seconds, active, onExpire, tickMs = 100 }: UseTimerOpts) {
  const [remaining, setRemaining] = useState(seconds);
  const startRef = useRef<number | null>(null);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    setRemaining(seconds);
    startRef.current = active ? performance.now() : null;
  }, [seconds, active]);

  useEffect(() => {
    if (!active) return;
    startRef.current = performance.now();
    const id = window.setInterval(() => {
      if (startRef.current == null) return;
      const elapsed = (performance.now() - startRef.current) / 1000;
      const left = Math.max(0, seconds - elapsed);
      setRemaining(left);
      if (left <= 0) {
        window.clearInterval(id);
        onExpireRef.current?.();
      }
    }, tickMs);
    return () => window.clearInterval(id);
  }, [active, seconds, tickMs]);

  const reset = () => {
    setRemaining(seconds);
    startRef.current = performance.now();
  };

  return { remaining, reset };
}
