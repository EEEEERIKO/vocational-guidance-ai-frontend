export const ANIMATION_EVENTS = [
  "answer:submitted",
  "question:completed",
  "phase:completed",
  "card:selected",
  "card:swiped",
] as const;

export type AnimationEventName = (typeof ANIMATION_EVENTS)[number];
export type AnimationEffectId = "fade" | "scale" | "slide" | "spring" | "cardEntrance" | (string & {});

export type AnimationRequest = {
  effect: AnimationEffectId;
  event?: AnimationEventName;
  payload?: Record<string, unknown>;
  dedupeKey?: string;
};

export type AnimationSubscription = (request: AnimationRequest) => void;

/**
 * Event-only orchestration. It intentionally does not know about assessment persistence
 * or a rendering library, so visual effects can never change scoring or answer semantics.
 */
export class AnimationController {
  private readonly subscriptions = new Set<AnimationSubscription>();
  private readonly activeKeys = new Set<string>();

  subscribe(subscription: AnimationSubscription): () => void {
    this.subscriptions.add(subscription);
    return () => this.subscriptions.delete(subscription);
  }

  request(request: AnimationRequest): () => void {
    const key = request.dedupeKey ?? `${request.effect}:${request.event ?? "manual"}`;
    if (this.activeKeys.has(key)) return () => undefined;

    this.activeKeys.add(key);
    this.subscriptions.forEach(subscription => subscription(request));

    return () => this.cancel(key);
  }

  cancel(dedupeKey: string): void {
    this.activeKeys.delete(dedupeKey);
  }

  cancelAll(): void {
    this.activeKeys.clear();
  }

  dispose(): void {
    this.cancelAll();
    this.subscriptions.clear();
  }
}

export function createAnimationController(): AnimationController {
  return new AnimationController();
}
