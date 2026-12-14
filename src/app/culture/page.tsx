"use client";

import WorkSection from "@/components/WorkSection";
import Hero3D from "@/components/sections/Hero3D";
import InstagramPostGrid from "@/components/ui/InstagramPostGrid";
import { CULTURE_POSTS } from "@/data/instagram-posts";
import { useAppStore } from "@/store/useAppStore";
import { useEffect } from "react";

export default function CultureDomain() {
  const setAtmosphere = useAppStore((state) => state.setAtmosphere);

  useEffect(() => {
    setAtmosphere("darkroom");
  }, [setAtmosphere]);

  return (
    <main className="min-h-screen bg-transparent">
      <Hero3D />
      <WorkSection domainId="culture" />
      <InstagramPostGrid title="@DANGER.LABS // CULTURE & BRANDS" posts={CULTURE_POSTS} />
    </main>
  );
}
