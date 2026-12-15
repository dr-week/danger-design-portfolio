"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const HEADLINES = [
  { top: "MOTION, BRAND", accent: "& AI SYSTEMS" },
  { top: "SCROLL-STOPPING", accent: "REELS & 3D" },
  { top: "BOLD VISUALS,", accent: "ZERO BORING" },
  { top: "CRAFTED IN GOA,", accent: "BUILT TO POP" },
  { top: "IDEAS IN MOTION,", accent: "BRANDS IN ORBIT" },
];

const getNextDelay = () => 5000 + Math.floor(Math.random() * 3001);

export default function HeroHeadline() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIdx((prev) => {
        let next = Math.floor(Math.random() * HEADLINES.length);
        while (next === prev) next = Math.floor(Math.random() * HEADLINES.length);
        return next;
      });
    }, getNextDelay());
    return () => clearTimeout(timer);
  }, [idx]);

  const current = HEADLINES[idx];

  return (
    <h1 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-black tracking-tight text-white uppercase leading-[0.98] min-h-[4.8rem] sm:min-h-[7.5rem] lg:min-h-[8.5rem] flex items-center justify-center lg:justify-start">
      <AnimatePresence mode="wait">
        <motion.span
          key={idx}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="block"
        >
          {current.top} <br className="hidden sm:inline" />
          <span className="text-brand-gradient">{current.accent}</span>
        </motion.span>
      </AnimatePresence>
    </h1>
  );
}
