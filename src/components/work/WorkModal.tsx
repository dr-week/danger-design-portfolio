"use client";

import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { PortfolioItem } from "@/config/portfolio";

interface WorkModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function WorkModal({ item, onClose, onPrev, onNext }: WorkModalProps) {
  if (!item) return null;
  const bullets = item.bullets ?? [item.description];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#121214] border border-orange-500/40 rounded-xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-800">
          <span className="font-mono text-[10px] text-orange-400 uppercase tracking-widest">
            {item.tag}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-zinc-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="w-full aspect-[16/10] bg-zinc-950 flex items-center justify-center p-3">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-contain rounded"
          />
        </div>

        <div className="p-5 space-y-3 border-t border-zinc-800">
          <h3 className="text-xl font-black text-white">{item.title}</h3>
          <ul className="space-y-1.5 font-mono text-xs text-zinc-300">
            {bullets.slice(0, 2).map((b) => (
              <li key={b} className="flex items-start gap-2">
                <span className="text-orange-400">•</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous project"
                className="min-w-[44px] min-h-[44px] px-3 flex items-center justify-center gap-1 rounded-md bg-zinc-900 border border-zinc-800 hover:border-orange-400 font-mono text-[10px] text-zinc-200 uppercase"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>PREV</span>
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next project"
                className="min-w-[44px] min-h-[44px] px-3 flex items-center justify-center gap-1 rounded-md bg-zinc-900 border border-zinc-800 hover:border-orange-400 font-mono text-[10px] text-zinc-200 uppercase"
              >
                <span>NEXT</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-5 py-2.5 bg-brand-gradient text-black font-mono text-xs font-black uppercase tracking-wider rounded-md"
            >
              CLOSE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
