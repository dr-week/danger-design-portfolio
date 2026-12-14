"use client";

const BUDGET_OPTIONS = [
  "Under ₹50,000",
  "₹50K - ₹2 Lakhs",
  "₹2 Lakhs - ₹5 Lakhs",
  "₹5 Lakhs+",
];

interface ContactFieldsProps {
  status: "idle" | "sending" | "sent" | "error";
  selectedBudget: string;
  onSelectBudget: (budget: string) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

export default function ContactFields({
  status,
  selectedBudget,
  onSelectBudget,
  onSubmit,
}: ContactFieldsProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-5 pt-2">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          name="phone"
          placeholder="Phone Number (WhatsApp optional)"
          className="w-full bg-surface border border-border/80 focus:border-amber-400 outline-none p-3.5 font-mono text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors rounded-md"
        />
        <div>
          <label className="block font-mono text-xs text-zinc-300 uppercase tracking-widest mb-2 font-bold">
            Budget Range (INR ₹)
          </label>
          <div className="grid grid-cols-2 gap-2">
            {BUDGET_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => onSelectBudget(opt)}
                className={`min-h-[40px] px-2.5 py-1.5 font-mono text-xs border transition-colors rounded-md ${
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
        placeholder="Tell us about your project (Video/Motion, Brand Identity, Web & AI)..."
        className="w-full bg-surface border border-border/80 focus:border-amber-400 outline-none p-3.5 font-mono text-sm text-zinc-100 placeholder:text-zinc-500 resize-none transition-colors rounded-md"
      />

      <button
        type="submit"
        disabled={status === "sending"}
        data-cursor-hover
        className="w-full min-h-[48px] font-mono bg-amber-400 text-black px-8 py-3.5 text-xs font-black uppercase tracking-widest hover:bg-amber-300 transition-all disabled:opacity-50 cursor-pointer shadow-xl rounded-md flex items-center justify-center gap-2"
      >
        <span>{status === "sending" ? "TRANSMITTING BRIEF..." : "TRANSMIT PROJECT BRIEF"}</span>
        <span>→</span>
      </button>

      {status === "error" && (
        <p className="font-mono text-red-400 text-xs">
          Error sending message — please try again or chat via WhatsApp directly.
        </p>
      )}
    </form>
  );
}
