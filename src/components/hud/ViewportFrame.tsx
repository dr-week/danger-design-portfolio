"use client";

export default function ViewportFrame() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 hidden md:block select-none">
      {/* Subtle Dark Architectural Grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Faint Top-Center Label */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.28em] text-zinc-600 uppercase">
        DANGER.LABS // CREATIVE ENGINE // GOA
      </div>

      {/* Corner Viewfinder Brackets */}
      <span className="absolute top-20 left-5 w-5 h-5 border-t border-l border-zinc-700" />
      <span className="absolute top-20 right-5 w-5 h-5 border-t border-r border-zinc-700" />
      <span className="absolute bottom-14 left-5 w-5 h-5 border-b border-l border-zinc-700" />
      <span className="absolute bottom-14 right-5 w-5 h-5 border-b border-r border-zinc-700" />

      {/* Vertical Goa Coordinates */}
      <div className="absolute left-3 top-1/2 -translate-y-1/2 -rotate-90 origin-center font-mono text-[9px] tracking-[0.25em] text-zinc-600 uppercase">
        15.2993° N, 73.8278° E
      </div>
      <div className="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 origin-center font-mono text-[9px] tracking-[0.25em] text-zinc-600 uppercase">
        15.2993° N, 73.8278° E
      </div>
    </div>
  );
}
