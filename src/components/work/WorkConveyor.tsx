"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CardPoolItem } from "@/data/cardPool";
import {
  getEdgeVelocity,
  getWheelTransform,
  padConveyorPool,
  wrapRelative,
} from "@/utils/conveyorMath";
import { playClickSound, playSwipeHum } from "@/utils/audio";
import WorkCard from "./WorkCard";
import "./work-conveyor.css";

interface WorkConveyorProps {
  items: CardPoolItem[];
}

const CARD_SPACING = 285;
const BASE_SPEED = 0.65;

export default function WorkConveyor({ items }: WorkConveyorProps) {
  const ring = padConveyorPool(items, 9);
  const totalTrack = ring.length * CARD_SPACING;

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollPosRef = useRef(0);
  const velocityRef = useRef(BASE_SPEED);
  const arrowDirRef = useRef<-1 | 0 | 1>(0);
  const isVisibleRef = useRef(true);
  const hoveredRef = useRef<number | null>(null);
  const dragRef = useRef<{ active: boolean; lastX: number }>({ active: false, lastX: 0 });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || ring.length === 0) return;

    const layoutCards = () => {
      ring.forEach((_, idx) => {
        const el = cardRefs.current[idx];
        if (!el) return;
        const d = wrapRelative(idx * CARD_SPACING - scrollPosRef.current, totalTrack);
        const { x, y, rotateDeg, opacity, zIndex } = getWheelTransform(d);
        const isHov = hoveredRef.current === idx;
        el.style.transform = isHov
          ? `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${(y - 28).toFixed(1)}px), 0) rotate(0deg) scale(1.06)`
          : `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) rotate(${rotateDeg.toFixed(2)}deg) scale(0.96)`;
        el.style.opacity = isHov ? "1" : opacity.toFixed(2);
        el.style.zIndex = String(isHov ? 40 : zIndex);
      });
    };

    layoutCards();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const obs = new IntersectionObserver(([e]) => { isVisibleRef.current = e.isIntersecting; }, { threshold: 0.05 });
    obs.observe(stage);

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!isVisibleRef.current) return;
      const target =
        hoveredRef.current !== null
          ? 0
          : arrowDirRef.current !== 0
          ? arrowDirRef.current * 4.5
          : BASE_SPEED;
      velocityRef.current += (target - velocityRef.current) * 0.08;
      if (!dragRef.current.active) scrollPosRef.current += velocityRef.current;
      layoutCards();
    };

    rafId = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(rafId); obs.disconnect(); };
  }, [ring.length, totalTrack]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches || !stageRef.current || arrowDirRef.current !== 0) return;
    const rect = stageRef.current.getBoundingClientRect();
    const edgeVel = getEdgeVelocity((e.clientX - rect.left) / rect.width, 3.5);
    if (edgeVel !== 0) velocityRef.current += (edgeVel - velocityRef.current) * 0.15;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch") return;
    dragRef.current = { active: true, lastX: e.clientX };
    velocityRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    dragRef.current.lastX = e.clientX;
    scrollPosRef.current -= dx;
    velocityRef.current = -dx * 0.45;
  };

  const stepBy = (dir: -1 | 1) => {
    playClickSound();
    scrollPosRef.current += dir * CARD_SPACING;
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={() => { dragRef.current.active = false; }}
      onPointerCancel={() => { dragRef.current.active = false; }}
      className="conveyor-stage"
    >
      <div
        className="conveyor-arrow-zone left-0"
        onMouseEnter={() => { playSwipeHum(); arrowDirRef.current = -1; }}
        onMouseLeave={() => { arrowDirRef.current = 0; }}
      >
        <button type="button" onClick={() => stepBy(-1)} aria-label="Rotate deck left" className="conveyor-arrow-btn">
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>

      <div
        className="conveyor-arrow-zone right-0"
        onMouseEnter={() => { playSwipeHum(); arrowDirRef.current = 1; }}
        onMouseLeave={() => { arrowDirRef.current = 0; }}
      >
        <button type="button" onClick={() => stepBy(1)} aria-label="Rotate deck right" className="conveyor-arrow-btn">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {ring.map((item, idx) => (
        <div
          key={item.ringKey}
          ref={(el) => { cardRefs.current[idx] = el; }}
          className={`conveyor-card ${hoveredIdx === idx ? "is-hovered" : ""}`}
        >
          <WorkCard
            item={item}
            isActive={hoveredIdx === idx}
            onHover={(hov) => {
              hoveredRef.current = hov ? idx : null;
              setHoveredIdx(hov ? idx : null);
            }}
          />
        </div>
      ))}
    </div>
  );
}
