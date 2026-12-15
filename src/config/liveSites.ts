export interface LiveProduct {
  name: string;
  tag: string;
  summary: string;
  liveUrl: string;
  repoUrl: string;
}

export const LIVE_PRODUCTS: LiveProduct[] = [
  {
    name: "Zuari Framework",
    tag: "WEB & WEBXR",
    summary: "<2.5KB Zero-VDOM reactive web & 120 FPS spatial HUD framework.",
    liveUrl: "https://dr-week.github.io/fast-framework/",
    repoUrl: "https://github.com/dr-week/fast-framework",
  },
  {
    name: "Goa Exam Prep",
    tag: "WEB APP",
    summary: "2,056+ timed mock test questions across 23 subjects (React + Vite).",
    liveUrl: "https://dr-week.github.io/GOA-govt-EXAM-PREP/",
    repoUrl: "https://github.com/dr-week/GOA-govt-EXAM-PREP",
  },
  {
    name: "RETRO-MIX",
    tag: "INTERACTIVE",
    summary: "Retro audio-visual web experience hosted on GitHub Pages.",
    liveUrl: "https://dr-week.github.io/RETRO-MIX/",
    repoUrl: "https://github.com/dr-week/RETRO-MIX",
  },
  {
    name: "Agent-DCODE",
    tag: "AI AGENT",
    summary: "Local-first autonomous AI coding agent with 3-tier memory.",
    liveUrl: "https://github.com/dr-week/Agent-DCODE",
    repoUrl: "https://github.com/dr-week/Agent-DCODE",
  },
];
