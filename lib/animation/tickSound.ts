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

function playCardNoise(context: AudioContext, now: number, duration: number, frequency: number, peak: number): void {
  const frameCount = Math.max(1, Math.floor(context.sampleRate * duration));
  const buffer = context.createBuffer(1, frameCount, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let index = 0; index < frameCount; index += 1) {
    data[index] = (Math.random() * 2 - 1) * (1 - index / frameCount);
  }

  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();
  source.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(frequency, now);
  filter.Q.setValueAtTime(0.75, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peak, now + Math.min(0.008, duration / 4));
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(context.destination);
  source.start(now);
  source.stop(now + duration + 0.01);
  source.addEventListener("ended", () => {
    source.disconnect();
    filter.disconnect();
    gain.disconnect();
  }, { once: true });
}

export function playCardInteractionSound(kind: CardSound): void {
  if (typeof window === "undefined") return;

  try {
    const AudioContextConstructor = window.AudioContext
      ?? (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextConstructor) return;

    audioContext ??= new AudioContextConstructor();
    const context = audioContext;
    if (context.state === "suspended") void context.resume();
    const now = context.currentTime;

    if (kind === "drag") {
      // Two short layers create a soft paper rustle rather than a synthetic click.
      playCardNoise(context, now, 0.12, 2600, 0.032);
      playCardNoise(context, now + 0.018, 0.075, 4200, 0.018);
    } else if (kind === "drop") {
      // A soft paper slap made only from filtered noise, without a pitched pop.
      playCardNoise(context, now, 0.14, 1900, 0.045);
      playCardNoise(context, now + 0.012, 0.09, 3300, 0.022);
    } else if (kind === "edit") {
      playCardNoise(context, now, 0.1, 3400, 0.04);
    } else {
      playCardNoise(context, now, 0.12, 2100, 0.042);
      playCardNoise(context, now + 0.018, 0.075, 3700, 0.018);
    }
  } catch {
    // Optional feedback must never affect the assessment.
  }
}
