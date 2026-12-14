"use client";

import { useState } from "react";
import CvHeader from "@/components/cv/CvHeader";
import CvSkills from "@/components/cv/CvSkills";
import CvExperience from "@/components/cv/CvExperience";
import { CV_EDUCATION } from "@/data/cvData";
import { SOCIALS } from "@/config/socials";

export default function DeveloperCVPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(SOCIALS.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-bg text-text-primary px-5 md:px-12 lg:px-24 pt-24 pb-16">
      <div className="max-w-4xl mx-auto space-y-8">
        <CvHeader copied={copied} onCopyEmail={handleCopyEmail} onPrint={handlePrint} />
        <CvSkills />
        <CvExperience />

        <section className="space-y-4">
          <h2 className="font-mono text-xs text-amber-400 uppercase tracking-widest">
            // EDUCATION
          </h2>
          {CV_EDUCATION.map((edu) => (
            <div key={edu.degree} className="bg-surface border border-border/80 rounded-md p-4 flex flex-wrap justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-text-primary">{edu.degree}</h3>
                <p className="font-mono text-xs text-zinc-400">{edu.school}</p>
              </div>
              <span className="font-mono text-xs text-amber-400">{edu.period}</span>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
