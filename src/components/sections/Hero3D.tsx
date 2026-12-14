"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AsciiMatrixBackground from "@/components/ui/AsciiMatrixBackground";
import PhoneMockup from "@/components/ui/PhoneMockup";
import { SOCIALS } from "@/config/socials";

export default function Hero3D() {
  return (
    <section className="relative min-h-[92vh] w-full flex items-center px-6 md:px-12 lg:px-24 pt-24 pb-16 overflow-hidden bg-bg">
      <AsciiMatrixBackground color="#f59e0b" opacity={0.14} fontSize={12} interactive />

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Punchy Value Proposition */}
        <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-mono text-amber-400 uppercase tracking-widest rounded-md">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            DANGER.LABS // GOA, INDIA
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-text-primary uppercase leading-[1.05]">
            Motion, Brand &amp;{" "}
            <span className="text-amber-400">AI Systems</span>
          </h1>

          <p className="font-mono text-sm sm:text-base text-zinc-300 max-w-xl mx-auto lg:mx-0">
            High-impact video reels, brand identity, and fast web automation built by Dishant Naik.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
            <a
              href="#contact"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-3 bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-wider rounded-md transition-colors"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <Link
              href="#archive"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-3 bg-surface border border-border hover:border-amber-400 text-zinc-100 font-mono text-xs font-bold uppercase tracking-wider rounded-md transition-colors"
            >
              View Work
            </Link>

            <a
              href={SOCIALS.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-3 font-mono text-xs text-zinc-400 hover:text-amber-400 uppercase tracking-wider transition-colors"
            >
              YouTube {SOCIALS.youtube.handle}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right: 3D Mobile YouTube Reel Mockup */}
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
