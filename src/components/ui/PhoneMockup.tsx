"use client";

import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { REEL_VIDEOS } from "@/config/videoData";
import "./phone-mockup.css";

export default function PhoneMockup() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const chassisRef = useRef<HTMLDivElement>(null);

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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth <= 768 || !chassisRef.current) return;
    const rect = chassisRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    chassisRef.current.style.setProperty("--ry", `${(-15 + x * 14).toFixed(2)}deg`);
    chassisRef.current.style.setProperty("--rx", `${(5 - y * 10).toFixed(2)}deg`);
  };

  const handleMouseLeave = () => {
    if (!chassisRef.current) return;
    chassisRef.current.style.setProperty("--ry", "-15deg");
    chassisRef.current.style.setProperty("--rx", "5deg");
  };

  return (
    <div className="relative flex items-center justify-center gap-3 md:gap-5 select-none">
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous video"
        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-surface/90 border border-border hover:border-amber-400 text-zinc-200 hover:text-amber-400 transition-colors z-20"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div
        className="iphone-stage"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div
          ref={chassisRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="iphone-chassis"
        >
          <span className="iphone-btn-power" aria-hidden="true" />
          <span className="iphone-btn-vol-up" aria-hidden="true" />
          <span className="iphone-btn-vol-down" aria-hidden="true" />

          <div className="iphone-screen">
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-20 border border-zinc-800" />
            <div className="iphone-glare" />

            {isPlaying ? (
              <iframe
                src={`https://www.youtube.com/embed/${current.id}?autoplay=1&mute=0&playsinline=1&loop=1&playlist=${current.id}&rel=0&modestbranding=1`}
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
                  className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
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
      </div>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next video"
        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-surface/90 border border-border hover:border-amber-400 text-zinc-200 hover:text-amber-400 transition-colors z-20"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
