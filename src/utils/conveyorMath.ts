import type { CardPoolItem } from "@/data/cardPool";

export interface ConveyorCard extends CardPoolItem {
  ringKey: string;
}

export function padConveyorPool(items: CardPoolItem[], minCount = 9): ConveyorCard[] {
  if (items.length === 0) return [];
  const out: ConveyorCard[] = [];
  let round = 0;
  while (out.length < minCount) {
    for (const item of items) {
      out.push({ ...item, ringKey: `${item.id}-r${round}` });
      if (out.length >= Math.max(minCount, items.length)) break;
    }
    round += 1;
  }
  return out;
}

export function wrapRelative(raw: number, totalTrack: number): number {
  if (totalTrack <= 0) return 0;
  const half = totalTrack / 2;
  return ((((raw + half) % totalTrack) + totalTrack) % totalTrack) - half;
}

const FLAT_HALF_WIDTH = 320;

export function getWheelTransform(d: number) {
  const excess = Math.max(0, Math.abs(d) - FLAT_HALF_WIDTH);
  const x = d;
  const y = excess * excess * 0.00045;
  const rotateDeg = Math.sign(d) * Math.min(18, excess * 0.028);
  const opacity = Math.max(0.25, 1 - Math.abs(d) / 1400);
  const zIndex = Math.max(1, Math.round(20 - Math.abs(d) / 80));
  return { x, y, rotateDeg, opacity, zIndex };
}

export function getEdgeVelocity(normX: number, maxSpeed = 3.5): number {
  if (normX >= 0.3 && normX <= 0.7) return 0;
  if (normX < 0.3) {
    const t = (0.3 - normX) / 0.3;
    return -t * maxSpeed;
  }
  const t = (normX - 0.7) / 0.3;
  return t * maxSpeed;
}
