"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PortfolioItem } from "@/config/portfolio";
import { getCircularWindow } from "@/utils/deckUtils";
import { playSwipeHum } from "@/utils/audio";
import WorkCard from "./WorkCard";

interface WorkDeckProps {
  items: PortfolioItem[];
  rotationIdx: number;
  onRotate: (dir: number) => void;
}

export default function WorkDeck({ items, rotationIdx, onRotate }: WorkDeckProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(1);
  const [edgeDir, setEdgeDir] = useState<number | null>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  const visible = getCircularWindow(items, rotationIdx, 4);
  const canRotate = items.length > 4;

  useEffect(() => {
    if (!canRotate || edgeDir === null || activeIndex !== null) return;
    const id = setInterval(() => {
      playSwipeHum();
      onRotate(edgeDir);
    }, 650);
    return () => clearInterval(id);
  }, [canRotate, edgeDir, activeIndex, onRotate]);

  const handleDeckScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (window.innerWidth > 768) return;
    const container = e.currentTarget;
    const center = container.scrollLeft + container.clientWidth / 2;
    const cards = Array.from(container.children) as HTMLElement[];
    let bestIdx = 0;
    let bestDist = Infinity;
    cards.forEach((card, idx) => {
      const dist = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    setActiveIndex(bestIdx);
  };

  return (
    <div className="relative">
      {canRotate && (
        <>
          <div
            aria-hidden="true"
            onMouseEnter={() => { setActiveIndex(null); setEdgeDir(-1); }}
            onMouseLeave={() => setEdgeDir(null)}
            className="hidden md:block absolute inset-y-0 left-0 w-[20%] z-20 cursor-w-resize"
          />
          <div
            aria-hidden="true"
            onMouseEnter={() => { setActiveIndex(null); setEdgeDir(1); }}
            onMouseLeave={() => setEdgeDir(null)}
            className="hidden md:block absolute inset-y-0 right-0 w-[20%] z-20 cursor-e-resize"
          />
        </>
      )}

      <div ref={deckRef} className="work-deck" onScroll={handleDeckScroll}>
        {visible.map((item, idx) => (
          <WorkCard
            key={`${item.id}-${idx}`}
            item={item}
            index={idx}
            total={visible.length}
            activeIndex={activeIndex}
            onHover={setActiveIndex}
          />
        ))}
      </div>

      {canRotate && (
        <div className="flex items-center justify-center gap-3 md:hidden pt-1">
          <button
            type="button"
            onClick={() => { playSwipeHum(); onRotate(-1); }}
            aria-label="Previous cards"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#121214] border border-zinc-800 hover:border-orange-500 text-zinc-200"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => { playSwipeHum(); onRotate(1); }}
            aria-label="Next cards"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#121214] border border-zinc-800 hover:border-orange-500 text-zinc-200"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
