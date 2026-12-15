"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import AsciiMatrixBackground from "@/components/ui/AsciiMatrixBackground";
import PhoneMockup from "@/components/ui/PhoneMockup";
import ScrollGuideDot from "@/components/ui/ScrollGuideDot";
import { withBasePath } from "@/utils/path";

export default function Hero3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 24]);
  const yPhone = useTransform(scrollYProgress, [0, 1], [0, -45]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full min-h-[100svh] flex flex-col justify-center fluid-container pt-20 pb-10 overflow-hidden bg-bg"
    >
      <motion.div style={{ y: yBg }} className="absolute inset-0 pointer-events-none">
        <AsciiMatrixBackground color="#f59e0b" opacity={0.12} fontSize={12} interactive />
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <motion.div style={{ y: yText }} className="lg:col-span-6 space-y-4 text-center lg:text-left">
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

          <h1 className="fluid-h1 font-black tracking-tight text-text-primary uppercase">
            Motion, Brand &amp; <span className="text-brand-gradient">AI Systems</span>
          </h1>

          <p className="font-mono fluid-body text-zinc-300 max-w-md mx-auto lg:mx-0">
            Video reels, brand identity &amp; web automation.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
            <a
              href="#contact"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-brand-gradient text-black font-mono text-xs font-bold uppercase tracking-wider rounded-md"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <Link
              href="#archive"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-surface border border-zinc-500 hover:border-amber-400 text-zinc-100 font-mono text-xs font-bold uppercase tracking-wider rounded-md transition-colors"
            >
              View Work
            </Link>
          </div>
        </motion.div>

        <motion.div style={{ y: yPhone }} className="lg:col-span-6 flex justify-center items-center relative">
          <div className="absolute inset-0 rounded-full scale-110 pointer-events-none glow-brand-orange" />
          <PhoneMockup />
        </motion.div>
      </div>

      <ScrollGuideDot />
    </section>
  );
}
