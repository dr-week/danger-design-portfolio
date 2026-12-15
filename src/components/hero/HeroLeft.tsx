"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { withBasePath } from "@/utils/path";

const PILLS = ["3D & MOTION", "BRAND DESIGN", "VFX & CGI", "WEB & AI SYSTEMS"];

export default function HeroLeft() {
  return (
    <div className="space-y-5 text-center lg:text-left">
      <div className="inline-flex items-center gap-2 border border-orange-500/40 bg-orange-500/10 px-3 py-1 text-[11px] font-mono text-orange-400 uppercase tracking-widest rounded-md">
        <img
          src={withBasePath("/logo.png")}
          alt="Danger Labs"
          width={16}
          height={16}
          className="w-4 h-4 object-contain"
        />
        <span>01 // SYSTEM RUNNING</span>
      </div>

      <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-text-primary uppercase leading-[1.02]">
        Motion, Brand &amp; <span className="text-brand-gradient">AI Systems</span>
      </h1>

      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
        {PILLS.map((pill) => (
          <span
            key={pill}
            className="font-mono text-[10px] text-zinc-300 bg-surface/80 border border-border/80 px-2.5 py-1 rounded uppercase tracking-wider"
          >
            {pill}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
        <a
          href="#contact"
          className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-brand-gradient text-black font-mono text-xs font-bold uppercase tracking-wider rounded-md shadow-lg shadow-orange-500/20"
        >
          Engage Project
          <ArrowUpRight className="w-4 h-4" />
        </a>

        <Link
          href="#archive"
          className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-surface/70 backdrop-blur-md border border-zinc-500 hover:border-orange-400 text-zinc-100 font-mono text-xs font-bold uppercase tracking-wider rounded-md transition-colors"
        >
          Explore Archive
        </Link>
      </div>

      <div className="flex items-center justify-center lg:justify-start gap-3 pt-1 font-mono text-[11px] text-zinc-400">
        <span className="text-orange-400 font-bold">STATUS: ACTIVE</span>
        <span className="flex items-end gap-0.5 h-3" aria-hidden="true">
          <span className="w-0.5 h-2 bg-orange-400 animate-pulse" />
          <span className="w-0.5 h-3 bg-orange-500 animate-pulse" />
          <span className="w-0.5 h-1.5 bg-orange-400 animate-pulse" />
          <span className="w-0.5 h-2.5 bg-orange-500 animate-pulse" />
        </span>
        <span>6+ YRS · GOA, INDIA</span>
      </div>
    </div>
  );
}
