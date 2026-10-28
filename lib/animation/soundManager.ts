import { Howl } from "howler";

export type SoundId = "answerSubmitted" | "questionCompleted" | "phaseCompleted" | "cardSelected" | "cardSwiped" | (string & {});
export type SoundAsset = { src: string | string[]; volume?: number; loop?: boolean };

export class SoundManager {
  private readonly sounds = new Map<SoundId, Howl>();
  private assets = new Map<SoundId, SoundAsset>();
  private muted = false;
  private masterVolume = 1;

  register(id: SoundId, asset: SoundAsset): void {
    this.assets.set(id, asset);
  }

  play(id: SoundId): void {
    if (this.muted) return;
    const asset = this.assets.get(id);
    if (!asset) return;

    try {
      const existing = this.sounds.get(id);
      const sound = existing ?? new Howl({
        src: Array.isArray(asset.src) ? asset.src : [asset.src],
        volume: (asset.volume ?? 1) * this.masterVolume,
        loop: asset.loop ?? false,
        onloaderror: () => this.sounds.delete(id),
        onplayerror: () => this.sounds.delete(id),
      });
      this.sounds.set(id, sound);
      sound.volume((asset.volume ?? 1) * this.masterVolume);
      sound.play();
    } catch {
      // Missing assets and autoplay restrictions must never affect the assessment.
    }
  }

  setMuted(muted: boolean): void { this.muted = muted; }
  isMuted(): boolean { return this.muted; }

  setMasterVolume(volume: number): void {
    this.masterVolume = Math.min(1, Math.max(0, volume));
    this.sounds.forEach((sound, id) => sound.volume((this.assets.get(id)?.volume ?? 1) * this.masterVolume));
  }

  dispose(): void {
    this.sounds.forEach(sound => sound.unload());
    this.sounds.clear();
    this.assets.clear();
  }
}

export function createSoundManager(): SoundManager { return new SoundManager(); }
