"use client";

import { ChevronDown } from "lucide-react";

export default function BottomTicker() {
  return (
    <div className="relative z-20 w-full border-t border-border/80 bg-surface/80 backdrop-blur-md px-4 md:px-8 py-2.5 flex items-center justify-between gap-4">
      <div className="hidden md:flex items-center gap-2 font-mono text-[10px] text-orange-400 uppercase tracking-widest shrink-0">
        <span className="w-2 h-2 rounded-full bg-brand-gradient animate-pulse" />
        <span>3D &amp; MOTION • BRAND IDENTITY • AI SYSTEMS</span>
      </div>

      <a
        href="#archive"
        className="mx-auto min-h-[36px] inline-flex items-center gap-2 px-4 py-1 rounded-full bg-bg/90 border border-orange-500/40 hover:border-orange-400 font-mono text-[10px] text-zinc-200 hover:text-orange-400 uppercase tracking-widest transition-colors"
      >
        <span>SWIPE OR SCROLL TO ENTER THE LAB</span>
        <ChevronDown className="w-3.5 h-3.5 text-orange-400 animate-bounce" />
      </a>

      <div className="hidden md:block font-mono text-[10px] text-zinc-400 uppercase tracking-widest shrink-0">
        BUILD // <span className="text-orange-400">60 FPS</span>
      </div>
    </div>
  );
}
