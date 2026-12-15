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
  { id: "uAK4X6TY5fQ", category: "VFX", title: "Mountain Reveal" },
  { id: "YlXIman1Xm4", category: "BRAND AD", title: "Bottle Flip Ad" },
  { id: "TdsVNrQ9ESQ", category: "CAMPAIGN", title: "CM Trophy Film" },
  { id: "PoJFmduPdb8", category: "AI VIDEO", title: "Rich Friend AI" },
  { id: "5f4JA_ZmIA8", category: "CULTURE", title: "Nerkasoor 2026" },
  { id: "NSDwdSsetX0", category: "BRAND REEL", title: "Danger.Labs Reel" },
  { id: "JmJC7GaGVyw", category: "AI VIDEO", title: "Frog Catch AI" },
  { id: "JYGJ4sBKDT0", category: "EVENT", title: "Goa Event Film" },
  { id: "41QR4K24Gl4", category: "3D & MOTION", title: "Ice Pop 3D" },
  { id: "AVwenmvpc5Y", category: "CREATIVE", title: "Industry Shift" },
  { id: "_s1bc8fhghA", category: "BRAND AD", title: "Live Event Cut" },
  { id: "V1e7uWxzUMY", category: "CAR REELS", title: "Coupe Launch Ad" },
  { id: "_8J7ttjTKQk", category: "CAR REELS", title: "SUV Launch Ad" },
  { id: "-wKJcZ20z1M", category: "TRAVEL", title: "Spiti Valley Ad" },
  { id: "H3gJSMn-vu4", category: "BRAND FILM", title: "Bottle Reveal" },
  { id: "UvCBJJcfhkI", category: "CAR REELS", title: "Hatchback Edit" },
  { id: "7nPm6_9NkWY", category: "DEEP TECH", title: "Hydrogen Drones" },
  { id: "0K4ZugMDFQI", category: "CASE STUDY", title: "Cart Recovery" },
  { id: "jwrhHxwhUSk", category: "STORY", title: "Goa Chef Map" },
  { id: "FwOOPZBg9e4", category: "STORY", title: "Local Drink Story" },
  { id: "25J0aJyigOk", category: "BRAND FILM", title: "Brand Film Shoot" },
  { id: "3TyjHOu9Eh0", category: "CREATIVE", title: "Truth vs Works" },
  { id: "xgBl6A9HgV4", category: "CAR REELS", title: "Porsche Leap" },
  { id: "AsUaKbtJ4mE", category: "CAR REELS", title: "BMW x Joker" },
  { id: "ILxsn-D4CBI", category: "CULTURE", title: "Goa Ganpati Live" },
  { id: "QoRN68BTPBQ", category: "CAR REELS", title: "Porsche Concept" },
  { id: "zZJMDpemkkI", category: "3D & VFX", title: "Warping Reality" },
  { id: "-87zCq0V4J8", category: "HOSPITALITY", title: "Udaipur Film" },
  { id: "WzK7g7KLXFo", category: "BRAND AD", title: "Lifestyle Cut" },
  { id: "3KCMibe7wpE", category: "REAL ESTATE", title: "Stay Melhor" },
  { id: "gm2QNYA2d9A", category: "REAL ESTATE", title: "Rainfall Living" },
  { id: "WzPfer0-L4U", category: "ARCHITECTURE", title: "Modern Living" },
  { id: "rL4_nzVamM8", category: "HOSPITALITY", title: "Smooth Arrivals" },
  { id: "p0QKb3GmSks", category: "ARCHITECTURE", title: "Peace & Luxury" },
  { id: "QBGNhh-A19Y", category: "ARCHITECTURE", title: "Modern Spaces" },
  { id: "_Nd-Do_pC0I", category: "TRAVEL", title: "Hills Escape" },
  { id: "DOtr0O-IHBk", category: "AI VIDEO", title: "AI Fashion Short" },
  { id: "vX139cK4tFI", category: "ARCHITECTURE", title: "Goa Retreat" },
  { id: "M0Q3niD_x4w", category: "HOSPITALITY", title: "Seaside Resort" },
  { id: "SRyxSzJUsrc", category: "SPORTS", title: "Football Plus" },
  { id: "QByuhVMS1FE", category: "HOSPITALITY", title: "Heritage Spaces" },
  { id: "ZVXoGwBdOpw", category: "ARCHITECTURE", title: "Build Craft" },
];

export function getRandomReelIndex(exclude?: number, total = REEL_VIDEOS.length): number {
  if (total <= 1) return 0;
  let next = Math.floor(Math.random() * total);
  while (next === exclude) next = Math.floor(Math.random() * total);
  return next;
}
