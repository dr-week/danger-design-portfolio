"use client";

import { REEL_VIDEOS, type ReelVideo } from "@/config/videoData";
import { playSwipeHum } from "@/utils/audio";
import "./reel-dock.css";

interface FloatingReelCardsProps {
  playlist?: ReelVideo[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export default function FloatingReelCards({ playlist = REEL_VIDEOS, activeIndex, onSelect }: FloatingReelCardsProps) {
  const total = playlist.length;
  const slots = [
    { offset: -1, idx: (activeIndex - 1 + total) % total },
    { offset: 0, idx: activeIndex },
    { offset: 1, idx: (activeIndex + 1) % total },
  ];

  return (
    <div
      className="reel-dock-mask hidden sm:flex lg:flex-col gap-2.5 z-20 px-2 py-4 lg:py-6 overflow-x-auto lg:overflow-visible max-w-full"
      aria-label="Reel selector"
    >
      {slots.map(({ offset, idx }) => {
        const video = playlist[idx];
        const isActive = offset === 0;
        return (
          <button
            key={`${offset}-${video.id}`}
            type="button"
            onClick={() => {
              playSwipeHum();
              onSelect(idx);
            }}
            className={`reel-dock-card group flex items-center gap-2.5 p-2 rounded-xl backdrop-blur-md text-left shrink-0 cursor-pointer ${
              isActive
                ? "reel-dock-card-active opacity-100 translate-y-0"
                : "opacity-60 hover:opacity-95"
            }`}
          >
            <img
              src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
              alt={video.title}
              loading="lazy"
              className="w-9 h-12 rounded-md object-cover shrink-0 border border-white/10"
            />
            <div className="min-w-[104px] pr-1">
              <span
                className={`block font-mono text-[9px] uppercase tracking-widest ${
                  isActive ? "text-orange-400" : "text-zinc-500"
                }`}
              >
                REEL {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="block text-[11px] font-bold text-zinc-100 whitespace-nowrap">
                {video.title}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
