"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { ChevronUp, ChevronDown, Volume2, VolumeX } from "lucide-react";
import { REEL_VIDEOS } from "@/config/videoData";
import { withBasePath } from "@/utils/path";
import { playClickSound, playSwipeHum } from "@/utils/audio";
import "./phone-mockup.css";

const getRandomDelay = () => 12000 + Math.floor(Math.random() * 8001);

interface PhoneMockupProps {
  activeIndex?: number;
  onSelectIndex?: (index: number) => void;
}

export default function PhoneMockup({ activeIndex, onSelectIndex }: PhoneMockupProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const index = activeIndex ?? internalIndex;
  const setIndex = useCallback(
    (updater: number | ((prev: number) => number)) => {
      const next = typeof updater === "function" ? updater(index) : updater;
      if (onSelectIndex) onSelectIndex(next);
      else setInternalIndex(next);
    },
    [index, onSelectIndex]
  );
  const [isMuted, setIsMuted] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const touchStartY = useRef<number | null>(null);
  const chassisRef = useRef<HTMLDivElement>(null);

  const current = REEL_VIDEOS[index];

  const postYT = useCallback((func: string, args: unknown[] = []) => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args }),
      "*"
    );
  }, []);

  const goPrev = useCallback(() => {
    playSwipeHum();
    setIndex((prev) => (prev - 1 + REEL_VIDEOS.length) % REEL_VIDEOS.length);
  }, [setIndex]);

  const goNext = useCallback(() => {
    playSwipeHum();
    setIndex((prev) => (prev + 1) % REEL_VIDEOS.length);
  }, [setIndex]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (!entry.isIntersecting) {
          postYT("pauseVideo");
          videoRef.current?.pause();
        } else {
          postYT("playVideo");
          videoRef.current?.play().catch(() => {});
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [postYT]);

  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(goNext, getRandomDelay());
    return () => clearTimeout(timer);
  }, [index, isVisible, goNext]);

  const toggleMute = () => {
    playClickSound();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) videoRef.current.muted = nextMuted;
    if (nextMuted) {
      postYT("mute");
    } else {
      postYT("unMute");
      postYT("setVolume", [0]);
      let vol = 0;
      const fade = setInterval(() => {
        vol += 20;
        postYT("setVolume", [Math.min(vol, 100)]);
        if (vol >= 100) clearInterval(fade);
      }, 60);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY.current === null) return;
    const diff = touchStartY.current - e.changedTouches[0].clientY;
    if (Math.abs(diff) > 40) diff > 0 ? goNext() : goPrev();
    touchStartY.current = null;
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
    <div ref={containerRef} className="relative flex flex-col md:flex-row items-center justify-center gap-4 select-none">
      <div className="iphone-stage" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
        <div ref={chassisRef} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} className="iphone-chassis">
          <span className="iphone-btn-power" aria-hidden="true" />
          <span className="iphone-btn-vol-up" aria-hidden="true" />
          <span className="iphone-btn-vol-down" aria-hidden="true" />

          <div className="iphone-screen">
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-20 border border-zinc-800" />
            <div className="iphone-glare" />

            {isVisible && current.localSrc ? (
              <video
                ref={videoRef}
                key={current.localSrc}
                src={withBasePath(current.localSrc)}
                autoPlay
                muted={isMuted}
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />
            ) : isVisible ? (
              <iframe
                ref={iframeRef}
                key={current.id}
                src={`https://www.youtube.com/embed/${current.id}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=0&enablejsapi=1&playsinline=1&loop=1&playlist=${current.id}&rel=0&modestbranding=1`}
                title={current.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                className="w-full h-full border-0 pointer-events-none scale-[1.35]"
              />
            ) : null}

            <div className="absolute bottom-3 left-3 right-3 z-20 pointer-events-none bg-black/65 backdrop-blur-sm rounded-md px-2.5 py-1.5">
              <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest">
                {current.category} · {index + 1}/{REEL_VIDEOS.length}
              </span>
              <p className="text-xs font-bold text-white truncate">{current.title}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Artistic Side Controls: Horizontal on mobile, Vertical on desktop */}
      <div className="flex flex-row md:flex-col items-center gap-3 z-20">
        <button type="button" onClick={goPrev} aria-label="Swipe up (previous reel)" className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-surface/90 border border-border hover:border-amber-400 text-zinc-200 hover:text-amber-400 transition-colors">
          <ChevronUp className="w-5 h-5" />
        </button>
        <button type="button" onClick={toggleMute} aria-label={isMuted ? "Unmute video" : "Mute video"} className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-surface/90 border border-amber-500/50 hover:border-amber-400 text-amber-400 transition-colors">
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
        <button type="button" onClick={goNext} aria-label="Swipe down (next reel)" className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-surface/90 border border-border hover:border-orange-400 text-zinc-200 hover:text-orange-400 transition-colors">
          <ChevronDown className="w-5 h-5" />
        </button>
        <span className="font-mono text-[10px] text-orange-400 bg-surface/90 border border-orange-500/30 px-2 py-1 rounded-full">
          0{index + 1}/0{REEL_VIDEOS.length}
        </span>
      </div>
    </div>
  );
}
