"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

const SECTIONS = [
  { id: "hero", label: "TOP" },
  { id: "archive", label: "WORK" },
  { id: "services", label: "SERVICES" },
  { id: "contact", label: "CONTACT" },
];

export default function ScrollGuideDot() {
  const [scrolled, setScrolled] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 120);
      let current = 0;
      SECTIONS.forEach((sec, idx) => {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          current = idx;
        }
      });
      setActiveIndex(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    const nextIdx = (activeIndex + 1) % SECTIONS.length;
    const target = document.getElementById(SECTIONS[nextIdx].id);
    if (target) target.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!scrolled) {
    return (
      <div className="relative z-10 mt-8 flex justify-center">
        <button
          type="button"
          onClick={handleClick}
          className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface/80 border border-border/80 hover:border-amber-400 font-mono text-[11px] text-zinc-300 hover:text-amber-400 uppercase tracking-widest transition-all"
        >
          <span>Swipe / Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce text-amber-400" />
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Current section: ${SECTIONS[activeIndex].label}. Tap for next.`}
      className="fixed bottom-5 right-5 z-40 min-w-[44px] min-h-[44px] flex items-center gap-2 px-3 py-2 rounded-full bg-surface/90 backdrop-blur-md border border-amber-500/40 shadow-lg transition-all duration-300 hover:scale-105"
    >
      <span className="w-2.5 h-2.5 rounded-full bg-brand-gradient animate-pulse" />
      <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest">
        {SECTIONS[activeIndex].label}
      </span>
    </button>
  );
}
