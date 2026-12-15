"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useVelocity, useTransform, useSpring } from "framer-motion";
import { playScrollFilterFrequency } from "@/utils/audio";

interface KineticSkewWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export default function KineticSkewWrapper({
  children,
  className = "",
  id,
}: KineticSkewWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768);
  }, []);

  const { scrollY } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scrollVelocity = useVelocity(scrollY);

  // Flipped direction: scrolling down flexes naturally in reverse [4.5, -4.5]
  const skewRaw = useTransform(scrollVelocity, [-3000, 3000], [4.5, -4.5]);
  const skewY = useSpring(skewRaw, { stiffness: 260, damping: 32, mass: 0.6 });

  useEffect(() => {
    if (isTouch) return;
    return scrollVelocity.on("change", (latest) => {
      if (Math.abs(latest) > 500) {
        playScrollFilterFrequency(latest);
      }
    });
  }, [scrollVelocity, isTouch]);

  if (isTouch) {
    return (
      <div ref={containerRef} id={id} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={containerRef}
      id={id}
      style={{ skewY, willChange: "transform" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
