import { api } from './api';

export type BackendAuditVerification = {
  generatedAt: string;
  icfesParser: {
    status: 'pass' | 'fail';
    metric: string;
    evidence: string;
    extracted: {
      globalScore: number;
      globalPercentile: number | null;
      subjectScores: Array<{ subject: string; score: number; percentile: number | null }>;
    };
  };
  aiInterpretation: {
    status: 'implemented';
    guardrailVersion: string;
    temperature: number;
    evidence: string;
  };
};

export function getBackendAuditVerification() {
  return api.get<BackendAuditVerification>('/audit/verification', { noAuth: true });
}
