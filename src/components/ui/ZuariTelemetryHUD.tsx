"use client";

import { useEffect, useRef } from "react";

export default function ZuariTelemetryHUD() {
  const fpsRef = useRef<HTMLSpanElement>(null);
  const scrollRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frames = 0;
    let lastTime = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      frames += 1;
      if (now - lastTime >= 500) {
        const fps = Math.round((frames * 1000) / (now - lastTime));
        if (fpsRef.current) fpsRef.current.textContent = `${fps} FPS`;
        if (scrollRef.current) {
          const pct = Math.round(
            (window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight)) * 100
          );
          scrollRef.current.textContent = `${Math.min(100, Math.max(0, pct))}%`;
        }
        frames = 0;
        lastTime = now;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-md bg-surface/90 border border-border/80 font-mono text-[11px] text-zinc-300 tabular-nums">
      <span className="w-2 h-2 rounded-full bg-brand-gradient animate-pulse" />
      <span className="text-amber-400 font-bold">ZUARI HUD</span>
      <span ref={fpsRef}>60 FPS</span>
      <span className="text-zinc-600">|</span>
      <span>SCROLL <span ref={scrollRef}>0%</span></span>
    </div>
  );
}
