import { Pause, Play } from 'lucide-react';

interface FloatingMusicPillProps {
  isPlaying: boolean;
  volume: number;
  onTogglePlay: () => void;
  onVolumeChange: (nextVolume: number) => void;
}

export function FloatingMusicPill({
  isPlaying,
  volume,
  onTogglePlay,
  onVolumeChange,
}: FloatingMusicPillProps) {
  return (
    <div
      role="region"
      aria-label="Music player"
      className="fixed bottom-4 right-4 z-40 flex items-center gap-3 rounded-full border border-gold-400/35 bg-midnight-950/90 py-2 pl-2.5 pr-4 shadow-[0_12px_36px_rgba(0,0,0,0.6)] backdrop-blur-md sm:bottom-5 sm:right-5"
    >
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause Look After You' : 'Play Look After You'}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold-400/60 bg-gold-400/12 text-gold-300 transition-colors hover:bg-gold-400/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 cursor-pointer"
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5 translate-x-[1px] fill-current" aria-hidden="true" />
        )}
      </button>

      <span className="text-xs font-medium text-parchment-50 whitespace-nowrap">
        Look After You
      </span>

      <input
        type="range"
        min={0}
        max={1}
        step={0.02}
        value={volume}
        aria-label="Music volume"
        onChange={(e) => onVolumeChange(Number(e.target.value))}
        className="music-slider hidden w-16 sm:block"
      />
    </div>
  );
}
