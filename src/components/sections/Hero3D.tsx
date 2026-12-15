"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { REEL_VIDEOS, type ReelVideo } from "@/config/videoData";
import { shuffleReels } from "@/utils/shuffleReels";
import { useDeviceMode } from "@/hooks/useDeviceMode";
import AsciiMatrixBackground from "@/components/ui/AsciiMatrixBackground";
import PhoneMockup from "@/components/ui/PhoneMockup";
import ViewportFrame from "@/components/hud/ViewportFrame";
import BottomTicker from "@/components/hud/BottomTicker";
import HeroLeft from "@/components/hero/HeroLeft";
import FloatingReelCards from "@/components/hero/FloatingReelCards";
import StageOrnaments from "@/components/hero/StageOrnaments";

export default function Hero3D() {
  const { isMobile } = useDeviceMode();
  const [playlist, setPlaylist] = useState<ReelVideo[]>(REEL_VIDEOS);
  const [activeIndex, setActiveIndex] = useState(0);
  useEffect(() => {
    setPlaylist(shuffleReels(REEL_VIDEOS));
    setActiveIndex(0);
  }, []);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : 50]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : 24]);
  const yPhone = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : -45]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full md:min-h-[100svh] flex flex-col justify-between pt-14 md:pt-16 overflow-hidden bg-bg"
    >
      <ViewportFrame />

      <motion.div style={{ y: yBg }} className="absolute inset-0 pointer-events-none">
        <AsciiMatrixBackground color="#ff6b00" opacity={0.15} fontSize={12} interactive />
      </motion.div>

      <div className="relative z-10 flex-1 flex items-start lg:items-center px-5 md:px-12 lg:px-16 pt-2 pb-5 md:py-6">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          <motion.div style={{ y: yText }} className="lg:col-span-6">
            <HeroLeft />
          </motion.div>

          <motion.div
            style={{ y: yPhone }}
            className="lg:col-span-6 flex flex-col-reverse lg:flex-row items-center justify-center gap-3 relative"
          >
            <div
              className="absolute inset-0 rounded-full scale-110 pointer-events-none glow-brand-orange"
              style={{
                background:
                  "radial-gradient(circle at 60% 45%, rgba(255, 107, 0, 0.16), transparent 62%)",
              }}
            />
            <StageOrnaments />
            <div className="lg:-mr-4 z-20">
              <FloatingReelCards playlist={playlist} activeIndex={activeIndex} onSelect={setActiveIndex} />
            </div>
            <PhoneMockup
              playlist={playlist}
              activeIndex={activeIndex}
              onSelectIndex={setActiveIndex}
              onRestricted={(badId) =>
                setPlaylist((prev) => {
                  const next = prev.filter((v) => v.id !== badId);
                  return next.length > 0 ? next : prev;
                })
              }
            />
          </motion.div>
        </div>
      </div>

      <BottomTicker />
    </section>
  );
}
