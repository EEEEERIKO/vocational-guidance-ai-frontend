import { ProfileState, Question, VocationalArea } from "../types";
import { SIGNALS } from "../signals";
import { EXPLORATION_INTERPRETATIONS } from "../interpretations/interpretation_exploration";

const SURPRISE_THRESHOLD = 0.5;
const RECENT_EXPLORATION_WINDOW = 3;

export type UnexpectedSignalStatus = "NORMAL" | "ANOMALY" | "EMERGING_SIGNAL";

export interface ExpectedArea {
  area: VocationalArea;
  rank: number;
  relevance: number;
}

export interface UnexpectedSelectionAnalysis {
  area: VocationalArea;
  expectedRank: number;
  expectedRelevance: number;
  observedRank: number;
  selectionStrength: number;
  surprise: number;
  normalEvidence: number;
  unexpectedEvidence: number;
  unexpectedSelection: boolean;
}

export function calculateExpectedAreaRanking(state: ProfileState): ExpectedArea[] {
  const ranked = Object.values(state.areas)
    .sort((left, right) => right.score - left.score);
  const maxScore = Math.max(...ranked.map(area => Math.abs(area.score)), 1);
  return ranked.map((area, index) => ({
    area: area.area,
    rank: index + 1,
    relevance: Math.max(0, Math.min(area.score / maxScore, 1)),
  }));
}

export function calculateResponseSurprise(
  expectedRank: number,
  observedRank: number,
  expectedRelevance: number,
  selectionStrength: number,
  totalAreas = 12
): number {
  const rankDistance = Math.max(expectedRank - observedRank, 0) / Math.max(totalAreas - 1, 1);
  const lowExpectedRelevance = 1 - Math.max(0, Math.min(expectedRelevance, 1));
  return Math.max(0, Math.min((rankDistance * 0.6 + lowExpectedRelevance * 0.4) * selectionStrength, 1));
}

export function calculateUnexpectedEvidence(normalEvidence: number, surprise: number): number {
  return Math.abs(normalEvidence) * surprise;
}

/** Analiza el estado previo; no modifica puntuaciones ni confianza. */
export function analyzeUnexpectedExplorationSelection(
  previousState: ProfileState,
  signalIds: string[],
  observedPosition: number,
  selectionStrength: number
): UnexpectedSelectionAnalysis[] {
  const expected = new Map(calculateExpectedAreaRanking(previousState).map(item => [item.area, item]));
  const byArea = new Map<VocationalArea, number>();

  for (const signalId of signalIds) {
    const signal = SIGNALS.find(item => item.id === signalId);
    for (const [area, effect] of Object.entries(signal?.areaEffects ?? {}) as [VocationalArea, number][]) {
      byArea.set(area, (byArea.get(area) ?? 0) + effect * selectionStrength);
    }
  }

  return [...byArea.entries()].map(([area, normalEvidence]) => {
    const expectation = expected.get(area) ?? { rank: 12, relevance: 0 };
    const surprise = calculateResponseSurprise(
      expectation.rank,
      observedPosition + 1,
      expectation.relevance,
      selectionStrength,
      expected.size
    );
    const unexpectedEvidence = calculateUnexpectedEvidence(normalEvidence, surprise);
    return {
      area,
      expectedRank: expectation.rank,
      expectedRelevance: expectation.relevance,
      observedRank: observedPosition + 1,
      selectionStrength,
      surprise,
      normalEvidence,
      unexpectedEvidence,
      unexpectedSelection: surprise >= SURPRISE_THRESHOLD,
    };
  });
}

function recentExplorationQuestionIds(state: ProfileState): Set<string> {
  const ids = [...new Set(
    state.evidence
      .filter(evidence => evidence.questionId.startsWith("exploration_"))
      .map(evidence => evidence.questionId)
  )];
  return new Set(ids.slice(-RECENT_EXPLORATION_WINDOW));
}

function recentUnexpectedEvidence(state: ProfileState, area: VocationalArea) {
  const recentIds = recentExplorationQuestionIds(state);
  return state.evidence.filter(evidence =>
    evidence.area === area &&
    recentIds.has(evidence.questionId) &&
    (evidence.unexpectedEvidence ?? 0) > 0
  );
}

export function getAreaUnexpectedEvidence(state: ProfileState, area: VocationalArea): number {
  return recentUnexpectedEvidence(state, area)
    .reduce((sum, evidence) => sum + (evidence.unexpectedEvidence ?? 0), 0);
}

export function getAreaUnexpectedSelectionCount(state: ProfileState, area: VocationalArea): number {
  return new Set(recentUnexpectedEvidence(state, area)
    .filter(evidence => evidence.unexpectedSelection)
    .map(evidence => `${evidence.questionId}:${evidence.position ?? 0}`)
  ).size;
}

export function getUnexpectedSignalStatus(state: ProfileState, area: VocationalArea): UnexpectedSignalStatus {
  const count = getAreaUnexpectedSelectionCount(state, area);
  if (count >= 2 || getAreaUnexpectedEvidence(state, area) >= 1.2) return "EMERGING_SIGNAL";
  if (count === 1) return "ANOMALY";
  return "NORMAL";
}

export function isEmergingUnexpectedSignal(state: ProfileState, area: VocationalArea): boolean {
  return getUnexpectedSignalStatus(state, area) === "EMERGING_SIGNAL";
}

export function calculateAnomalyResolutionValue(question: Question, state: ProfileState): number {
  const anomalousAreas = (Object.keys(state.areas) as VocationalArea[])
    .filter(area => getUnexpectedSignalStatus(state, area) !== "NORMAL");
  if (anomalousAreas.length === 0) return 0;

  const leadingAreas = Object.values(state.areas)
    .sort((left, right) => right.score - left.score)
    .slice(0, 3)
    .map(area => area.area);
  const discrimination = Math.max(...(EXPLORATION_INTERPRETATIONS[question.id] ?? []).map(interpretation => {
    const effects = interpretation.signalIds.reduce<Record<VocationalArea, number>>((result, signalId) => {
      const signal = SIGNALS.find(item => item.id === signalId);
      for (const [area, effect] of Object.entries(signal?.areaEffects ?? {}) as [VocationalArea, number][]) {
        result[area] = (result[area] ?? 0) + effect;
      }
      return result;
    }, {} as Record<VocationalArea, number>);
    return Math.max(...anomalousAreas.map(area => Math.max(...leadingAreas.map(leader =>
      Math.abs((effects[area] ?? 0) - (effects[leader] ?? 0))
    ), 0)), 0);
  }), 0);
  const anomalyStrength = anomalousAreas.reduce(
    (sum, area) => sum + getAreaUnexpectedEvidence(state, area),
    0
  ) / anomalousAreas.length;
  return Math.min(anomalyStrength * Math.min(discrimination, 1) * 0.2, 0.25);
}
