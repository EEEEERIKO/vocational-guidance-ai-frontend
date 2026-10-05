import { api } from "./api";

export type IcfesSubjectScore = {
  subject: string;
  score: number;
  percentile: number | null;
};

export type IcfesInsight = {
  subject: string;
  score: number;
  percentile: number | null;
  insight: string;
};

export type IcfesAnalysisRecord = {
  id: string;
  userId: string;
  fileName: string | null;
  fileSize: number | null;
  sourceHash: string | null;
  candidateName: string | null;
  registrationNumber: string | null;
  applicationDate: string | null;
  publicationDate: string | null;
  municipalityDepartment: string | null;
  institution: string | null;
  globalScore: number;
  globalPercentile: number | null;
  subjectScores: IcfesSubjectScore[];
  strengths: IcfesInsight[];
  weaknesses: IcfesInsight[];
  recommendations: string[];
  summary: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

function isIcfesAnalysisRecord(value: unknown): value is IcfesAnalysisRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<IcfesAnalysisRecord>;
  return typeof record.globalScore === "number"
    && Array.isArray(record.subjectScores)
    && Array.isArray(record.strengths)
    && Array.isArray(record.weaknesses);
}

export async function analyzeIcfesReport(file: File): Promise<IcfesAnalysisRecord> {
  const formData = new FormData();
  formData.append("file", file);

  return api.postFormData<IcfesAnalysisRecord>("/icfes/analyze", formData);
}

export async function getLatestIcfesReport(): Promise<IcfesAnalysisRecord | null> {
  const response = await api.get<unknown>("/icfes/latest");
  return isIcfesAnalysisRecord(response) ? response : null;
}

export async function getMyIcfesReports(): Promise<IcfesAnalysisRecord[]> {
  const response = await api.get<unknown>("/icfes/me");
  return Array.isArray(response) ? response.filter(isIcfesAnalysisRecord) : [];
}
