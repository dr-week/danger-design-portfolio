"use client";

import { Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { withBasePath } from "@/utils/path";

const INSTAGRAM_URL = "https://www.instagram.com/danger.labs/";
const PHONE_DISPLAY = "7559121720";
const PHONE_HREF = "tel:+917559121720";
const WHATSAPP_HREF = "https://wa.me/917559121720";

export default function InstagramConnectCard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-surface border border-border/80 rounded-md p-6 items-center">
      {/* QR Code Block */}
      <div className="md:col-span-4 flex flex-col items-center justify-center bg-white p-3 rounded-md w-fit mx-auto md:mx-0">
        <img
          src={withBasePath("/qr-danger-labs.svg")}
          alt="Scan to follow @danger.labs on Instagram"
          width={144}
          height={144}
          loading="lazy"
          decoding="async"
          className="w-36 h-36 object-contain"
        />
        <span className="mt-1.5 font-mono text-[10px] font-bold tracking-widest text-zinc-900 uppercase">
          @DANGER.LABS
        </span>
      </div>

      {/* Follow & Direct Contact Actions */}
      <div className="md:col-span-8 flex flex-col justify-between space-y-4 text-center md:text-left">
        <div>
          <span className="font-mono text-xs text-amber-400 uppercase tracking-widest">
            // DIRECT TRANSMISSION &amp; SOCIAL
          </span>
          <h3 className="text-xl font-bold text-text-primary mt-1">
            Follow @danger.labs or Connect Directly
          </h3>
          <p className="font-mono text-xs text-zinc-400 mt-1">
            Scan the QR code for daily CGI, spatial design &amp; motion drops, or reach out directly.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-wider rounded-md transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            Follow @danger.labs
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-bg border border-border hover:border-amber-400 text-zinc-100 font-mono text-xs font-bold tracking-wider rounded-md transition-colors"
          >
            <Phone className="w-4 h-4 text-amber-400" />
            {PHONE_DISPLAY}
          </a>

          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-bg border border-border hover:border-emerald-400 text-zinc-100 font-mono text-xs font-bold uppercase tracking-wider rounded-md transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
