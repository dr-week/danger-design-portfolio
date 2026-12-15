"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CardPoolItem } from "@/data/cardPool";
import { playSwipeHum } from "@/utils/audio";
import WorkCard from "./WorkCard";

interface WorkDeckProps {
  hand: CardPoolItem[];
  canDeal: boolean;
  onPop: (direction: "left" | "right") => void;
}

export default function WorkDeck({ hand, canDeal, onPop }: WorkDeckProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(1);
  const lastPopRef = useRef(0);

  const handleCardHover = (idx: number | null) => {
    setActiveIndex(idx);
    if (
      idx === null ||
      !canDeal ||
      typeof window === "undefined" ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }
    const isLeftEdge = idx === 0;
    const isRightEdge = idx === hand.length - 1;
    if (!isLeftEdge && !isRightEdge) return;

    const now = Date.now();
    if (now - lastPopRef.current < 600) return;
    lastPopRef.current = now;
    playSwipeHum();
    onPop(isRightEdge ? "right" : "left");
  };

  const handleDeckScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (window.innerWidth >= 768) return;
    const container = e.currentTarget;
    const center = container.scrollLeft + container.clientWidth / 2;
    const cards = Array.from(container.children) as HTMLElement[];
    let bestIdx = 0;
    let bestDist = Infinity;
    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - center);
      const norm = Math.max(-1, Math.min(1, (cardCenter - center) / (container.clientWidth || 1)));
      card.style.setProperty("--parallax-x", `${(norm * -18).toFixed(1)}px`);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    setActiveIndex(bestIdx);
  };

  return (
    <div className="relative">
      <div className="work-deck" onScroll={handleDeckScroll}>
        {hand.map((item, idx) => (
          <WorkCard
            key={item.id}
            item={item}
            index={idx}
            total={hand.length}
            activeIndex={activeIndex}
            onHover={handleCardHover}
          />
        ))}
      </div>

      {canDeal && (
        <div className="flex items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => { playSwipeHum(); onPop("left"); }}
            aria-label="Deal random card left"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#121214] border border-zinc-800 hover:border-orange-500 text-zinc-200 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => { playSwipeHum(); onPop("right"); }}
            aria-label="Deal random card right"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#121214] border border-zinc-800 hover:border-orange-500 text-zinc-200 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
