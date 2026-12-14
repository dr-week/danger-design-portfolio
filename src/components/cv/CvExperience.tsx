import { PROFILE } from "@/config/profile";

export default function CvExperience() {
  return (
    <section className="space-y-5 border-b border-border pb-8">
      <h2 className="font-mono text-xs text-amber-400 uppercase tracking-widest">
        // PROFESSIONAL EXPERIENCE
      </h2>

      <div className="space-y-4">
        {PROFILE.experience.map((exp) => (
          <div key={`${exp.company}-${exp.period}`} className="bg-surface border border-border/80 rounded-md p-5 space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-bold text-text-primary">
                {exp.role} · <span className="text-amber-400">{exp.company}</span>
              </h3>
              <span className="font-mono text-xs text-zinc-400">{exp.period}</span>
            </div>
            <p className="font-mono text-[11px] text-zinc-500">{exp.location}</p>
            <ul className="space-y-1 font-mono text-xs text-zinc-300 pt-1">
              {exp.highlights.map((h) => (
                <li key={h}>• {h}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
