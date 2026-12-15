"use client";

import { useEffect, useState } from "react";
import { Monitor, X } from "lucide-react";
import { useDeviceMode } from "@/hooks/useDeviceMode";

const STORAGE_KEY = "dismiss_desktop_notice";

export default function MobileDesktopNotice() {
  const { isMobile } = useDeviceMode();
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    try {
      setDismissed(sessionStorage.getItem(STORAGE_KEY) === "1");
    } catch {
      setDismissed(false);
    }
  }, []);

  if (!isMobile || dismissed) return null;

  const dismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div
      role="status"
      className="fixed bottom-3 left-3 right-3 z-40 md:hidden flex items-center justify-between gap-2 rounded-xl bg-[#121214]/95 border border-orange-500/35 px-3.5 py-2 shadow-2xl"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <Monitor className="w-4 h-4 text-orange-400 shrink-0" />
        <p className="font-mono text-[11px] text-zinc-200 leading-snug">
          For the full 3D experience, visit on desktop.
        </p>
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss notice"
        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-zinc-400 hover:text-white shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
