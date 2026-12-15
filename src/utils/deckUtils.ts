import type { PortfolioItem } from "@/config/portfolioTypes";

export function normalizeCategory(value: string): string {
  return value.toUpperCase().trim();
}

export function shuffleProjects<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function matchesCategory(item: PortfolioItem, activeCategory: string): boolean {
  const target = normalizeCategory(activeCategory);
  if (target === "ALL") return true;
  if (normalizeCategory(item.tag) === target) return true;
  if (normalizeCategory(item.category).includes(target)) return true;
  return item.techStack.some((t) => normalizeCategory(t).includes(target));
}

export function getCircularWindow<T>(items: T[], startIndex: number, count = 4): T[] {
  if (items.length === 0) return [];
  const limit = Math.min(count, items.length);
  const out: T[] = [];
  for (let i = 0; i < limit; i += 1) {
    out.push(items[(startIndex + i) % items.length]);
  }
  return out;
}
