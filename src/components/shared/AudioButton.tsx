interface Props {
  onClick: () => void;
  label?: string;
  disabled?: boolean;
}

export function AudioButton({ onClick, label = 'Replay', disabled }: Props) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bg-700 hover:bg-bg-600 border border-white/10 text-sm font-medium text-white/90 disabled:opacity-40 disabled:cursor-not-allowed transition"
    >
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden>
        <path d="M3 10v4a1 1 0 0 0 1 1h3l4 4V5L7 9H4a1 1 0 0 0-1 1zm13.54.88a5 5 0 0 1 0 2.24l1.47 1.47a7 7 0 0 0 0-5.18l-1.47 1.47z" />
      </svg>
      {label}
    </button>
  );
}
