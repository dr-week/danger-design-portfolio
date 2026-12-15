"use client";

import { useState } from "react";
import { portfolioItems, type PortfolioItem } from "@/config/portfolio";
import WorkCard from "@/components/work/WorkCard";
import WorkModal from "@/components/work/WorkModal";
import AdaptiveText from "@/components/ui/AdaptiveText";
import { playClickSound, playCardSelectSound, playSwipeHum } from "@/utils/audio";
import "@/components/work/work-deck.css";

interface WorkSectionProps {
  domainId?: "spatial" | "culture" | "systems";
}

const FILTERS = ["ALL", "BRANDING", "CAMPAIGNS", "PRINT", "AI AUTOMATION"] as const;

export default function WorkSection({ domainId }: WorkSectionProps) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("ALL");
  const [activeIndex, setActiveIndex] = useState<number | null>(1);
  const [selected, setSelected] = useState<PortfolioItem | null>(null);

  const baseItems = domainId ? portfolioItems.slice(0, 4) : portfolioItems.slice(0, 4);
  const items =
    filter === "ALL"
      ? baseItems
      : baseItems.filter((item) =>
          item.techStack.some((t) => t.toUpperCase().includes(filter.split(" ")[0]))
        );
  const visible = items.length > 0 ? items : baseItems;

  const stepModal = (dir: number) => {
    if (!selected) return;
    const idx = visible.findIndex((i) => i.id === selected.id);
    setSelected(visible[(idx + dir + visible.length) % visible.length]);
  };

  const handleDeckScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (window.innerWidth > 768) return;
    const container = e.currentTarget;
    const center = container.scrollLeft + container.clientWidth / 2;
    const cards = Array.from(container.children) as HTMLElement[];
    let bestIdx = 0;
    let bestDist = Infinity;
    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - center);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    setActiveIndex(bestIdx);
  };

  return (
    <section id="archive" className="px-5 md:px-12 lg:px-16 py-12 md:py-24 border-t border-zinc-800/80 bg-[#0A0A0B]">
      <div className="max-w-7xl mx-auto space-y-5 md:space-y-6">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] text-orange-400 uppercase tracking-widest border border-orange-500/30 bg-[#121214] px-3 py-1 rounded-full">
            <AdaptiveText
              mobile={`SELECTED WORK [ 0${visible.length} ]`}
              desktop={`SELECTED WORK // ${visible.length} PROJECTS`}
            />
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
            FEATURED WORK
          </h2>
          <p className="font-mono text-[11px] text-zinc-400 tracking-wide">
            <AdaptiveText
              mobile="Swipe to browse. Tap a project for details."
              desktop="Hover a card to preview. Click to open full project details."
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
                setFilter(f);
              }}
              className={`min-h-[36px] px-3.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider border transition-colors ${
                filter === f
                  ? "bg-zinc-900 text-white border-zinc-400"
                  : "bg-[#121214] text-zinc-500 border-zinc-800 hover:border-zinc-600"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="work-deck" onScroll={handleDeckScroll}>
          {visible.map((item, idx) => (
            <WorkCard
              key={item.id}
              item={item}
              index={idx}
              total={visible.length}
              activeIndex={activeIndex}
              onHover={setActiveIndex}
              onSelect={(selectedItem) => {
                playCardSelectSound();
                setSelected(selectedItem);
              }}
            />
          ))}
        </div>
      </div>

      <WorkModal
        item={selected}
        onClose={() => {
          playClickSound();
          setSelected(null);
        }}
        onPrev={() => {
          playSwipeHum();
          stepModal(-1);
        }}
        onNext={() => {
          playSwipeHum();
          stepModal(1);
        }}
      />
    </section>
  );
}
