"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import InstagramConnectCard from "@/components/ui/InstagramConnectCard";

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
    <section id="contact" className="px-6 md:px-12 lg:px-24 py-24 md:py-32 border-t border-border bg-bg">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <div className="inline-flex items-center gap-2 border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-mono text-amber-400 uppercase tracking-widest mb-3 rounded-md">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            START A PROJECT - LET'S WORK TOGETHER
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black tracking-tight text-text-primary uppercase"
          >
            Have a project in mind?
          </motion.h2>
          <p className="font-mono text-sm text-zinc-300 mt-2">
            * Direct response within 24 hours. Serving Indian & international clients.
          </p>
        </div>

        <InstagramConnectCard />

        {status === "sent" ? (
          <div className="bg-surface border border-amber-400 p-6 space-y-2 rounded-md">
            <h3 className="text-lg font-bold text-amber-400">Request Sent Successfully!</h3>
            <p className="text-xs text-zinc-300">Thank you for reaching out. We will review your project specs and contact you within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                name="name"
                required
                placeholder="Your Name / Company"
                className="w-full bg-surface border border-border/80 focus:border-amber-400 outline-none p-3.5 font-mono text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors rounded-md"
              />
              <input
                name="email"
                type="email"
                required
                placeholder="Email Address"
                className="w-full bg-surface border border-border/80 focus:border-amber-400 outline-none p-3.5 font-mono text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors rounded-md"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                name="phone"
                placeholder="Phone Number (WhatsApp optional)"
                className="w-full bg-surface border border-border/80 focus:border-amber-400 outline-none p-3.5 font-mono text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors rounded-md"
              />
              <div>
                <label className="block font-mono text-xs text-zinc-300 uppercase tracking-widest mb-2 font-bold">
                  Project Budget Range (INR ₹)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {BUDGET_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedBudget(opt)}
                      className={`px-2.5 py-1.5 font-mono text-xs border transition-colors rounded-md ${
                        selectedBudget === opt
                          ? "border-amber-400 bg-amber-400 text-black font-extrabold"
                          : "border-border bg-surface text-zinc-300 hover:border-amber-400 font-medium"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <textarea
              name="message"
              required
              rows={4}
              placeholder="Tell us about your project requirements (UI/UX Engineering, Local LLM Integration, Web App, Code Base)..."
              className="w-full bg-surface border border-border/80 focus:border-amber-400 outline-none p-3.5 font-mono text-sm text-zinc-100 placeholder:text-zinc-500 resize-none transition-colors rounded-md"
            />

            <div className="pt-2 space-y-4">
              <button
                type="submit"
                disabled={status === "sending"}
                data-cursor-hover
                className="w-full font-mono bg-amber-400 text-black px-8 py-4 text-xs font-black uppercase tracking-widest hover:bg-amber-300 transition-all disabled:opacity-50 cursor-pointer shadow-xl rounded-md flex items-center justify-center gap-2"
              >
                <span>{status === "sending" ? "TRANSMITTING BRIEF..." : "TRANSMIT PROJECT BRIEF"}</span>
                <span>→</span>
              </button>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] font-mono text-zinc-400 px-1 pt-1">
                <span>* Direct email dispatch to studio inbox</span>
                <a
                  href="https://wa.me/?text=Hi%2C%20I%20saw%20your%20portfolio%20and%20want%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:text-white underline transition-colors"
                >
                  Need instant answer? WhatsApp Studio →
                </a>
              </div>
            </div>

            {status === "error" && (
              <p className="font-mono text-red-400 text-xs">Error sending message — please try again or chat via WhatsApp directly.</p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
