"use client";

import { ChevronUp, ChevronDown, Volume2, VolumeX } from "lucide-react";

interface PhoneControlsProps {
  index: number;
  total: number;
  isMuted: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggleMute: () => void;
}

export default function PhoneControls({
  index,
  total,
  isMuted,
  onPrev,
  onNext,
  onToggleMute,
}: PhoneControlsProps) {
  return (
    <div className="flex flex-row md:flex-col items-center gap-3 z-20">
      <button
        type="button"
        onClick={onPrev}
        aria-label="Swipe up (previous reel)"
        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-surface/90 border border-border hover:border-orange-400 text-zinc-200 hover:text-orange-400 transition-colors"
      >
        <ChevronUp className="w-5 h-5" />
      </button>

      <div className="relative flex items-center">
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-surface/90 border border-orange-500/50 hover:border-orange-400 text-orange-400 transition-colors"
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
        {isMuted && (
          <span className="hidden md:inline-block absolute left-full ml-2.5 whitespace-nowrap font-mono text-[10px] text-orange-300 bg-[#121214]/90 border border-orange-500/30 px-2 py-0.5 rounded-full pointer-events-none animate-[pulse_2.2s_ease-in-out_infinite]">
            Make some noise
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={onNext}
        aria-label="Swipe down (next reel)"
        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-surface/90 border border-border hover:border-orange-400 text-zinc-200 hover:text-orange-400 transition-colors"
      >
        <ChevronDown className="w-5 h-5" />
      </button>

      <span className="font-mono text-[10px] text-orange-400 bg-surface/90 border border-orange-500/30 px-2 py-1 rounded-full">
        {String(index + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
      </span>
    </div>
  );
}
