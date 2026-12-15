"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AdaptiveText from "@/components/ui/AdaptiveText";

const PILLS = ["3D & MOTION", "BRAND DESIGN", "VFX & CGI", "WEB & AI SYSTEMS"];

export default function HeroLeft() {
  return (
    <div className="space-y-4 md:space-y-5 text-center lg:text-left">
      <div className="inline-flex items-center gap-2 border border-orange-500/30 bg-[#111114]/90 px-3 py-1 text-[10px] font-mono text-zinc-300 uppercase tracking-widest rounded-full">
        <span className="text-orange-400">★</span>
        <AdaptiveText
          mobile="DANGER.LABS // GOA"
          desktop="DANGER.LABS // CREATIVE ENGINEERING // EST. 2023"
        />
      </div>

      <div className="relative inline-block">
        <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-black tracking-tight text-white uppercase leading-[0.98]">
          MOTION, BRAND <br className="hidden sm:inline" />
          <span className="text-brand-gradient">&amp; AI SYSTEMS</span>
        </h1>
        <span className="hidden lg:block absolute -right-5 bottom-1 w-3 h-3 border-r-2 border-b-2 border-orange-400/80" />
        <span className="hidden lg:block absolute -right-28 top-1/2 font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
          01 // SYSTEM RUNNING
        </span>
      </div>

      <p className="font-mono text-xs sm:text-sm text-zinc-400 max-w-lg mx-auto lg:mx-0 leading-relaxed">
        <AdaptiveText
          mobile="Reels, brand identity & AI automation."
          desktop="High-impact video reels, brand identity, and fast AI automation systems built by Dishant Naik."
        />
      </p>

      <div className="hidden md:flex flex-wrap items-center justify-center lg:justify-start gap-2">
        {PILLS.map((pill) => (
          <span
            key={pill}
            className="font-mono text-[10px] text-zinc-300 bg-[#111114] border border-zinc-800 px-3 py-1 rounded-full uppercase tracking-wider"
          >
            {pill}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
        <a
          href="#contact"
          className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 bg-brand-gradient text-black font-mono text-xs font-black uppercase tracking-wider rounded-md shadow-lg shadow-orange-500/20"
        >
          <span>ENGAGE PROJECT</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>

        <Link
          href="#archive"
          className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 bg-[#111114]/80 backdrop-blur-md border border-zinc-700 hover:border-orange-400 text-zinc-100 font-mono text-xs font-bold uppercase tracking-wider rounded-md transition-colors"
        >
          EXPLORE ARCHIVE
        </Link>
      </div>

      <div className="hidden md:block pt-2 space-y-2">
        <div className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
          STATUS: <span className="text-orange-400">ACTIVE</span> // PIPELINE 60FPS // VFX &amp; MOTION REELS
        </div>
        <div className="flex items-center justify-center lg:justify-start gap-2">
          <span className="flex items-end gap-0.5 h-3.5 px-2 py-0.5 rounded bg-[#111114] border border-zinc-800" aria-hidden="true">
            <span className="w-0.5 h-1.5 bg-orange-500 animate-pulse" />
            <span className="w-0.5 h-3 bg-orange-400 animate-pulse" />
            <span className="w-0.5 h-2 bg-orange-500 animate-pulse" />
            <span className="w-0.5 h-3 bg-orange-400 animate-pulse" />
            <span className="w-0.5 h-1.5 bg-orange-500 animate-pulse" />
          </span>
          <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
            VOLUME CONTROLS: <span className="text-orange-400">SYNCED</span>
          </span>
        </div>
      </div>
    </div>
  );
}
