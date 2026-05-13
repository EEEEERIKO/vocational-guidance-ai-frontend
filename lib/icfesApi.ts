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

export async function analyzeIcfesReport(file: File): Promise<IcfesAnalysisRecord> {
  const formData = new FormData();
  formData.append("file", file);

  return api.postFormData<IcfesAnalysisRecord>("/icfes/analyze", formData);
}

export async function getLatestIcfesReport(): Promise<IcfesAnalysisRecord | null> {
  return api.get<IcfesAnalysisRecord | null>("/icfes/latest");
}

export async function getMyIcfesReports(): Promise<IcfesAnalysisRecord[]> {
  return api.get<IcfesAnalysisRecord[]>("/icfes/me");
}