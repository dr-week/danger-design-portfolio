"use client";

import Link from "next/link";
import { ArrowLeft, Mail, MapPin, Printer, Copy, Check, Phone } from "lucide-react";
import { PROFILE } from "@/config/profile";
import { SOCIALS } from "@/config/socials";

interface CvHeaderProps {
  copied: boolean;
  onCopyEmail: () => void;
  onPrint: () => void;
}

export default function CvHeader({ copied, onCopyEmail, onPrint }: CvHeaderProps) {
  return (
    <header className="space-y-6 border-b border-border pb-8">
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Link
          href="/"
          className="min-h-[44px] inline-flex items-center gap-2 font-mono text-xs text-zinc-400 hover:text-amber-400 uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCopyEmail}
            className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 bg-surface border border-border hover:border-amber-400 rounded-md font-mono text-xs text-zinc-200"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied" : "Copy Email"}
          </button>
          <button
            type="button"
            onClick={onPrint}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black rounded-md font-mono text-xs font-bold uppercase"
          >
            <Printer className="w-3.5 h-3.5" />
            Save PDF
          </button>
        </div>
      </div>

      <div>
        <span className="font-mono text-xs text-amber-400 uppercase tracking-widest">
          // CURRICULUM VITAE
        </span>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-text-primary uppercase mt-1">
          {PROFILE.name}
        </h1>
        <p className="font-mono text-sm text-zinc-300 mt-1">{PROFILE.role}</p>
        <p className="font-mono text-xs text-zinc-400 mt-3 max-w-2xl">{PROFILE.summary}</p>
      </div>

      <div className="flex flex-wrap gap-4 font-mono text-xs text-zinc-300">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-amber-400" /> {PROFILE.location}
        </span>
        <a href={SOCIALS.phone.href} className="inline-flex items-center gap-1.5 hover:text-amber-400">
          <Phone className="w-3.5 h-3.5 text-amber-400" /> {SOCIALS.phone.display}
        </a>
        <a href={`mailto:${SOCIALS.email}`} className="inline-flex items-center gap-1.5 hover:text-amber-400">
          <Mail className="w-3.5 h-3.5 text-amber-400" /> {SOCIALS.email}
        </a>
      </div>
    </header>
  );
}
