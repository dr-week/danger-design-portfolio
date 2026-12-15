export interface ReelVideo {
  id: string;
  title: string;
  category: string;
  localSrc?: string;
}

export const REEL_VIDEOS: ReelVideo[] = [
  { id: "WgRE2oa4dS4", category: "3D & MOTION", title: "Ice Bottles — 3D Short", localSrc: "/videos/reel-01.mp4" },
  { id: "MF_5UYoBcHg", category: "AI VIDEO", title: "Office Freeze — AI" },
  { id: "ilx38d4slso", category: "3D & VFX", title: "Maruti Omni RBW Mod" },
  { id: "QiAxx9mHI7A", category: "MOTION", title: "Animated Invite Card" },
  { id: "i3zSLeaK3tE", category: "EDITING", title: "Himalayas Road Trip" },
  { id: "as-O5psBqwM", category: "CAR REELS", title: "Akira Nakai Omni Reel" },
];
