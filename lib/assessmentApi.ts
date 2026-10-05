import { api } from "./api";
import type { ProfileState } from "@/vocational/types";
import type { VocationalResult } from "@/vocational/engine/scoring";
import { VOCATIONAL_VERSIONS } from "@/vocational/version";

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
  engineVersion?: string | null;
  questionnaireVersion?: string | null;
  scoringVersion?: string | null;
  startedAt?: string;
  completedAt?: string | null;
  currentPhase?: string | null;
};

const LAST_ASSESSMENT_KEY = "orientaai-last-assessment";
const PENDING_COMPLETION_KEY = "orientaai-pending-vocational-completion";

type PendingVocationalCompletion = {
  assessmentId: string;
  rawAnswers: Record<string, unknown>;
  vocationalResults: VocationalResult[];
  vocationalProfile: ProfileState;
};

function compactVocationalProfile(profile: ProfileState): ProfileState {
  const areas = Object.fromEntries(
    Object.entries(profile.areas).map(([area, state]) => [area, { ...state, evidence: [] }]),
  ) as unknown as ProfileState["areas"];
  return {
    ...profile,
    areas,
    // El historial completo no es necesario para reanudar ni mostrar resultados.
    // Conservamos una ventana suficiente para calcular estabilidad sin inflar el request.
    rankingHistory: (profile.rankingHistory ?? []).slice(-40),
  };
}

export function hydrateVocationalProfile(profile: ProfileState): ProfileState {
  const globalEvidence = profile.evidence ?? [];
  const areas = Object.fromEntries(
    Object.entries(profile.areas ?? {}).map(([area, state]) => [
      area,
      {
        ...state,
        evidence: state.evidence?.length ? state.evidence : globalEvidence.filter((evidence) => evidence.area === area),
      },
    ]),
  ) as unknown as ProfileState["areas"];
  return { ...profile, areas };
}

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

export function storePendingVocationalCompletion(value: PendingVocationalCompletion): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PENDING_COMPLETION_KEY, JSON.stringify(value));
}

export function getPendingVocationalCompletion(): PendingVocationalCompletion | null {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(window.localStorage.getItem(PENDING_COMPLETION_KEY) ?? "null") as PendingVocationalCompletion | null;
  } catch {
    return null;
  }
}

export function clearPendingVocationalCompletion(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(PENDING_COMPLETION_KEY);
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
    vocationalProfile: compactVocationalProfile(vocationalProfile),
    assessmentType: "VOCATIONAL_AREAS",
    engineVersion: VOCATIONAL_VERSIONS.engine,
    questionnaireVersion: VOCATIONAL_VERSIONS.questionnaire,
    scoringVersion: VOCATIONAL_VERSIONS.scoring,
  });
}

export async function startVocationalAssessment(): Promise<AssessmentRecord> {
  return api.post<AssessmentRecord>("/assessments", {
    rawAnswers: {},
    assessmentType: "VOCATIONAL_AREAS",
    currentPhase: "Perfil inicial",
    engineVersion: VOCATIONAL_VERSIONS.engine,
    questionnaireVersion: VOCATIONAL_VERSIONS.questionnaire,
    scoringVersion: VOCATIONAL_VERSIONS.scoring,
  });
}

async function withRetry<T>(operation: () => Promise<T>): Promise<T> {
  let lastError: unknown;
  for (const delay of [0, 500, 1500]) {
    if (delay) await new Promise(resolve => setTimeout(resolve, delay));
    try { return await operation(); } catch (error) {
      lastError = error;
      if ((error as { status?: number }).status === 401) break;
    }
  }
  throw lastError;
}

export async function saveAssessmentAnswer(
  assessmentId: string,
  answer: {
    id: string;
    questionId: string;
    phase: string;
    answerValue: string | string[] | number;
    position: number;
    questionText?: string;
    questionType?: string;
    options?: string[];
  },
): Promise<void> {
  await withRetry(() => api.post(`/assessments/${assessmentId}/answers`, answer));
}

export async function saveAssessmentEvent(
  assessmentId: string,
  event: { id: string; eventId: string; phase: string; eventType: string; questionId?: string; metadata?: Record<string, unknown> },
): Promise<void> {
  await withRetry(() => api.post(`/assessments/${assessmentId}/events`, event));
}

export async function updateAssessmentProgress(
  assessmentId: string,
  profile: ProfileState,
): Promise<void> {
  await withRetry(() => api.patch(`/assessments/${assessmentId}`, {
    rawAnswers: Object.fromEntries(
      profile.answers.map(answer => [answer.questionId, answer.value]),
    ),
    vocationalProfile: compactVocationalProfile(profile),
    currentPhase: profile.phase,
  }));
}

export async function finalizeVocationalAssessment(
  assessmentId: string,
  rawAnswers: Record<string, unknown>,
  vocationalResults: VocationalResult[],
  vocationalProfile: ProfileState,
): Promise<AssessmentRecord> {
  return withRetry(() => api.post<AssessmentRecord>(`/assessments/${assessmentId}/finalize`, {
    rawAnswers,
    vocationalResults,
    vocationalProfile: compactVocationalProfile(vocationalProfile),
    assessmentType: "VOCATIONAL_AREAS",
    currentPhase: vocationalProfile.phase,
    engineVersion: VOCATIONAL_VERSIONS.engine,
    questionnaireVersion: VOCATIONAL_VERSIONS.questionnaire,
    scoringVersion: VOCATIONAL_VERSIONS.scoring,
  }));
}

export async function getMyAssessments(): Promise<AssessmentRecord[]> {
  const assessments = await api.get<AssessmentRecord[]>("/assessments/me");
  return assessments.map((assessment) => assessment.vocationalProfile
    ? { ...assessment, vocationalProfile: hydrateVocationalProfile(assessment.vocationalProfile) }
    : assessment);
}

export async function getAssessmentAnalysis(id: string): Promise<AssessmentAnalysis> {
  return api.get<AssessmentAnalysis>(`/assessments/${id}/analysis`);
}

export async function getVocationalResults(id: string): Promise<VocationalAssessmentPayload> {
  const payload = await api.get<VocationalAssessmentPayload>(`/assessments/${id}/results`);
  return payload.profile ? { ...payload, profile: hydrateVocationalProfile(payload.profile) } : payload;
}
