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

export function getWheelTransform(d: number) {
  const t = d / 650;
  const absT = Math.abs(t);
  const x = d;
  const y = Math.pow(absT, 3.2) * 95;
  const rotateDeg = Math.sign(t) * Math.pow(absT, 2.2) * 14;
  const scale = Math.max(0.72, 1.14 - Math.pow(absT, 1.35) * 0.36);
  const zIndex = Math.round(50 - absT * 30);
  const opacity = Math.max(0.4, 1 - Math.pow(absT, 2.6) * 0.6);
  return { x, y, rotateDeg, scale, opacity, zIndex };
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
