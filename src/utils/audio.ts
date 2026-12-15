// Zero-Dependency Soothing Web Audio API Sound FX Engine

let audioCtx: AudioContext | null = null;
let sfxEnabled = true;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function toggleSFX(): boolean {
  sfxEnabled = !sfxEnabled;
  return sfxEnabled;
}

export function isSFXEnabled(): boolean {
  return sfxEnabled;
}

/** Soft, warm water-drop tap sound for buttons */
export function playClickSound() {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, t);
    osc.frequency.exponentialRampToValueAtTime(260, t + 0.045);
    gain.gain.setValueAtTime(0.035, t);
    gain.gain.exponentialRampToValueAtTime(0.0005, t + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.045);
  } catch {
    // Ignore autoplay policy block
  }
}

/** Gentle airy whoosh/chime for reel & card swipes */
export function playSwipeHum() {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(280, t);
    osc.frequency.exponentialRampToValueAtTime(180, t + 0.09);
    gain.gain.setValueAtTime(0.035, t);
    gain.gain.exponentialRampToValueAtTime(0.0005, t + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.09);
  } catch {
    // Ignore autoplay policy block
  }
}

/** Soft harmonic two-note chime when opening a card/modal */
export function playCardSelectSound() {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const t = ctx.currentTime;
    [440, 660].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t + idx * 0.03);
      gain.gain.setValueAtTime(0.025, t + idx * 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0005, t + idx * 0.03 + 0.11);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t + idx * 0.03);
      osc.stop(t + idx * 0.03 + 0.11);
    });
  } catch {
    // Ignore autoplay policy block
  }
}

/** Subtle warm low-pass scroll filter */
export function playScrollFilterFrequency(velocity: number) {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const absVel = Math.min(Math.abs(velocity), 2000);
    if (absVel < 450) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(140 + (absVel / 2000) * 120, t);
    gain.gain.setValueAtTime(0.012, t);
    gain.gain.exponentialRampToValueAtTime(0.0005, t + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  } catch {
    // Ignore
  }
}
