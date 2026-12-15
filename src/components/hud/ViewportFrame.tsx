"use client";

export default function ViewportFrame() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 hidden md:block select-none">
      {/* Subtle Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ff6b00 1px, transparent 1px), linear-gradient(to bottom, #ff6b00 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Corner Viewfinder Brackets */}
      <span className="absolute top-20 left-5 w-5 h-5 border-t-2 border-l-2 border-orange-500/50" />
      <span className="absolute top-20 right-5 w-5 h-5 border-t-2 border-r-2 border-orange-500/50" />
      <span className="absolute bottom-14 left-5 w-5 h-5 border-b-2 border-l-2 border-orange-500/50" />
      <span className="absolute bottom-14 right-5 w-5 h-5 border-b-2 border-r-2 border-orange-500/50" />

      {/* Vertical Goa Coordinates */}
      <div className="absolute left-3 top-1/2 -translate-y-1/2 -rotate-90 origin-center font-mono text-[10px] tracking-[0.25em] text-orange-400/50 uppercase">
        15.2993° N · GOA, INDIA
      </div>
      <div className="absolute right-3 top-1/2 -translate-y-1/2 rotate-90 origin-center font-mono text-[10px] tracking-[0.25em] text-orange-400/50 uppercase">
        73.8278° E · DANGER.LABS
      </div>
    </div>
  );
}
