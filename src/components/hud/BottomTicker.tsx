"use client";

import { ChevronDown } from "lucide-react";

export default function BottomTicker() {
  return (
    <div className="relative z-20 w-full">
      {/* Centered Notched Tab */}
      <div className="flex justify-center -mb-px">
        <a
          href="#archive"
          className="min-h-[34px] inline-flex items-center gap-2 px-5 py-1.5 rounded-t-lg bg-[#09090B] border border-b-0 border-zinc-800 hover:border-orange-400/60 font-mono text-[10px] text-zinc-300 hover:text-orange-400 uppercase tracking-widest transition-colors"
        >
          <span>SCROLL TO VIEW WORK</span>
          <ChevronDown className="w-3.5 h-3.5 text-orange-400 animate-bounce" />
        </a>
      </div>

      {/* Bottom Status Bar */}
      <div className="w-full border-t border-zinc-800/90 bg-[#09090B]/95 backdrop-blur-md px-4 md:px-8 py-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-400 uppercase tracking-widest truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
          <span className="truncate">
            3D &amp; MOTION • BRAND IDENTITY • VIDEO EDITING • AI AUTOMATION • GOA, INDIA
          </span>
        </div>

        <div className="hidden md:block font-mono text-[10px] text-zinc-500 uppercase tracking-widest shrink-0">
          DANGER.LABS // <span className="text-orange-400">GOA, INDIA</span>
        </div>
      </div>
    </div>
  );
}
