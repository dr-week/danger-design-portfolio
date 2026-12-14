"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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

  return (
    <section
      id="archive"
      className="px-6 md:px-12 lg:px-24 py-16 md:py-24 border-t border-border bg-bg"
    >
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-amber-400 uppercase tracking-widest">
              // SELECTED WORK
            </span>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-text-primary uppercase mt-1">
              Featured Projects
            </h2>
          </div>
          <p className="font-mono text-xs text-zinc-400 max-w-sm">
            Real brand, motion, and web work crafted for clarity and conversion.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/work/${item.slug}`}
              className="group bg-surface border border-border/80 active:border-amber-400 md:hover:border-amber-400/70 rounded-lg overflow-hidden flex flex-col transition-colors"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-zinc-900">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover md:group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5 flex flex-col justify-between flex-1 space-y-3">
                <div>
                  <span className="inline-block font-mono text-[10px] text-amber-400 uppercase tracking-widest bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded">
                    {item.techStack.slice(0, 2).join(" · ")}
                  </span>
                  <h3 className="text-lg font-bold text-text-primary mt-2">
                    {item.title}
                  </h3>
                  <p className="font-mono text-xs text-zinc-400 mt-1 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-1.5 font-mono text-xs text-amber-400 uppercase tracking-wider">
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
