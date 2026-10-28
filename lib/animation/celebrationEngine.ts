export const CELEBRATION_PRESETS = [
  "star-explosion",
  "prism-wave",
  "constellation",
  "vortex",
  "solar-pulse",
  "stardust",
  "mini-fireworks",
  "falling-stars",
] as const;

export type CelebrationPreset = (typeof CELEBRATION_PRESETS)[number];
export type CelebrationMilestone = "phase" | "final" | null;

let recentPresets: CelebrationPreset[] = [];
let lastSoundAt = 0;

const randomIndex = (length: number): number => {
  if (typeof crypto !== "undefined" && "getRandomValues" in crypto) {
    const buffer = new Uint32Array(1);
    crypto.getRandomValues(buffer);
    return buffer[0] % length;
  }
  return Math.floor(Math.random() * length);
};

export function selectCelebrationPreset(milestone: CelebrationMilestone = null): CelebrationPreset {
  if (milestone === "final") return "mini-fireworks";
  if (milestone === "phase") {
    const selected: CelebrationPreset = recentPresets.at(-1) === "solar-pulse" ? "star-explosion" : "solar-pulse";
    recentPresets = [...recentPresets, selected].slice(-3);
    return selected;
  }

  const available = CELEBRATION_PRESETS.filter((preset) => !recentPresets.includes(preset));
  const pool = available.length > 0 ? available : CELEBRATION_PRESETS.filter((preset) => preset !== recentPresets.at(-1));
  const selected = pool[randomIndex(pool.length)];
  recentPresets = [...recentPresets, selected].slice(-3);
  return selected;
}

export function resetCelebrationHistory(): void {
  recentPresets = [];
}

const AUDIO_MUTE_KEY = "brujula-celebration-sound-muted";
let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioContextConstructor = window.AudioContext
    ?? (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextConstructor) return null;
  audioContext ??= new AudioContextConstructor();
  if (audioContext.state === "suspended") void audioContext.resume();
  return audioContext;
}

function muted(): boolean {
  if (typeof window === "undefined") return false;
  try { return window.localStorage.getItem(AUDIO_MUTE_KEY) === "true"; } catch { return false; }
}

function tone(context: AudioContext, frequency: number, start: number, duration: number, volume: number, type: OscillatorType = "sine"): void {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

function sweep(context: AudioContext, start: number, from: number, to: number, duration: number, volume: number): void {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(from, start);
  oscillator.frequency.exponentialRampToValueAtTime(to, start + duration);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

export function playCelebrationSound(preset: CelebrationPreset, milestone: CelebrationMilestone = null): void {
  if (typeof window === "undefined" || muted()) return;
  const now = performance.now();
  if (now - lastSoundAt < 180) return;
  lastSoundAt = now;

  try {
    const context = getAudioContext();
    if (!context) return;
    const start = context.currentTime + 0.008;
    const volume = milestone === "final" ? 0.052 : 0.038;

    switch (preset) {
      case "star-explosion":
        tone(context, 880, start, 0.14, volume, "sine");
        tone(context, 1320, start + 0.075, 0.28, volume * 0.72, "sine");
        break;
      case "prism-wave":
        sweep(context, start, 390, 1120, 0.42, volume * 0.72);
        tone(context, 1568, start + 0.36, 0.2, volume * 0.58, "sine");
        break;
      case "constellation":
        [660, 784, 988, 1175].forEach((frequency, index) => tone(context, frequency, start + index * 0.075, 0.18, volume * 0.65, "sine"));
        break;
      case "vortex":
        sweep(context, start, 180, 760, 0.32, volume * 0.48);
        tone(context, 1245, start + 0.26, 0.16, volume * 0.74, "triangle");
        break;
      case "solar-pulse":
        tone(context, 330, start, 0.22, volume * 0.72, "sine");
        tone(context, 990, start + 0.12, 0.3, volume, "sine");
        break;
      case "stardust":
        [1318, 1568, 1760].forEach((frequency, index) => tone(context, frequency, start + index * 0.11, 0.2, volume * 0.55, "sine"));
        break;
      case "mini-fireworks":
        tone(context, 740, start, 0.12, volume * 0.8, "triangle");
        tone(context, 1047, start + 0.14, 0.12, volume * 0.72, "sine");
        tone(context, 1568, start + 0.29, 0.3, volume, "sine");
        break;
      case "falling-stars":
        tone(context, 1175, start, 0.16, volume * 0.72, "sine");
        tone(context, 1568, start + 0.12, 0.32, volume * 0.8, "sine");
        break;
    }
  } catch {
    // Sound is optional and must never block the assessment.
  }
}

export function setCelebrationSoundMuted(value: boolean): void {
  try { window.localStorage.setItem(AUDIO_MUTE_KEY, String(value)); } catch { /* optional preference */ }
}

export function isCelebrationSoundMuted(): boolean { return muted(); }
