'use client';

interface MacWindowBarProps {
  title: string;
  rightText?: string;
  minimized: boolean;
  isFullscreen: boolean;
  onClose: () => void;
  onToggleMinimize: () => void;
  onToggleFullscreen: () => void;
}

export default function MacWindowBar({
  title,
  rightText,
  minimized,
  isFullscreen,
  onClose,
  onToggleMinimize,
  onToggleFullscreen,
}: MacWindowBarProps) {
  return (
    <div
      className={`relative z-10 flex items-center justify-between gap-2 ${
        minimized ? 'pb-0' : 'border-b border-(--border)/80 pb-3.5'
      }`}
    >
      {/* Traffic Lights: Red = Close/Reset, Yellow = Minimize, Green = Fullscreen */}
      <div className="group flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={onClose}
          title="Close / Reset window"
          aria-label="Close or reset window"
          className="flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full bg-[#FF5F56] text-[10px] font-bold leading-none text-black/75 shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.2)] transition-transform active:scale-90 sm:h-3 sm:w-3 sm:hover:scale-110"
        >
          <span className="opacity-70 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
            ×
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleMinimize}
          title={minimized ? 'Expand window' : 'Minimize window'}
          aria-label={minimized ? 'Expand window' : 'Minimize window'}
          className="flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full bg-[#FFBD2E] text-[10px] font-bold leading-none text-black/75 shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.2)] transition-transform active:scale-90 sm:h-3 sm:w-3 sm:hover:scale-110"
        >
          <span className="opacity-70 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
            −
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleFullscreen}
          title={isFullscreen ? 'Exit fullscreen' : 'Open fullscreen'}
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Open fullscreen'}
          className="flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full bg-[#27C93F] text-[10px] font-bold leading-none text-black/75 shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.2)] transition-transform active:scale-90 sm:h-3 sm:w-3 sm:hover:scale-110"
        >
          <span className="opacity-70 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
            {isFullscreen ? '↙' : '+'}
          </span>
        </button>
      </div>

      {/* Window Filename Pill — Visible on BOTH Mobile & Desktop */}
      <button
        type="button"
        onClick={minimized ? onToggleMinimize : undefined}
        className={`inline-flex min-w-0 items-center gap-1.5 rounded-md border border-(--border)/80 bg-(--bg)/80 px-2.5 py-0.5 font-mono text-[10px] text-(--text-secondary) ${
          minimized ? 'cursor-pointer hover:border-(--accent-border) hover:text-(--text-primary)' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)" />
        <span className="max-w-[130px] truncate sm:max-w-[200px]">{title}</span>
      </button>

      {/* Right Status / Action */}
      {minimized ? (
        <button
          type="button"
          onClick={onToggleMinimize}
          className="shrink-0 cursor-pointer font-mono text-[10px] font-medium text-(--accent) hover:underline"
        >
          expand ↗
        </button>
      ) : (
        <span className="hidden shrink-0 font-mono text-[10px] text-(--accent) sm:inline sm:text-[11px]">
          {isFullscreen ? 'ESC to exit' : rightText ?? 'live'}
        </span>
      )}
    </div>
  );
}