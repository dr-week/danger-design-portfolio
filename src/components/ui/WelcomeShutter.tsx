"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import BrandLogo3D from "@/components/ui/BrandLogo3D";

const STORAGE_KEY = "danger_shutter_seen";

export default function WelcomeShutter() {
  const [phase, setPhase] = useState<"closed" | "opening" | "done">("done");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }
    setPhase("closed");
    const t1 = setTimeout(() => setPhase("opening"), 320);
    const t2 = setTimeout(() => setPhase("done"), 1250);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "done") return null;
  const isOpen = phase === "opening";

  return (
    <AnimatePresence>
      <div
        onClick={() => setPhase("done")}
        aria-label="Welcome shutter"
        className="fixed inset-0 z-[100] pointer-events-auto overflow-hidden select-none cursor-pointer"
      >
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: isOpen ? "-102%" : 0 }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-x-0 top-0 h-1/2 bg-[#0A0A0B] border-b border-orange-500/40 flex items-end justify-center pb-5"
        >
          <span className="font-mono text-[10px] tracking-[0.35em] text-zinc-400 uppercase">
            DANGER.LABS // GOA
          </span>
        </motion.div>

        <motion.div
          initial={{ y: 0 }}
          animate={{ y: isOpen ? "102%" : 0 }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0A0A0B] border-t border-orange-500/40 flex items-start justify-center pt-5"
        >
          <span className="font-mono text-[11px] tracking-[0.25em] text-orange-400 uppercase">
            Welcome in
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 1, scale: 0.92 }}
          animate={{ opacity: isOpen ? 0 : 1, scale: isOpen ? 1.15 : 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <div className="w-16 h-16 rounded-2xl bg-[#121214] border border-orange-500/50 flex items-center justify-center shadow-[0_0_40px_rgba(255,107,0,0.35)]">
            <BrandLogo3D size={44} className="w-11 h-11" />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
