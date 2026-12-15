"use client";

export default function StageOrnaments() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden md:flex items-center justify-center z-0 select-none">
      {/* Subtle Orbital Ring */}
      <svg
        viewBox="0 0 420 420"
        className="w-[380px] h-[380px] opacity-35 animate-[spin_28s_linear_infinite]"
        fill="none"
      >
        <ellipse
          cx="210"
          cy="210"
          rx="190"
          ry="72"
          transform="rotate(-18 210 210)"
          stroke="url(#orbitGrad)"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <defs>
          <linearGradient id="orbitGrad" x1="0" y1="0" x2="420" y2="420">
            <stop offset="0%" stopColor="#FF4D00" />
            <stop offset="100%" stopColor="#FFA000" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>

      {/* Top-Right Wireframe Cube */}
      <svg
        viewBox="0 0 48 48"
        className="absolute -top-4 right-2 w-10 h-10 opacity-40 animate-pulse"
        fill="none"
        stroke="#FF7A00"
        strokeWidth="1"
      >
        <polygon points="24,4 42,14 42,34 24,44 6,34 6,14" />
        <polyline points="6,14 24,24 42,14" />
        <line x1="24" y1="24" x2="24" y2="44" />
      </svg>

      {/* Bottom-Right Wireframe Cube */}
      <svg
        viewBox="0 0 48 48"
        className="absolute bottom-2 right-6 w-9 h-9 opacity-30"
        fill="none"
        stroke="#FFA000"
        strokeWidth="1"
      >
        <polygon points="24,4 42,14 42,34 24,44 6,34 6,14" />
        <polyline points="6,14 24,24 42,14" />
        <line x1="24" y1="24" x2="24" y2="44" />
      </svg>
    </div>
  );
}
