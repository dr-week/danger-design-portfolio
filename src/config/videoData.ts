export interface ReelVideo {
  id: string;
  title: string;
  category: string;
  localSrc?: string;
}

export const REEL_VIDEOS: ReelVideo[] = [
  { id: "WgRE2oa4dS4", category: "3D & MOTION", title: "Ice Bottles — 3D", localSrc: "/videos/reel-01.mp4" },
  { id: "MF_5UYoBcHg", category: "AI VIDEO", title: "Office Freeze AI" },
  { id: "ilx38d4slso", category: "3D & VFX", title: "Omni RBW — VFX" },
  { id: "QiAxx9mHI7A", category: "MOTION", title: "Invite Motion" },
  { id: "i3zSLeaK3tE", category: "EDITING", title: "Himalayas Cut" },
  { id: "as-O5psBqwM", category: "CAR REELS", title: "Akira Nakai Reel" },
];

export function getRandomReelIndex(exclude?: number): number {
  if (REEL_VIDEOS.length <= 1) return 0;
  let next = Math.floor(Math.random() * REEL_VIDEOS.length);
  while (next === exclude) next = Math.floor(Math.random() * REEL_VIDEOS.length);
  return next;
}
