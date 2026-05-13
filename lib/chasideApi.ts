import { api } from "./api";

export type ChasideQuestionCategory =
  | "C"
  | "H"
  | "A"
  | "S"
  | "I"
  | "D"
  | "E"
  | "LOCATION"
  | "INTEREST"
  | "ACTIVITY"
  | "ACADEMIC";

export type ChasideQuestionType = "boolean" | "scale";

export type ChasideAnswer = {
  questionId: number;
  category: ChasideQuestionCategory;
  type: ChasideQuestionType;
  value: number;
};

export type ChasideAssessmentSummary = {
  id: string;
  status: string;
  scores?: Record<string, number> | null;
  createdAt?: string;
};

export type ChasideAssessmentResult = ChasideAssessmentSummary & {
  userId?: string;
  rawAnswers?: ChasideAnswer[];
  contextData?: Record<string, unknown> | null;
  aiAnalysis?: string | null;
  topCareers?: Array<{ career?: string; justification?: string; reason?: string }> | null;
  notRecommended?: Array<{ career?: string; reason?: string }> | null;
  idealEnvironment?: string | null;
  updatedAt?: string;
};

export type ChasideSubmitResponse = {
  assessmentId: string;
  status: string;
};

export type VocationalChatRequest = {
  message: string;
  assessmentId?: string;
};

export type VocationalChatResponse = {
  answer: string;
  assessmentId: string | null;
  status: string;
};

export async function submitChasideAssessment(
  answers: ChasideAnswer[],
): Promise<ChasideSubmitResponse> {
  return api.post<ChasideSubmitResponse>("/chaside/submit", { answers });
}

export async function getMyChasideAssessments(): Promise<ChasideAssessmentSummary[]> {
  return api.get<ChasideAssessmentSummary[]>("/chaside/my-assessments");
}

export async function getChasideAssessmentResult(id: string): Promise<ChasideAssessmentResult> {
  return api.get<ChasideAssessmentResult>(`/chaside/${id}/results`);
}

export async function sendVocationalChatMessage(
  payload: VocationalChatRequest,
): Promise<VocationalChatResponse> {
  return api.post<VocationalChatResponse>("/chaside/chat", payload);
}
