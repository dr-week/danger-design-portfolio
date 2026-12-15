"use client";

import { useCallback, useEffect, useState } from "react";
import { portfolioItems, type PortfolioItem } from "@/config/portfolio";
import WorkDeck from "@/components/work/WorkDeck";
import AdaptiveText from "@/components/ui/AdaptiveText";
import { matchesCategory, shuffleProjects } from "@/utils/deckUtils";
import { playClickSound } from "@/utils/audio";
import "@/components/work/work-deck.css";

interface WorkSectionProps {
  domainId?: "spatial" | "culture" | "systems";
}

const FILTERS = [
  "ALL",
  "PACKAGING",
  "CAMPAIGN",
  "EDITORIAL",
  "IDENTITY & UI",
  "3D & MOTION",
] as const;

export default function WorkSection({ domainId: _domainId }: WorkSectionProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof FILTERS)[number]>("ALL");
  const [shuffled, setShuffled] = useState<PortfolioItem[]>(portfolioItems);
  const [rotationIdx, setRotationIdx] = useState(0);

  useEffect(() => {
    setShuffled(shuffleProjects(portfolioItems));
  }, []);

  const filtered = shuffled.filter((item) => matchesCategory(item, activeCategory));
  const visibleCount = filtered.length;

  const handleRotate = useCallback(
    (dir: number) => {
      if (visibleCount <= 1) return;
      setRotationIdx((prev) => (prev + dir + visibleCount) % visibleCount);
    },
    [visibleCount]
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
              mobile={`SELECTED WORK [ ${String(visibleCount).padStart(2, "0")} ]`}
              desktop={`SELECTED WORK // ${visibleCount} PROJECTS`}
            />
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
            FEATURED WORK
          </h2>
          <p className="font-mono text-[11px] text-zinc-400 tracking-wide">
            <AdaptiveText
              mobile="Swipe or tap arrows. Tap any card to view all work."
              desktop="Hover edges to cycle the deck. Click any card to open the full archive."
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
                setRotationIdx(0);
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

        <WorkDeck items={filtered} rotationIdx={rotationIdx} onRotate={handleRotate} />
      </div>
    </section>
  );
}
