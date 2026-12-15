import { portfolioItems } from "@/config/portfolio";
import { withBasePath } from "@/utils/path";

export type CardCategory = "BRANDING" | "CAMPAIGNS" | "PRINT" | "AI AUTOMATION";

export interface CardPoolItem {
  id: string;
  title: string;
  subtitle: string;
  category: CardCategory;
  image: string;
  tools: string[];
}

const CATEGORY_MAP: Record<string, CardCategory> = {
  PACKAGING: "PRINT",
  EDITORIAL: "PRINT",
  CAMPAIGN: "CAMPAIGNS",
  "IDENTITY & UI": "BRANDING",
  "3D & MOTION": "AI AUTOMATION",
};

const DEC_2026_CARDS: CardPoolItem[] = [
  { id: "dec-01", title: "Idea Launch Concept", subtitle: "3D concept art & visual direction", category: "AI AUTOMATION", image: withBasePath("/portfolio/dec-01.webp"), tools: ["Blender", "3D"] },
  { id: "dec-02", title: "Film Strip Lightbox", subtitle: "Analog cinema & editorial frame", category: "CAMPAIGNS", image: withBasePath("/portfolio/dec-02.webp"), tools: ["Editorial", "Film"] },
  { id: "dec-03", title: "3D Render Studio", subtitle: "Lighting, shading & spatial scene", category: "AI AUTOMATION", image: withBasePath("/portfolio/dec-03.webp"), tools: ["Blender", "CGI"] },
  { id: "dec-04", title: "Brand Identity Card", subtitle: "Print layout & stationery system", category: "PRINT", image: withBasePath("/portfolio/dec-04.webp"), tools: ["Print", "Brand"] },
];

export const CARD_POOL: CardPoolItem[] = [
  ...DEC_2026_CARDS,
  ...portfolioItems.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: item.description,
    category: CATEGORY_MAP[item.tag.toUpperCase()] ?? "BRANDING",
    image: item.image,
    tools: item.techStack,
  })),
];
