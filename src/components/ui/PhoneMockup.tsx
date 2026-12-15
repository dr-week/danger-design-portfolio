"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { REEL_VIDEOS } from "@/config/videoData";
import { playClickSound, playSwipeHum } from "@/utils/audio";
import PhoneControls from "./PhoneControls";
import PhoneScreen from "./PhoneScreen";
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

          <PhoneScreen
            current={current}
            index={index}
            total={REEL_VIDEOS.length}
            isVisible={isVisible}
            isMuted={isMuted}
            videoRef={videoRef}
            iframeRef={iframeRef}
          />
        </div>
      </div>

      <PhoneControls
        index={index}
        total={REEL_VIDEOS.length}
        isMuted={isMuted}
        onPrev={goPrev}
        onNext={goNext}
        onToggleMute={toggleMute}
      />
    </div>
  );
}
