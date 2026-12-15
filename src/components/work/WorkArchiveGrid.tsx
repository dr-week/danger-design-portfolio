"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { portfolioItems } from "@/config/portfolio";
import { matchesCategory } from "@/utils/deckUtils";
import { playClickSound } from "@/utils/audio";

const FILTERS = [
  "ALL",
  "PACKAGING",
  "CAMPAIGN",
  "EDITORIAL",
  "IDENTITY & UI",
  "3D & MOTION",
] as const;

export default function WorkArchiveGrid() {
  const [activeCategory, setActiveCategory] = useState<(typeof FILTERS)[number]>("ALL");
  const filtered = portfolioItems.filter((item) => matchesCategory(item, activeCategory));

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-12 lg:px-16 py-24 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <Link
            href="/"
            onClick={playClickSound}
            className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 hover:text-orange-400 transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO LAB</span>
          </Link>
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">
            ALL WORK <span className="text-orange-400">// {filtered.length}</span>
          </h1>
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
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => (
          <Link
            key={item.id}
            href={`/work/${item.slug}`}
            onClick={playClickSound}
            className="group rounded-xl overflow-hidden bg-[#121214] border border-zinc-800 hover:border-orange-500/60 transition-colors flex flex-col"
          >
            <div className="relative aspect-[4/5] bg-zinc-950 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
              <span className="absolute top-3 right-3 font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded bg-black/75 border border-zinc-700 text-zinc-200">
                {item.tag}
              </span>
            </div>
            <div className="p-4 space-y-1.5 flex-1 flex flex-col justify-between">
              <div>
                <h2 className="text-base font-bold text-zinc-100 group-hover:text-orange-400 transition-colors">
                  {item.title}
                </h2>
                <p className="font-mono text-xs text-zinc-400 mt-1">{item.description}</p>
              </div>
              <span className="pt-2 inline-flex items-center gap-1 font-mono text-[10px] text-orange-400 uppercase tracking-wider">
                <span>VIEW PROJECT</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
