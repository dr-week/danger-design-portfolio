export interface SkillGroup {
  category: "web" | "3d" | "ai";
  label: string;
  items: string[];
}

export const CV_SKILLS: SkillGroup[] = [
  {
    category: "web",
    label: "WEB & FRONTEND",
    items: ["React.js", "Next.js", "Vue.js", "TypeScript", "JavaScript", "Tailwind CSS", "WordPress"],
  },
  {
    category: "3d",
    label: "3D, MOTION & DESIGN",
    items: ["Blender", "After Effects", "Premiere Pro", "DaVinci Resolve", "Figma", "Three.js"],
  },
  {
    category: "ai",
    label: "AI & AUTOMATION",
    items: ["Local LLMs (Ollama)", "Prompt Engineering", "AI Video Pipelines", "Node.js", "Rust"],
  },
];

export const CV_EDUCATION = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Goa University",
    period: "2021 – 2024",
  },
];
