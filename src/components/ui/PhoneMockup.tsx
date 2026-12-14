"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { REEL_VIDEOS } from "@/config/videoData";
import "./phone-mockup.css";

const AUTO_SCROLL_MS = 12000;

export default function PhoneMockup() {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const chassisRef = useRef<HTMLDivElement>(null);

  const current = REEL_VIDEOS[index];

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + REEL_VIDEOS.length) % REEL_VIDEOS.length);
  }, []);

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % REEL_VIDEOS.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(goNext, AUTO_SCROLL_MS);
    return () => clearInterval(timer);
  }, [index, goNext]);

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

            <iframe
              key={current.id}
              src={`https://www.youtube.com/embed/${current.id}?autoplay=1&mute=1&playsinline=1&loop=1&playlist=${current.id}&rel=0&modestbranding=1`}
              title={current.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />

            <div className="absolute bottom-3 left-3 right-3 z-20 pointer-events-none bg-black/60 backdrop-blur-sm rounded-md px-2.5 py-1.5">
              <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest">
                {current.category} · {index + 1}/{REEL_VIDEOS.length}
              </span>
              <p className="text-xs font-bold text-white truncate">
                {current.title}
              </p>
            </div>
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
