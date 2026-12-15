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

export function getWheelTransform(d: number, radius = 1600) {
  const angle = d / radius;
  const x = Math.sin(angle) * radius;
  const y = (1 - Math.cos(angle)) * radius;
  const rotateDeg = angle * (180 / Math.PI);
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
