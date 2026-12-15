"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { REEL_VIDEOS, getRandomReelIndex, type ReelVideo } from "@/config/videoData";
import { useYoutubePlayer } from "@/hooks/useYoutubePlayer";
import { playClickSound, playSwipeHum } from "@/utils/audio";
import PhoneControls from "./PhoneControls";
import PhoneScreen from "./PhoneScreen";
import "./phone-mockup.css";

const getRandomDelay = () => 12000 + Math.floor(Math.random() * 8001);

interface PhoneMockupProps {
  playlist?: ReelVideo[];
  activeIndex?: number;
  onSelectIndex?: (index: number) => void;
  onRestricted?: (failedId: string) => void;
}

export default function PhoneMockup({ playlist = REEL_VIDEOS, activeIndex, onSelectIndex, onRestricted }: PhoneMockupProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const index = activeIndex ?? internalIndex;
  const setIndex = useCallback((updater: number | ((prev: number) => number)) => {
    const next = typeof updater === "function" ? updater(index) : updater;
    onSelectIndex ? onSelectIndex(next) : setInternalIndex(next);
  }, [index, onSelectIndex]);
  const [isMuted, setIsMuted] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [localPlaying, setLocalPlaying] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const touchStartX = useRef<number | null>(null);
  const chassisRef = useRef<HTMLDivElement>(null);
  const total = playlist.length;
  const current = playlist[index % total];
  const prevId = playlist[(index - 1 + total) % total].id;
  const nextId = playlist[(index + 1) % total].id;

  const { hostRef: ytHostRef, isPlaying: ytPlaying, playNow } = useYoutubePlayer(
    current.id, prevId, nextId, isVisible, isMuted, !current.localSrc, onRestricted
  );

  const step = useCallback((compute: (prev: number) => number) => {
    playSwipeHum();
    setLocalPlaying(false);
    setIndex(compute);
  }, [setIndex]);

  const goPrev = useCallback(() => step((p) => (p - 1 + total) % total), [step, total]);
  const goNext = useCallback(() => step((p) => (p + 1) % total), [step, total]);
  const goRandom = useCallback(() => step((p) => getRandomReelIndex(p, total)), [step, total]);

  useEffect(() => {
    if (activeIndex === undefined) setInternalIndex(getRandomReelIndex());
  }, [activeIndex]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
        if (!entry.isIntersecting) videoRef.current?.pause();
        else videoRef.current?.play().catch(() => {});
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => { if (!document.hidden) goRandom(); }, getRandomDelay());
    return () => clearTimeout(timer);
  }, [index, isVisible, goRandom]);

  const toggleMute = () => {
    playClickSound();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) videoRef.current.muted = nextMuted;
  };

  const handleTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? goNext() : goPrev();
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
    chassisRef.current?.style.setProperty("--ry", "-15deg");
    chassisRef.current?.style.setProperty("--rx", "5deg");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); goPrev(); }
    else if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); goNext(); }
    else if (e.key.toLowerCase() === "m") toggleMute();
  };

  return (
    <div ref={containerRef} className="relative flex flex-col md:flex-row items-center justify-center gap-4 select-none">
      <div tabIndex={0} onKeyDown={handleKeyDown} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className="iphone-stage relative focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 rounded-[2.2rem]">
        <div
          className="hidden md:block pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 w-[78%] h-7 rounded-full bg-black/85 blur-xl"
          aria-hidden="true"
        />
        <div ref={chassisRef} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} className="iphone-chassis">
          <span className="iphone-btn-power" aria-hidden="true" />
          <span className="iphone-btn-vol-up" aria-hidden="true" />
          <span className="iphone-btn-vol-down" aria-hidden="true" />

          <PhoneScreen
            current={current}
            index={index}
            total={total}
            isVisible={isVisible}
            isMuted={isMuted}
            videoRef={videoRef}
            ytHostRef={ytHostRef}
            isPlaying={current.localSrc ? localPlaying : ytPlaying}
            onVideoPlaying={() => setLocalPlaying(true)}
            onPlayClick={() => (current.localSrc ? videoRef.current?.play().catch(() => {}) : playNow())}
          />
        </div>
      </div>

      <PhoneControls
        index={index}
        total={total}
        isMuted={isMuted}
        onPrev={goPrev}
        onNext={goNext}
        onToggleMute={toggleMute}
      />
    </div>
  );
}
