"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CardPoolItem } from "@/data/cardPool";
import { playCardSelectSound } from "@/utils/audio";

interface WorkCardProps {
  item: CardPoolItem;
  isActive: boolean;
  onHover: (hovered: boolean) => void;
}

export default function WorkCard({ item, isActive, onHover }: WorkCardProps) {
  return (
    <Link
      href="/work"
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onClick={() => playCardSelectSound()}
      className="flex flex-col w-full h-full overflow-hidden rounded-[0.85rem] select-none"
    >
      <div className="relative flex-1 bg-zinc-950 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          draggable={false}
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
            <span>VIEW CASE STUDY</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        )}
      </div>
    </Link>
  );
}
