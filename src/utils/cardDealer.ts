import type { CardPoolItem } from "@/data/cardPool";

export function dealInitialHand(pool: CardPoolItem[], count = 4): CardPoolItem[] {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

export function popRandomCard(
  currentHand: CardPoolItem[],
  pool: CardPoolItem[],
  direction: "left" | "right"
): CardPoolItem[] {
  if (currentHand.length === 0 || pool.length <= currentHand.length) {
    return currentHand;
  }
  const activeIds = new Set(currentHand.map((c) => c.id));
  const unseen = pool.filter((c) => !activeIds.has(c.id));
  if (unseen.length === 0) return currentHand;

  const nextCard = unseen[Math.floor(Math.random() * unseen.length)];
  if (direction === "right") {
    return [...currentHand.slice(1), nextCard];
  }
  return [nextCard, ...currentHand.slice(0, currentHand.length - 1)];
}
