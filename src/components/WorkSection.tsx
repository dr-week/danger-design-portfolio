"use client";

import { useCallback, useEffect, useState } from "react";
import { CARD_POOL, type CardPoolItem } from "@/data/cardPool";
import { dealInitialHand, popRandomCard } from "@/utils/cardDealer";
import WorkDeck from "@/components/work/WorkDeck";
import AdaptiveText from "@/components/ui/AdaptiveText";
import { playClickSound } from "@/utils/audio";
import "@/components/work/work-deck.css";

interface WorkSectionProps {
  domainId?: "spatial" | "culture" | "systems";
}

const FILTERS = ["ALL", "BRANDING", "CAMPAIGNS", "PRINT", "AI AUTOMATION"] as const;

export default function WorkSection({ domainId: _domainId }: WorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof FILTERS)[number]>("ALL");
  const pool =
    activeCategory === "ALL"
      ? CARD_POOL
      : CARD_POOL.filter((item) => item.category === activeCategory);

  const [hand, setHand] = useState<CardPoolItem[]>(() => CARD_POOL.slice(0, 4));

  useEffect(() => {
    setHand(dealInitialHand(pool, 4));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory]);

  const handlePop = useCallback(
    (direction: "left" | "right") => {
      setHand((prev) => popRandomCard(prev, pool, direction));
    },
    [pool]
  );

  return (
    <section
      id="archive"
      className="px-5 md:px-12 lg:px-16 py-12 md:py-24 border-t border-zinc-800/80 bg-[#0A0A0B]"
    >
      <div className="max-w-7xl mx-auto space-y-5 md:space-y-6">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] text-orange-400 uppercase tracking-widest border border-orange-500/30 bg-[#121214] px-3 py-1 rounded-full">
            <AdaptiveText
              mobile={`SELECTED WORK [ ${String(pool.length).padStart(2, "0")} ]`}
              desktop={`SELECTED WORK // ${pool.length} PROJECTS`}
            />
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
            FEATURED WORK
          </h2>
          <p className="font-mono text-[11px] text-zinc-400 tracking-wide">
            <AdaptiveText
              mobile="Tap arrows to deal. Tap any card to view all work."
              desktop="Hover outer cards to deal new work. Click any card to open the full archive."
            />
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => {
                playClickSound();
                setActiveCategory(f);
              }}
              className={`min-h-[36px] px-3.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider border transition-colors ${
                activeCategory === f
                  ? "bg-zinc-900 text-white border-orange-500/70"
                  : "bg-[#121214] text-zinc-400 border-zinc-800 hover:border-zinc-600"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <WorkDeck hand={hand} canDeal={pool.length > hand.length} onPop={handlePop} />
      </div>
    </section>
  );
}
