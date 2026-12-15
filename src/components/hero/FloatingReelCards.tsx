"use client";

import { REEL_VIDEOS } from "@/config/videoData";
import { playSwipeHum } from "@/utils/audio";

interface FloatingReelCardsProps {
  activeIndex: number;
  onSelect: (index: number) => void;
}

export default function FloatingReelCards({ activeIndex, onSelect }: FloatingReelCardsProps) {
  const featured = REEL_VIDEOS.slice(0, 3);

  return (
    <div className="flex flex-row lg:flex-col gap-2.5 justify-center z-20">
      {featured.map((reel, idx) => {
        const isActive = activeIndex === idx;
        return (
          <button
            key={reel.id}
            type="button"
            onClick={() => {
              playSwipeHum();
              onSelect(idx);
            }}
            className={`group flex items-center gap-2.5 p-1.5 pr-3 rounded-lg border backdrop-blur-md text-left transition-all min-h-[44px] ${
              isActive
                ? "bg-orange-500/15 border-orange-400 shadow-lg shadow-orange-500/10"
                : "bg-surface/80 border-border/80 hover:border-orange-400/60"
            }`}
          >
            <img
              src={`https://i.ytimg.com/vi/${reel.id}/hqdefault.jpg`}
              alt={reel.title}
              loading="lazy"
              decoding="async"
              className="w-9 h-12 rounded object-cover shrink-0"
            />
            <div className="hidden sm:block max-w-[120px]">
              <span className="block font-mono text-[9px] text-orange-400 uppercase tracking-widest">
                REEL 0{idx + 1}
              </span>
              <span className="block text-[11px] font-bold text-zinc-100 truncate">
                {reel.title}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
