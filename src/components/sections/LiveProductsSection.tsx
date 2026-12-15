"use client";

import { ArrowUpRight } from "lucide-react";
import { LIVE_PRODUCTS } from "@/config/liveSites";
import AdaptiveText from "@/components/ui/AdaptiveText";

export default function LiveProductsSection() {
  return (
    <section className="px-5 md:px-12 lg:px-16 py-12 md:py-20 border-t border-zinc-800/80 bg-bg">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] text-orange-400 uppercase tracking-widest">
              LIVE WEBSITES &amp; TOOLS
            </span>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight text-white uppercase mt-1">
              Built by Danger.Labs
            </h2>
          </div>
          <a
            href="https://github.com/dr-week"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[36px] inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 hover:text-orange-400 uppercase tracking-wider"
          >
            <span>GitHub @dr-week</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LIVE_PRODUCTS.map((item) => (
            <a
              key={item.name}
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#121214] border border-zinc-800 hover:border-orange-400/80 rounded-lg p-5 flex flex-col justify-between space-y-4 transition-colors"
            >
              <div>
                <span className="font-mono text-[10px] text-orange-400 uppercase tracking-widest">
                  {item.tag}
                </span>
                <h3 className="text-base font-bold text-white mt-1 group-hover:text-orange-400 transition-colors">
                  {item.name}
                </h3>
                <p className="font-mono text-xs text-zinc-400 mt-1.5 leading-relaxed">
                  <AdaptiveText
                    mobile={item.summary.split(".")[0] + "."}
                    desktop={item.summary}
                  />
                </p>
              </div>

              <div className="flex items-center gap-1 font-mono text-[11px] text-orange-400 uppercase tracking-wider">
                <span>Open Live</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
