"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CardPoolItem } from "@/data/cardPool";
import { getWheelTransform, padConveyorPool, wrapRelative } from "@/utils/conveyorMath";
import { playClickSound, playSwipeHum } from "@/utils/audio";
import WorkCard from "./WorkCard";
import "./work-conveyor.css";

interface WorkConveyorProps {
  items: CardPoolItem[];
}

const CARD_SPACING = 285;
const BASE_SPEED = 0.7;

export default function WorkConveyor({ items }: WorkConveyorProps) {
  const ring = padConveyorPool(items, 9);
  const totalTrack = ring.length * CARD_SPACING;

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollPosRef = useRef(0);
  const velocityRef = useRef(BASE_SPEED);
  const targetVelRef = useRef(BASE_SPEED);
  const hoveredRef = useRef<number | null>(null);
  const dragRef = useRef({ active: false, lastX: 0, moved: 0 });
  const [activeIdx, setActiveIdx] = useState<number | null>(0);

  useEffect(() => {
    if (ring.length === 0) return;

    const layoutCards = () => {
      let centerIdx: number | null = hoveredRef.current;
      ring.forEach((_, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return;
        const d = wrapRelative(idx * CARD_SPACING - scrollPosRef.current, totalTrack);
        const { x, y, rotateDeg, scale, opacity, zIndex } = getWheelTransform(d);
        const isHov = hoveredRef.current === idx;
        if (centerIdx === null && Math.abs(d) < 150) centerIdx = idx;
        el.style.transform = isHov
          ? `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${(y - 24).toFixed(1)}px), 0) rotate(0deg) scale(1.16)`
          : `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) rotate(${rotateDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = isHov ? "1" : opacity.toFixed(2);
        el.style.zIndex = String(isHov ? 60 : zIndex);
      });
      setActiveIdx((prev) => (prev === centerIdx ? prev : centerIdx));
    };

    layoutCards();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let lastTime = performance.now();
    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden) { lastTime = now; return; }
      const dt = Math.min((now - lastTime) / 16.667, 2.5);
      lastTime = now;
      const lerp = 1 - Math.pow(1 - 0.055, dt);
      velocityRef.current += (targetVelRef.current - velocityRef.current) * lerp;
      if (!dragRef.current.active) scrollPosRef.current -= velocityRef.current * dt;
      layoutCards();
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [ring.length, totalTrack]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = { active: true, lastX: e.clientX, moved: 0 };
    velocityRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    dragRef.current.lastX = e.clientX;
    dragRef.current.moved += Math.abs(dx);
    scrollPosRef.current -= dx;
    velocityRef.current = -dx * 0.45;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      scrollPosRef.current += e.deltaX;
    }
  };

  const stepBy = (dir: -1 | 1) => {
    playClickSound();
    velocityRef.current = dir * 18;
  };

  return (
    <div
      ref={stageRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={() => { dragRef.current.active = false; }}
      onPointerCancel={() => { dragRef.current.active = false; }}
      onWheel={handleWheel}
      onClickCapture={(e) => { if (dragRef.current.moved > 8) { e.preventDefault(); e.stopPropagation(); } }}
      className="conveyor-stage"
    >
      <div
        className="conveyor-arrow-zone left-4"
        onMouseEnter={() => { playSwipeHum(); targetVelRef.current = -4.5; }}
        onMouseLeave={() => { targetVelRef.current = BASE_SPEED; }}
      >
        <button type="button" onClick={() => stepBy(-1)} aria-label="Rotate deck left" className="conveyor-arrow-btn cursor-pointer">
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>

      <div
        className="conveyor-arrow-zone right-4"
        onMouseEnter={() => { playSwipeHum(); targetVelRef.current = 4.5; }}
        onMouseLeave={() => { targetVelRef.current = BASE_SPEED; }}
      >
        <button type="button" onClick={() => stepBy(1)} aria-label="Rotate deck right" className="conveyor-arrow-btn cursor-pointer">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {ring.map((item, idx) => (
        <div
          key={item.ringKey}
          ref={(el) => { cardRefs.current[idx] = el; }}
          className={`conveyor-card ${activeIdx === idx ? "is-hovered" : ""}`}
        >
          <WorkCard
            item={item}
            isActive={activeIdx === idx}
            onHover={(hov) => {
              hoveredRef.current = hov ? idx : null;
              targetVelRef.current = hov ? 0 : BASE_SPEED;
              if (hov) setActiveIdx(idx);
            }}
          />
        </div>
      ))}

      <div className="hidden md:flex absolute bottom-2 left-1/2 -translate-x-1/2 z-30 items-center gap-2 px-3.5 py-1 rounded-full bg-[#121214]/85 border border-zinc-800/90 font-mono text-[9px] text-zinc-400 tracking-widest uppercase pointer-events-none">
        <span className="text-orange-400">◄</span>
        <span>Hover to explore • Click to open</span>
        <span className="text-orange-400">►</span>
      </div>
    </div>
  );
}
