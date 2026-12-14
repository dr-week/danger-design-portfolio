export interface ServicePillar {
  id: string;
  tag: string;
  title: string;
  summary: string;
  details: string[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "video-motion",
    tag: "01 // MOTION",
    title: "Video & Motion",
    summary: "Video editing, Reels, AI video, 3D/VFX & motion graphics.",
    details: [
      "High-retention Reels & YouTube edits",
      "AI-assisted video & 3D/VFX compositing",
      "Kinetic typography & brand motion systems",
    ],
  },
  {
    id: "brand-creative",
    tag: "02 // IDENTITY",
    title: "Brand & Creative",
    summary: "Logos, brand identity, graphic design & marketing creatives.",
    details: [
      "Custom logos & visual identity systems",
      "Social media & campaign creative direction",
      "Print, packaging & pitch-deck design",
    ],
  },
  {
    id: "web-ai",
    tag: "03 // SYSTEMS",
    title: "Web & AI Automation",
    summary: "Websites, UI/UX design, web apps & AI automation.",
    details: [
      "High-speed Next.js & React web apps",
      "Conversion-focused UI/UX architecture",
      "Custom AI workflows & client automation",
    ],
  },
];
