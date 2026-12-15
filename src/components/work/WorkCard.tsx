"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CardPoolItem } from "@/data/cardPool";
import { playCardSelectSound } from "@/utils/audio";

interface WorkCardProps {
  item: CardPoolItem;
  index: number;
  total: number;
  activeIndex: number | null;
  onHover: (idx: number | null) => void;
}

export default function WorkCard({
  item,
  index,
  total,
  activeIndex,
  onHover,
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
    <Link
      href="/work"
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
      onClick={() => playCardSelectSound()}
      style={
        {
          "--fan-rot": fanRot,
          "--fan-y": fanY,
          "--push-x": pushX,
        } as CSSProperties
      }
      className={`work-card work-card-pop flex flex-col overflow-hidden select-none ${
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
          {item.category}
        </span>
      </div>

      <div className="p-3.5 bg-[#121214] border-t border-zinc-800/80 space-y-2">
        <h3 className="text-sm font-bold text-zinc-100 truncate">{item.title}</h3>
        <p className="font-mono text-[10px] text-zinc-400 truncate">{item.subtitle}</p>
        {isActive && (
          <div className="w-full py-2 px-3 rounded bg-brand-gradient text-black font-mono text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5">
            <span>VIEW DETAILS</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        )}
      </div>
    </Link>
  );
}
