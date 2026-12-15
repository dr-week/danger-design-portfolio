"use client";

import { useEffect, useState } from "react";
import { CARD_POOL, type CardPoolItem } from "@/data/cardPool";
import { dealInitialHand } from "@/utils/cardDealer";
import WorkConveyor from "@/components/work/WorkConveyor";
import AdaptiveText from "@/components/ui/AdaptiveText";
import { playClickSound } from "@/utils/audio";

interface WorkSectionProps {
  domainId?: "spatial" | "culture" | "systems";
}

const FILTERS = ["ALL", "BRANDING", "CAMPAIGNS", "PRINT", "AI AUTOMATION"] as const;

export default function WorkSection({ domainId: _domainId }: WorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof FILTERS)[number]>("ALL");
  const [shuffled, setShuffled] = useState<CardPoolItem[]>(CARD_POOL);

  useEffect(() => {
    setShuffled(dealInitialHand(CARD_POOL, CARD_POOL.length));
  }, []);

  const pool =
    activeCategory === "ALL"
      ? shuffled
      : shuffled.filter((item) => item.category === activeCategory);

  return (
    <section
      id="archive"
      className="relative overflow-hidden px-5 md:px-12 lg:px-16 py-12 md:py-24 border-t border-zinc-800/80 bg-[#0A0A0B]"
    >
      <div className="pointer-events-none absolute inset-0 work-bg-grid" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 work-bg-glow" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-5 md:space-y-6">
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
              mobile="Drag to spin. Tap any card to open the full archive."
              desktop="Move cursor toward edges to spin the wheel. Click any card to view all work."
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

        <WorkConveyor items={pool} />
      </div>
    </section>
  );
}
