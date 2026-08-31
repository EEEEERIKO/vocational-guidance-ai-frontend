import type { FeedbackContext } from "./assessmentFeedbackApi";

export const FEEDBACK_CONFIG = { cooldownDays: 7, generalActivityThreshold: 3, maxPromptsPerPeriod: 1 } as const;
const KEY = "orientaai-feedback-eligibility";
type State = { activities: number; lastFeedbackAt?: number; prompts: Record<string, number>; dismissed: Record<string, number> };
const read = (): State => { if (typeof window === "undefined") return { activities: 0, prompts: {}, dismissed: {} }; try { return { activities: 0, prompts: {}, dismissed: {}, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") }; } catch { return { activities: 0, prompts: {}, dismissed: {} }; } };
const write = (state: State) => localStorage.setItem(KEY, JSON.stringify(state));
const cooldownExpired = (state: State) => !state.lastFeedbackAt || Date.now() - state.lastFeedbackAt >= FEEDBACK_CONFIG.cooldownDays * 86400000;
export function recordUserActivity(activity: string) { if (!activity || typeof window === "undefined") return; const state = read(); state.activities += 1; write(state); }
export function shouldShowFeedback(context: FeedbackContext, assessmentId?: string, activityRequired = false) { const state = read(); const key = `${context}:${assessmentId ?? "general"}`; return cooldownExpired(state) && (!activityRequired || state.activities >= FEEDBACK_CONFIG.generalActivityThreshold) && !state.prompts[key] && !state.dismissed[key]; }
export function markFeedbackPromptShown(context: FeedbackContext, assessmentId?: string) { const state = read(); state.prompts[`${context}:${assessmentId ?? "general"}`] = Date.now(); write(state); }
export function dismissFeedbackPrompt(context: FeedbackContext, assessmentId?: string) { const state = read(); state.dismissed[`${context}:${assessmentId ?? "general"}`] = Date.now(); write(state); }
export function markFeedbackCompleted() { const state = read(); state.lastFeedbackAt = Date.now(); state.activities = 0; write(state); }
