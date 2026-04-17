interface TimerProps {
  remaining: number;
  total: number;
}

export function Timer({ remaining, total }: TimerProps) {
  const pct = Math.max(0, Math.min(1, remaining / total));
  const low = remaining <= 5;
  const color = low ? 'bg-danger' : remaining <= total / 2 ? 'bg-warn' : 'bg-accent';
  const text = low ? 'text-danger' : 'text-white';
  return (
    <div className="w-full">
      <div className="flex items-baseline justify-between mb-1">
        <span className="text-xs uppercase tracking-widest text-white/50">Time</span>
        <span className={`font-mono text-xl tabular-nums ${text} ${low ? 'animate-pulse-fast' : ''}`}>
          {remaining.toFixed(1)}s
        </span>
      </div>
      <div className="h-1.5 w-full bg-bg-700 rounded-full overflow-hidden">
        <div
          className={`h-full ${color} transition-all duration-100 ease-linear`}
          style={{ width: `${pct * 100}%` }}
        />
      </div>
    </div>
  );
}
