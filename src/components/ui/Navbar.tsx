"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Volume2, VolumeX, Menu, X, ArrowUpRight } from "lucide-react";
import { toggleSFX, playClickSound } from "@/utils/audio";
import { withBasePath } from "@/utils/path";
import MobileMenu from "./MobileMenu";

const NAV_LINKS = [
  { href: "/#archive", label: "[ WORK ]", isRoute: false },
  { href: "/#services", label: "[ SERVICES ]", isRoute: false },
  { href: "/culture", label: "[ CULTURE ]", isRoute: true },
  { href: "/cv", label: "[ CV ]", isRoute: true },
  { href: "/lab", label: "[ LABS ]", isRoute: true },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);
  const [istTime, setIstTime] = useState("11:15 AM IST");

  useEffect(() => {
    const update = () => {
      const now = new Date().toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      setIstTime(`${now.toUpperCase()} IST`);
    };
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleToggleSFX = () => {
    const nextState = toggleSFX();
    setSfxOn(nextState);
    if (nextState) playClickSound();
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#09090B]/85 backdrop-blur-md border-b border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" onClick={playClickSound} className="flex items-center gap-2.5 shrink-0">
          <img
            src={withBasePath("/logo.png")}
            alt="Danger Labs"
            width={26}
            height={26}
            className="w-6 h-6 object-contain"
          />
          <div>
            <div className="flex items-center gap-1.5 font-black text-sm tracking-tight text-zinc-100 uppercase">
              <span>DANGER.LABS //</span>
              <span className="w-2 h-2 rounded-full bg-brand-gradient animate-pulse" />
            </div>
            <span className="hidden sm:block font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
              MULTIDISCIPLINARY ENGINE // GOA, INDIA
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-5 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
          {NAV_LINKS.map((item) =>
            item.isRoute ? (
              <Link key={item.href} href={item.href} onClick={playClickSound} className="hover:text-orange-400 transition-colors">
                {item.label}
              </Link>
            ) : (
              <a key={item.href} href={item.href} onClick={playClickSound} className="hover:text-orange-400 transition-colors">
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:flex flex-col items-end font-mono text-[9px] leading-tight">
            <span className="text-zinc-300">{istTime} // GOA, IN</span>
            <button onClick={handleToggleSFX} className="text-orange-400 hover:text-orange-300 flex items-center gap-1">
              {sfxOn ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
              <span>[ SOUND: {sfxOn ? "ON" : "OFF"} ]</span>
            </button>
          </div>

          <a
            href="/#contact"
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-md bg-zinc-900 border border-zinc-700 hover:border-orange-400 font-mono text-[10px] font-bold text-zinc-100 uppercase tracking-wider transition-colors"
          >
            <span>START PROJECT</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-orange-400" />
          </a>

          <button
            onClick={() => { playClickSound(); setMobileMenuOpen(!mobileMenuOpen); }}
            className="lg:hidden min-w-[40px] min-h-[40px] flex items-center justify-center border border-zinc-800 bg-zinc-900 text-orange-400 rounded-md"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <MobileMenu open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </header>
  );
}
