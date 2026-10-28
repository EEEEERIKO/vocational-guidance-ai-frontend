let audioContext: AudioContext | null = null;

/** Generates a short neutral selector tick; no external audio asset is required. */
export function playAgeTick(): void {
  if (typeof window === "undefined") return;

  try {
    const AudioContextConstructor = window.AudioContext
      ?? (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextConstructor) return;

    audioContext ??= new AudioContextConstructor();
    const context = audioContext;
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(1450, now);
    oscillator.frequency.exponentialRampToValueAtTime(900, now + 0.035);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.05);

    if (context.state === "suspended") void context.resume();
  } catch {
    // Audio is optional and must never interfere with the questionnaire.
  }
}

export type CardSound = "drag" | "edit" | "remove" | "drop";

export function playCardInteractionSound(kind: CardSound): void {
  if (typeof window === "undefined") return;

  try {
    const AudioContextConstructor = window.AudioContext
      ?? (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextConstructor) return;

    audioContext ??= new AudioContextConstructor();
    const context = audioContext;
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const frequencies: Record<CardSound, number> = { drag: 520, edit: 760, remove: 300, drop: 640 };
    const duration = kind === "drag" ? 0.025 : 0.055;

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequencies[kind], now);
    oscillator.frequency.exponentialRampToValueAtTime(frequencies[kind] * 0.72, now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(kind === "drag" ? 0.025 : 0.04, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.01);

    if (context.state === "suspended") void context.resume();
  } catch {
    // Optional feedback must never affect the assessment.
  }
}
