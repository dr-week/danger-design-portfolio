"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const GlobalCanvas = dynamic(() => import("@/components/ui/GlobalCanvas"), { ssr: false });

export default function DesktopCanvasGate() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    setEnabled(mq.matches);
  }, []);

  if (!enabled) return null;
  return <GlobalCanvas />;
}
