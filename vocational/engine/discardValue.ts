import { DISCARD_QUESTIONS } from "../questions/discard";
import { getDiscardInterpretation } from "../interpretations/interpretation_discord";
import { SIGNALS } from "../signals";
import { ProfileState, Question, VocationalArea } from "../types";
import { evaluateConfirmation } from "./confirmationValue";

export const MAX_DISCARD_QUESTIONS = 3;
// The value is normalized over the still-competitive hypotheses, not over all
// 12 areas. A value of 0.05 represents a small but actionable opportunity to
// eliminate or separate a live candidate; MAX_DISCARD_QUESTIONS remains the
// hard safety limit.
export const DISCARD_INFORMATION_THRESHOLD = 0.05;

export type DiscardStatus = "not_started" | "active" | "resolved" | "inconclusive" | "conflicted";

export interface DiscardCandidate {
  area: VocationalArea;
  score: number;
  confidence: number;
  uncertainty: number;
  positiveSupport: number;
  negativeSupport: number;
  netSupport: number;
  competitive: boolean;
}

export interface DiscardAnalysis {
  questionsAnswered: number;
  candidates: DiscardCandidate[];
  winner?: VocationalArea;
  runnerUp?: VocationalArea;
  gap: number;
  relativeGap: number;
  ambiguity: number;
  remainingQuestions: number;
  bestQuestion?: string;
  discardValue: number;
  eliminationPotential: number;
  discriminationPotential: number;
  independence: number;
  unexpectedNegativeEvidence: number;
  shouldContinue: boolean;
  shouldTerminate: boolean;
  reason: "candidate_resolved" | "ambiguity_resolved" | "no_informative_discard" | "maximum_questions" | "no_competitive_candidates" | "conflicted" | "continue";
  status: DiscardStatus;
}

function discardQuestionIds(state: ProfileState): Set<string> {
  return new Set(state.answers.map(answer => answer.questionId).filter(id => id.startsWith("discard_")));
}

function candidates(state: ProfileState): DiscardCandidate[] {
  const evidence = state.evidence.filter(item => item.phase === "Descarte");
  const ranked = Object.values(state.areas).map(area => {
    const areaEvidence = evidence.filter(item => item.area === area.area);
    const positiveSupport = areaEvidence.filter(item => item.direction === "positive").reduce((sum, item) => sum + Math.abs(item.strength), 0);
    const negativeSupport = areaEvidence.filter(item => item.direction === "negative").reduce((sum, item) => sum + Math.abs(item.strength), 0);
    return {
      area: area.area,
      score: area.score,
      confidence: area.confidence,
      uncertainty: 1 - area.confidence,
      positiveSupport,
      negativeSupport,
      netSupport: positiveSupport - negativeSupport,
      competitive: false,
    };
  }).sort((left, right) => right.score - left.score);
  const leader = ranked[0]?.score ?? 0;
  const threshold = Math.max(leader * 0.9, leader - 1.5);
  return ranked.map(candidate => ({ ...candidate, competitive: candidate.score >= threshold && candidate.score > 0 }));
}

function optionPenalty(question: Question, index: number, area: VocationalArea): number {
  const interpretation = getDiscardInterpretation(question.id, index);
  if (!interpretation) return 0;
  const signalPenalty = interpretation.signalIds.reduce((sum, signalId) => {
    const signal = SIGNALS.find(item => item.id === signalId);
    return sum + Math.abs(signal?.areaEffects[area] ?? 0);
  }, 0);
  return signalPenalty * interpretation.strength;
}

export function calculateDiscardQuestionValue(question: Question, state: ProfileState) {
  const ranked = candidates(state);
  const competitive = ranked.filter(candidate => candidate.competitive);
  if (competitive.length < 2) return { value: 0, eliminationPotential: 0, discriminationPotential: 0, independence: 0 };
  const usedDimensions = new Set(state.evidence.filter(item => item.phase === "Descarte").map(item => item.dimension));
  const independence = usedDimensions.has(question.dimension ?? question.targetDimension!) ? 0.25 : 1;
  const optionProfiles = (question.options ?? []).map((_, index) => competitive.map(candidate => optionPenalty(question, index, candidate.area)));
  const spreads = optionProfiles.map(profile => {
    const max = Math.max(...profile, 0);
    const min = Math.min(...profile, 0);
    return { elimination: max, discrimination: max - min };
  });
  const eliminationPotential = Math.min(Math.max(...spreads.map(item => item.elimination), 0), 1);
  const discriminationPotential = Math.min(Math.max(...spreads.map(item => item.discrimination), 0), 1);
  const uncertainty = competitive.reduce((sum, candidate) => sum + candidate.uncertainty, 0) / competitive.length;
  // Areas that are already far behind should not dilute the value of a
  // discard question. Two or three live hypotheses are the relevant frame.
  const candidateRelevance = Math.min(competitive.length / 3, 1);
  const value = candidateRelevance * uncertainty * eliminationPotential * discriminationPotential * independence;
  return { value, eliminationPotential, discriminationPotential, independence };
}

export function selectBestDiscardQuestion(state: ProfileState): Question | null {
  const used = discardQuestionIds(state);
  const ranked = DISCARD_QUESTIONS
    .filter(question => !used.has(question.id))
    .map(question => ({ question, ...calculateDiscardQuestionValue(question, state) }))
    .sort((left, right) => right.value - left.value);
  const best = ranked[0];
  if (!best || best.value < DISCARD_INFORMATION_THRESHOLD) return null;
  const optionScores = (best.question.options ?? []).map((_, index) => {
    const competitive = candidates(state).filter(candidate => candidate.competitive);
    const penalties = competitive.map(candidate => optionPenalty(best.question, index, candidate.area));
    return { index, spread: Math.max(...penalties, 0) - Math.min(...penalties, 0) };
  });
  const indices = [...optionScores].sort((left, right) => right.spread - left.spread).slice(0, 3).map(item => item.index);
  return { ...best.question, options: indices.map(index => best.question.options?.[index] ?? "Alternativa"), optionSourceIndices: indices };
}

export function shouldEnterDiscard(state: ProfileState): boolean {
  const ranked = candidates(state);
  const competitive = ranked.filter(candidate => candidate.competitive);
  if (competitive.length < 2) return false;
  const winner = ranked[0];
  const runnerUp = ranked[1];
  const relativeGap = (winner.score - runnerUp.score) / Math.max(Math.abs(winner.score), 1);
  const confirmation = evaluateConfirmation(state);
  const ambiguous = competitive.length >= 3 || relativeGap < 0.15 || winner.uncertainty > 0.4 || confirmation.status === "conflicting" || confirmation.status === "rejected" || confirmation.status === "confirming";
  return ambiguous;
}

export function evaluateDiscard(state: ProfileState): DiscardAnalysis {
  const ranked = candidates(state);
  const winner = ranked[0];
  const runnerUp = ranked[1];
  const competitive = ranked.filter(candidate => candidate.competitive);
  const gap = (winner?.score ?? 0) - (runnerUp?.score ?? 0);
  const relativeGap = gap / Math.max(Math.abs(winner?.score ?? 0), 1);
  const ambiguity = competitive.length < 2 ? 0 : Math.min(1, (1 - relativeGap) * 0.6 + competitive.length / ranked.length * 0.4);
  const remaining = DISCARD_QUESTIONS.filter(question => !discardQuestionIds(state).has(question.id));
  const values = remaining.map(question => ({ question, ...calculateDiscardQuestionValue(question, state) })).sort((left, right) => right.value - left.value);
  const best = values[0];
  const questionsAnswered = discardQuestionIds(state).size;
  const unexpectedNegativeEvidence = state.evidence.filter(item => item.phase === "Descarte" && item.direction === "negative" && (item.unexpectedEvidence ?? 0) > 0).reduce((sum, item) => sum + (item.unexpectedEvidence ?? 0), 0);
  const resolved = competitive.length <= 1 || relativeGap >= 0.3;
  const noInformation = !best || best.value < DISCARD_INFORMATION_THRESHOLD;
  const maximum = questionsAnswered >= MAX_DISCARD_QUESTIONS;
  const conflicted = unexpectedNegativeEvidence >= 0.5 && winner !== undefined;
  const reason: DiscardAnalysis["reason"] = conflicted ? "conflicted" : resolved ? (competitive.length <= 1 ? "no_competitive_candidates" : "candidate_resolved") : maximum ? "maximum_questions" : noInformation ? "no_informative_discard" : "continue";
  const status: DiscardStatus = questionsAnswered === 0 ? "not_started" : conflicted ? "conflicted" : resolved ? "resolved" : maximum || noInformation ? "inconclusive" : "active";
  const analysis = { questionsAnswered, candidates: ranked, winner: winner?.area, runnerUp: runnerUp?.area, gap, relativeGap, ambiguity, remainingQuestions: remaining.length, bestQuestion: best?.question.id, discardValue: best?.value ?? 0, eliminationPotential: best?.eliminationPotential ?? 0, discriminationPotential: best?.discriminationPotential ?? 0, independence: best?.independence ?? 0, unexpectedNegativeEvidence, shouldContinue: !resolved && !noInformation && !maximum, shouldTerminate: resolved || noInformation || maximum, reason, status };
  console.log("🗑️ DISCARD ANALYSIS", analysis);
  return analysis;
}
