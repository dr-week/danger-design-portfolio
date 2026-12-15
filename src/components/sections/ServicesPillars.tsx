"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SERVICE_PILLARS } from "@/config/services";
import { playClickSound } from "@/utils/audio";

export default function ServicesPillars() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      id="services"
      className="px-5 md:px-12 lg:px-24 py-12 md:py-24 border-t border-border bg-bg"
    >
      <div className="max-w-6xl mx-auto space-y-6 md:space-y-8">
        <div>
          <span className="font-mono text-xs text-orange-400 uppercase tracking-widest">
            SERVICES
          </span>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-text-primary uppercase mt-1">
            What We Build
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SERVICE_PILLARS.map((pillar) => {
            const isOpen = openId === pillar.id;
            return (
              <div
                key={pillar.id}
                className="bg-surface border border-border/80 hover:border-amber-400/60 rounded-md p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <span className="font-mono text-[11px] text-amber-400 uppercase tracking-widest">
                    {pillar.tag}
                  </span>
                  <h3 className="text-xl font-bold text-text-primary mt-1.5">
                    {pillar.title}
                  </h3>
                  <p className="font-mono text-xs text-zinc-300 mt-2 leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-border/60">
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound();
                      setOpenId(isOpen ? null : pillar.id);
                    }}
                    aria-expanded={isOpen}
                    className="min-h-[44px] w-full flex items-center justify-between font-mono text-xs text-amber-400 uppercase tracking-wider"
                  >
                    <span>{isOpen ? "Hide Details" : "View Details"}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <ul className="mt-2 space-y-1.5 font-mono text-xs text-zinc-400">
                      {pillar.details.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
