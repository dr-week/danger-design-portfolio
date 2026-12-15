import type { Metadata } from "next";
import WorkArchiveGrid from "@/components/work/WorkArchiveGrid";

export const metadata: Metadata = {
  title: "All Work — Danger.Labs",
  description: "Full creative portfolio of packaging, campaign, editorial, brand identity, and 3D motion work.",
};

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0B] text-white">
      <WorkArchiveGrid />
    </main>
  );
}
