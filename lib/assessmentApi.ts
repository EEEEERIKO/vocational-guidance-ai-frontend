import { api } from "./api";
import type { ProfileState } from "@/vocational/types";
import type { VocationalResult } from "@/vocational/engine/scoring";

export type CareerRecommendation = {
  name: string;
  score: number;
  color: string;
  description: string;
};

export type CareerCompatibility = {
  career: string;
  score: number;
  reasons: string[];
};

export type StrengthAssessment = {
  subject: string;
  value: number;
};

export type AssessmentAnalysis = {
  topCareers: CareerRecommendation[];
  compatibility: CareerCompatibility[];
  strengths: StrengthAssessment[];
  analysis: string;
};

export type VocationalAssessmentPayload = {
  assessmentId: string;
  createdAt: string;
  assessmentType: string;
  profile: ProfileState | null;
  results: VocationalResult[] | null;
};

export type AssessmentRecord = {
  id: string;
  userId: string;
  rawAnswers: Record<string, unknown>;
  scores: unknown;
  aiAnalysis: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
  vocationalProfile?: ProfileState | null;
  vocationalResults?: VocationalResult[] | null;
  assessmentType?: string;
};

const LAST_ASSESSMENT_KEY = "orientaai-last-assessment";

export function storeLastAssessment(assessment: AssessmentRecord): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(LAST_ASSESSMENT_KEY, JSON.stringify(assessment));
}

export function getStoredLastAssessment(): AssessmentRecord | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(LAST_ASSESSMENT_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as AssessmentRecord;
  } catch {
    return null;
  }
}

export function parseAssessmentAnalysis(
  assessment?: AssessmentRecord | null,
): AssessmentAnalysis | null {
  if (!assessment?.aiAnalysis) return null;

  try {
    return JSON.parse(assessment.aiAnalysis) as AssessmentAnalysis;
  } catch {
    return null;
  }
}

export async function createAssessment(
  rawAnswers: Record<string, unknown>,
  vocationalResults: VocationalResult[],
  vocationalProfile: ProfileState,
): Promise<AssessmentRecord> {
  return api.post<AssessmentRecord>("/assessments", {
    rawAnswers,
    vocationalResults,
    vocationalProfile,
    assessmentType: "VOCATIONAL_AREAS",
  });
}

export async function getMyAssessments(): Promise<AssessmentRecord[]> {
  return api.get<AssessmentRecord[]>("/assessments/me");
}

export async function getAssessmentAnalysis(id: string): Promise<AssessmentAnalysis> {
  return api.get<AssessmentAnalysis>(`/assessments/${id}/analysis`);
}

export async function getVocationalResults(id: string): Promise<VocationalAssessmentPayload> {
  return api.get<VocationalAssessmentPayload>(`/assessments/${id}/results`);
}
