"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { portfolioItems } from "@/config/portfolio";

interface WorkSectionProps {
  domainId?: "spatial" | "culture" | "systems";
}

const DOMAIN_CATEGORIES: Record<string, string[]> = {
  spatial: ["SPATIAL", "ARCHITECTURE", "VOLUMETRIC", "GLOBAL"],
  culture: ["BRAND", "EDITORIAL", "CULTURE", "GASTRONOMY"],
  systems: ["COGNITIVE", "SAAS", "INTERFACE", "ADDITIVE", "INTERACTIVE"],
};

export default function WorkSection({ domainId }: WorkSectionProps) {
  const items = domainId
    ? portfolioItems.filter((item) =>
        DOMAIN_CATEGORIES[domainId]?.some((kw) =>
          item.category.toUpperCase().includes(kw)
        )
      )
    : portfolioItems.slice(0, 4);

  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const startX = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const current = items[index] ?? items[0];

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + items.length) % items.length);
  }, [items.length]);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % items.length);
  }, [items.length]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || dragX !== 0 || items.length <= 1) return;
    const timer = setTimeout(goNext, 6000);
    return () => clearTimeout(timer);
  }, [index, isVisible, dragX, items.length, goNext]);

  if (!current) return null;

  const onTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (startX.current === null) return;
    setDragX(e.touches[0].clientX - startX.current);
  };
  const onTouchEnd = () => {
    if (Math.abs(dragX) > 50) dragX < 0 ? goNext() : goPrev();
    startX.current = null;
    setDragX(0);
  };

  return (
    <section ref={sectionRef} id="archive" className="px-5 md:px-12 lg:px-24 py-14 md:py-20 border-t border-border bg-bg">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-amber-400 uppercase tracking-widest">
              // SWIPE WORK ({index + 1}/{items.length})
            </span>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-text-primary uppercase mt-1">
              Featured Work
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button type="button" onClick={goPrev} aria-label="Previous card" className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-surface border border-border hover:border-amber-400 text-zinc-200 hover:text-amber-400 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button type="button" onClick={goNext} aria-label="Next card" className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-surface border border-border hover:border-amber-400 text-zinc-200 hover:text-amber-400 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tinder-style Swipeable Card */}
        <div
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          style={{
            transform: `translateX(${dragX}px) rotate(${(dragX * 0.03).toFixed(2)}deg)`,
            transition: dragX === 0 ? "transform 0.25s ease-out" : "none",
          }}
          className="bg-surface border border-border/80 rounded-xl overflow-hidden shadow-2xl select-none touch-pan-y"
        >
          <div className="w-full aspect-[4/3] bg-zinc-950 flex items-center justify-center p-2">
            <img
              src={current.image}
              alt={current.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>

          <div className="p-5 space-y-2 border-t border-border/60">
            <span className="inline-block font-mono text-[10px] text-amber-400 uppercase tracking-widest bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded">
              {current.techStack.slice(0, 3).join(" · ")}
            </span>
            <h3 className="text-xl font-bold text-text-primary">{current.title}</h3>
            <p className="font-mono text-xs text-zinc-400">{current.description}</p>
            <Link href={`/work/${current.slug}`} className="inline-flex items-center gap-1.5 pt-1 font-mono text-xs text-amber-400 uppercase tracking-wider">
              <span>View Case Study</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
