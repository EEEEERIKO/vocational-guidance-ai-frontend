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

export type VocationalChatMessageRecord = {
  id: string;
  role: "user" | "assistant";
  content: string;
  turnKey?: string;
  cacheSourceTurnKey?: string | null;
  createdAt?: string;
};

export type VocationalChatConversationRecord = {
  id: string;
  contextSignature: string;
  topic: string;
  summary?: string | null;
  createdAt?: string;
  updatedAt?: string;
  messages: VocationalChatMessageRecord[];
};

export type VocationalChatHistoryResponse = {
  activeConversationId: string | null;
  conversationCount: number;
  conversations: VocationalChatConversationRecord[];
};

export type VocationalChatRequest = {
  message: string;
  assessmentId?: string;
  conversationId?: string;
};

export type VocationalChatResponse = {
  answer: string;
  assessmentId: string | null;
  conversationId: string | null;
  messageId?: string | null;
  reusedCachedAnswer?: boolean;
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

export async function getVocationalChatHistory(): Promise<VocationalChatHistoryResponse> {
  return api.get<VocationalChatHistoryResponse>("/chaside/chat/history");
}
