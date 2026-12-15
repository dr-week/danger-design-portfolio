"use client";

import { useEffect, useState } from "react";

export function useDeviceMode() {
  const [state, setState] = useState({ isMobile: false, isTablet: false, isTouch: false });

  useEffect(() => {
    const mqMob = window.matchMedia("(max-width: 767px)");
    const mqTab = window.matchMedia("(min-width: 768px) and (max-width: 1023px)");
    const mqTouch = window.matchMedia("(pointer: coarse)");
    const update = () =>
      setState({ isMobile: mqMob.matches, isTablet: mqTab.matches, isTouch: mqTouch.matches });

    update();
    mqMob.addEventListener("change", update);
    mqTab.addEventListener("change", update);
    mqTouch.addEventListener("change", update);
    return () => {
      mqMob.removeEventListener("change", update);
      mqTab.removeEventListener("change", update);
      mqTouch.removeEventListener("change", update);
    };
  }, []);

  return { ...state, isDesktop: !state.isMobile && !state.isTablet };
}
