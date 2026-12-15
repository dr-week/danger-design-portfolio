"use client";

import WorkSection from "@/components/WorkSection";
import ZuariTelemetryHUD from "@/components/ui/ZuariTelemetryHUD";
import { useAppStore } from "@/store/useAppStore";
import { useEffect } from "react";

export default function SystemsDomain() {
  const setAtmosphere = useAppStore((state) => state.setAtmosphere);

  useEffect(() => {
    setAtmosphere("brutalist-lab");
  }, [setAtmosphere]);

  return (
    <main className="min-h-screen bg-transparent pt-20">
      <div className="max-w-6xl mx-auto px-6 pb-4">
        <ZuariTelemetryHUD />
      </div>
      <WorkSection domainId="systems" />
    </main>
  );
}
