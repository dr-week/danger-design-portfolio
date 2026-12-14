"use client";

import { useState } from "react";
import { CV_SKILLS } from "@/data/cvData";

const FILTERS = ["all", "web", "3d", "ai"] as const;

export default function CvSkills() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");

  const visible =
    filter === "all"
      ? CV_SKILLS
      : CV_SKILLS.filter((group) => group.category === filter);

  return (
    <section className="space-y-4 border-b border-border pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-mono text-xs text-amber-400 uppercase tracking-widest">
          // TECHNICAL STACK
        </h2>
        <div className="flex gap-2 print:hidden">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`min-h-[36px] px-3 py-1 rounded font-mono text-[11px] uppercase border transition-colors ${
                filter === f
                  ? "bg-amber-400 text-black border-amber-400 font-bold"
                  : "bg-surface text-zinc-300 border-border hover:border-amber-400"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {visible.map((group) => (
          <div key={group.category} className="bg-surface border border-border/80 rounded-md p-4 space-y-2">
            <h3 className="font-mono text-xs font-bold text-text-primary">{group.label}</h3>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="font-mono text-[11px] text-zinc-300 bg-bg border border-border/60 px-2 py-0.5 rounded"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
