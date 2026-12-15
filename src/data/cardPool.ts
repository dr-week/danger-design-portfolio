import { portfolioItems } from "@/config/portfolio";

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

export const CARD_POOL: CardPoolItem[] = portfolioItems.map((item) => ({
  id: item.id,
  title: item.title,
  subtitle: item.description,
  category: CATEGORY_MAP[item.tag.toUpperCase()] ?? "BRANDING",
  image: item.image,
  tools: item.techStack,
}));
