"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AsciiMatrixBackground from "@/components/ui/AsciiMatrixBackground";
import PhoneMockup from "@/components/ui/PhoneMockup";
import { withBasePath } from "@/utils/path";

export default function Hero3D() {
  return (
    <section className="relative w-full flex items-center px-5 md:px-12 lg:px-24 pt-20 pb-10 lg:min-h-[85vh] overflow-hidden bg-bg">
      <AsciiMatrixBackground color="#f59e0b" opacity={0.12} fontSize={12} interactive />

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Compact Brand & 1-Line Services */}
        <div className="lg:col-span-6 space-y-4 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-mono text-amber-400 uppercase tracking-widest rounded-md">
            <img
              src={withBasePath("/logo.png")}
              alt="Danger Labs"
              width={18}
              height={18}
              className="w-4 h-4 object-contain"
            />
            <span>DANGER.LABS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-text-primary uppercase leading-[1.05]">
            Motion, Brand &amp; <span className="text-amber-400">AI Systems</span>
          </h1>

          <p className="font-mono text-xs sm:text-sm text-zinc-300 max-w-md mx-auto lg:mx-0">
            Video reels, brand identity &amp; web automation.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
            <a
              href="#contact"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-wider rounded-md transition-colors"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <Link
              href="#archive"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-surface border border-border hover:border-amber-400 text-zinc-100 font-mono text-xs font-bold uppercase tracking-wider rounded-md transition-colors"
            >
              View Work
            </Link>
          </div>
        </div>

        {/* Right: 3D Vertical 9:16 iPhone Mockup */}
        <div className="lg:col-span-6 flex justify-center items-center relative">
          <div
            className="absolute inset-0 rounded-full scale-110 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(245,158,11,0.16) 0%, rgba(245,158,11,0) 70%)",
            }}
          />
          <PhoneMockup />
        </div>
      </div>
    </section>
  );
}
