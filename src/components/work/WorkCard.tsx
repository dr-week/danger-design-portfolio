"use client";

import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import type { PortfolioItem } from "@/config/portfolio";

interface WorkCardProps {
  item: PortfolioItem;
  index: number;
  total: number;
  activeIndex: number | null;
  onHover: (idx: number | null) => void;
  onSelect: (item: PortfolioItem) => void;
}

export default function WorkCard({
  item,
  index,
  total,
  activeIndex,
  onHover,
  onSelect,
}: WorkCardProps) {
  const isActive = activeIndex === index;
  const mid = (total - 1) / 2;
  const offset = index - mid;
  const fanRot = `${(offset * 5).toFixed(1)}deg`;
  const fanY = `${Math.abs(offset) * 10}px`;
  let pushX = "0px";
  if (activeIndex !== null && activeIndex !== index) {
    pushX = index < activeIndex ? "-26px" : "26px";
  }

  return (
    <article
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onSelect(item)}
      style={
        {
          "--fan-rot": fanRot,
          "--fan-y": fanY,
          "--push-x": pushX,
        } as CSSProperties
      }
      className={`work-card flex flex-col overflow-hidden select-none ${
        isActive ? "is-active" : ""
      }`}
    >
      <div className="relative flex-1 bg-zinc-950 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
        <span className="absolute top-2.5 right-2.5 font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded bg-black/75 border border-zinc-700 text-zinc-200">
          {item.techStack[0]}
        </span>
      </div>

      <div className="p-3.5 bg-[#121214] border-t border-zinc-800/80 space-y-2">
        {isActive && (
          <div className="font-mono text-[9px] text-orange-400 uppercase tracking-widest truncate">
            {item.techStack.slice(0, 3).join(" • ")}
          </div>
        )}
        <h3 className="text-sm font-bold text-zinc-100 truncate">{item.title}</h3>
        {isActive ? (
          <div className="w-full py-2 px-3 rounded bg-brand-gradient text-black font-mono text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5">
            <span>VIEW CASE STUDY</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        ) : (
          <p className="font-mono text-[10px] text-zinc-500 truncate">{item.category}</p>
        )}
      </div>
    </article>
  );
}
