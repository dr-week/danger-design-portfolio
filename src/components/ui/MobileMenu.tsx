"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { playClickSound } from "@/utils/audio";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const LINKS = [
  { href: "/#archive", label: "// WORK ARCHIVE", isRoute: false, accent: false },
  { href: "/#services", label: "// SERVICES", isRoute: false, accent: false },
  { href: "/news", label: "// JOURNAL", isRoute: true, accent: false },
  { href: "/cv", label: "// CV RESUME", isRoute: true, accent: true },
  { href: "/lab", label: "// WEBGL LAB", isRoute: true, accent: false },
  { href: "/#contact", label: "// CONTACT", isRoute: false, accent: false },
];

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const handleNav = () => {
    playClickSound();
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-surface border-b border-border px-6 py-6 font-mono text-xs uppercase tracking-widest space-y-4"
        >
          {LINKS.map((item) =>
            item.isRoute ? (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleNav}
                className={`block font-bold ${
                  item.accent
                    ? "text-amber-400 hover:text-white"
                    : "text-text-primary hover:text-amber-400"
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNav}
                className="block text-text-primary hover:text-amber-400 font-bold"
              >
                {item.label}
              </a>
            )
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
