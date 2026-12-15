"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import InstagramConnectCard from "@/components/ui/InstagramConnectCard";
import AdaptiveText from "@/components/ui/AdaptiveText";
import ContactFields from "./ContactFields";

const BUDGET_OPTIONS = [
  "Under ₹50,000",
  "₹50K - ₹2 Lakhs",
  "₹2 Lakhs - ₹5 Lakhs",
  "₹5 Lakhs+"
];

export default function ContactSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [selectedBudget, setSelectedBudget] = useState<string>("₹50K - ₹2 Lakhs");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      budget: selectedBudget,
      message: String(form.get("message") || ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setStatus("sent");
        return;
      }
    } catch {
      // Static export fallback
    }

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${payload.name} (${payload.budget})`);
    const body = encodeURIComponent(
      `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nBudget: ${payload.budget}\n\n${payload.message}`
    );
    window.location.href = `mailto:dishant.inbox@gmail.com?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <section id="contact" className="px-5 md:px-12 lg:px-24 py-14 md:py-28 border-t border-border bg-bg">
      <div className="max-w-3xl mx-auto space-y-6 md:space-y-8">
        <div>
          <div className="inline-flex items-center gap-2 border border-orange-500/40 bg-orange-500/10 px-3 py-1 text-xs font-mono text-orange-400 uppercase tracking-widest mb-3 rounded-md">
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-ping" />
            <AdaptiveText mobile="START A PROJECT" desktop="START A PROJECT - LET'S WORK TOGETHER" />
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black tracking-tight text-text-primary uppercase"
          >
            Have a project in mind?
          </motion.h2>
          <p className="font-mono text-xs md:text-sm text-zinc-300 mt-2">
            <AdaptiveText
              mobile="* 24h response."
              desktop="* Direct response within 24 hours. Serving Indian & international clients."
            />
          </p>
        </div>

        <InstagramConnectCard />

        {status === "sent" ? (
          <div className="bg-surface border border-amber-400 p-6 space-y-2 rounded-md">
            <h3 className="text-lg font-bold text-amber-400">Request Sent Successfully!</h3>
            <p className="text-xs text-zinc-300">
              Thank you for reaching out. We will review your project specs and contact you within 24 hours.
            </p>
          </div>
        ) : (
          <ContactFields
            status={status}
            selectedBudget={selectedBudget}
            onSelectBudget={setSelectedBudget}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </section>
  );
}
