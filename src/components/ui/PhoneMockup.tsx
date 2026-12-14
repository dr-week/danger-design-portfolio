"use client";

import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { REEL_VIDEOS } from "@/config/videoData";

export default function PhoneMockup() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const current = REEL_VIDEOS[index];

  const goPrev = () => {
    setIsPlaying(false);
    setIndex((prev) => (prev - 1 + REEL_VIDEOS.length) % REEL_VIDEOS.length);
  };

  const goNext = () => {
    setIsPlaying(false);
    setIndex((prev) => (prev + 1) % REEL_VIDEOS.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      diff > 0 ? goNext() : goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <div className="relative flex items-center justify-center gap-3 md:gap-4 select-none">
      {/* Left Skip Button (min 44x44px) */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous video"
        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-surface/90 border border-border hover:border-amber-400 text-zinc-200 hover:text-amber-400 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* 3D Tilted Phone Frame */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-[240px] sm:w-[260px] aspect-[9/16] rounded-[2rem] border-2 border-zinc-700/80 bg-zinc-950 p-2 shadow-2xl transition-transform duration-500 hover:rotate-0 md:-rotate-2"
      >
        {/* Dynamic Island Notch */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-20 border border-zinc-800" />

        {/* Screen */}
        <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden bg-black">
          {isPlaying ? (
            <iframe
              src={`https://www.youtube.com/embed/${current.id}?autoplay=1&rel=0&playsinline=1`}
              title={current.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label={`Play ${current.title}`}
              className="group relative w-full h-full flex items-center justify-center text-left"
            >
              <img
                src={`https://i.ytimg.com/vi/${current.id}/hqdefault.jpg`}
                alt={current.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-14 h-14 rounded-full bg-amber-500/90 group-hover:bg-amber-400 text-black flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </span>
              </div>
              <div className="absolute bottom-4 left-3 right-3 z-10">
                <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest">
                  {current.category}
                </span>
                <p className="text-xs font-bold text-white line-clamp-2 mt-0.5">
                  {current.title}
                </p>
              </div>
            </button>
          )}
        </div>
      </div>

      {/* Right Skip Button (min 44x44px) */}
      <button
        type="button"
        onClick={goNext}
        aria-label="Next video"
        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-surface/90 border border-border hover:border-amber-400 text-zinc-200 hover:text-amber-400 transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
