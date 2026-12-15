"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AdaptiveText from "@/components/ui/AdaptiveText";
import BrandLogo3D from "@/components/ui/BrandLogo3D";

import { playClickSound } from "@/utils/audio";

const PILLS = ["3D & MOTION", "BRAND DESIGN", "VFX & CGI", "WEB & AI SYSTEMS"];

export default function HeroLeft() {
  return (
    <div className="space-y-4 md:space-y-5 text-center lg:text-left">
      {/* Prominent 3D Animated Brand Emblem */}
      <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
        <div className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#111114]/90 border border-orange-500/35 shadow-lg shadow-orange-500/15">
          <div className="absolute inset-0 rounded-2xl glow-brand-orange pointer-events-none" />
          <BrandLogo3D size={48} className="relative z-10 w-11 h-11 md:w-12 md:h-12" />
        </div>
        <div className="inline-flex items-center gap-2 border border-orange-500/30 bg-[#111114]/90 px-3.5 py-1.5 text-[10px] font-mono text-zinc-300 uppercase tracking-widest rounded-full">
          <AdaptiveText
            mobile="DANGER.LABS // GOA"
            desktop="DANGER.LABS // CREATIVE STUDIO // GOA, INDIA"
          />
        </div>
      </div>

      <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-black tracking-tight text-white uppercase leading-[0.98]">
        MOTION, BRAND <br className="hidden sm:inline" />
        <span className="text-brand-gradient">&amp; AI SYSTEMS</span>
      </h1>

      <p className="font-mono text-xs sm:text-sm text-zinc-400 max-w-lg mx-auto lg:mx-0 leading-relaxed">
        <AdaptiveText
          mobile="Reels, brand identity & AI automation."
          desktop="Video reels, brand identity, and AI automation for modern brands — by Dishant Naik."
        />
      </p>

      <div className="hidden md:flex flex-wrap items-center justify-center lg:justify-start gap-2">
        {PILLS.map((pill) => (
          <span
            key={pill}
            className="font-mono text-[10px] text-zinc-300 bg-[#111114]/75 backdrop-blur-md border border-zinc-700/80 px-3 py-1 rounded-full uppercase tracking-wider"
          >
            {pill}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
        <a
          href="#contact"
          onClick={playClickSound}
          className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 bg-brand-gradient text-black font-mono text-xs font-black uppercase tracking-wider rounded-md shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_12px_28px_-6px_rgba(255,107,0,0.45)] hover:brightness-110 transition-all"
        >
          <span>Start a Project</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>

        <Link
          href="#archive"
          onClick={playClickSound}
          className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 bg-[#111114]/80 backdrop-blur-md border border-zinc-700 hover:border-orange-400 text-zinc-100 font-mono text-xs font-bold uppercase tracking-wider rounded-md transition-colors"
        >
          View Work
        </Link>
      </div>
    </div>
  );
}
