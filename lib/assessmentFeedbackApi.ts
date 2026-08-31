import { api } from "./api";

export type FeedbackEvaluatorType = "STUDENT_USER" | "EVALUATOR";
export type FeedbackContext = "ADAPTIVE_ASSESSMENT" | "ICFES" | "CHASIDE" | "PLATFORM_GENERAL";
export type FeedbackAnswer = { questionId: string; responseType: string; responseValue?: unknown; responseText?: string; position: number };
export type AssessmentFeedbackPayload = { idempotencyKey?: string; assessmentId?: string | null; evaluatorType: FeedbackEvaluatorType; feedbackContext?: FeedbackContext; questionnaireVersion: string; status?: "DRAFT" | "SUBMITTING" | "COMPLETED" | "ABANDONED" | "DISMISSED"; startedAt?: string; questionCountShown?: number; lastQuestionReached?: number; answers?: FeedbackAnswer[]; [key: string]: unknown };
export function createAssessmentFeedback(payload: AssessmentFeedbackPayload) { return api.post<{ id: string }>("/feedback/assessment", payload); }
export function updateAssessmentFeedback(id: string, payload: AssessmentFeedbackPayload) { return api.patch<{ id: string }>(`/feedback/assessment/${id}`, payload); }
export function recordFeedbackEvent(id: string, eventType: string, position?: number) { return api.post(`/feedback/assessment/${id}/events`, { eventType, position }); }
