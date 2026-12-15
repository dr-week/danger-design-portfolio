import type { ReelVideo } from "@/config/videoData";

const STORAGE_KEY = "last_hero_reel";

export function shuffleReels(reels: ReelVideo[]): ReelVideo[] {
  const copy = [...reels];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  if (typeof window !== "undefined" && copy.length > 1) {
    try {
      const lastId = sessionStorage.getItem(STORAGE_KEY);
      if (lastId && copy[0].id === lastId) {
        [copy[0], copy[1]] = [copy[1], copy[0]];
      }
      sessionStorage.setItem(STORAGE_KEY, copy[0].id);
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  }
  return copy;
}
