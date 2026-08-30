import { CONFIRMATION_QUESTIONS } from "../questions/confirmation";
import { getConfirmationInterpretation } from "../interpretations/interpretation_confrimation";
import { SIGNALS } from "../signals";
import { ProfileState, Question, VocationalArea } from "../types";
import { calculateExpectedAreaRanking, calculateResponseSurprise } from "./unexpectedEvidence";

export const MIN_CONFIRMATION_QUESTIONS = 2;
// El banco tiene una situación por cada dimensión. Es un límite de seguridad,
// no una cantidad objetivo: la terminación adaptativa se evalúa desde la 2.
export const MAX_CONFIRMATION_QUESTIONS = CONFIRMATION_QUESTIONS.length;
const CONFIDENCE_THRESHOLD = 0.65;
const CONSISTENCY_THRESHOLD = 0.7;
const REOPEN_LIMIT = 1;

export type ConfirmationStatus = "pending" | "confirming" | "confirmed" | "conflicting" | "rejected";

export interface ConfirmationAnalysis {
  winner?: VocationalArea;
  runnerUp?: VocationalArea;
  questionsAnswered: number;
  confirmationSupport: number;
  confirmationConflict: number;
  confirmationDiscrimination: number;
  confirmationConfidence: number;
  confirmationConsistency: number;
  confirmationIndependence: number;
  responseSurprise: number;
  status: ConfirmationStatus;
  shouldTerminate: boolean;
  shouldReopenContrast: boolean;
  reason: string;
}

function confirmationQuestionIds(state: ProfileState): string[] {
  return state.answers
    .map(answer => answer.questionId)
    .filter(id => id.startsWith("confirmation_"));
}

function hypothesisRanking(state: ProfileState) {
  const confirmationEvidence = new Map<VocationalArea, number>();
  for (const evidence of state.evidence.filter(item => item.questionId.startsWith("confirmation_"))) {
    confirmationEvidence.set(evidence.area, (confirmationEvidence.get(evidence.area) ?? 0) + evidence.strength);
  }
  return Object.values(state.areas)
    .map(area => ({ area: area.area, score: area.score - (confirmationEvidence.get(area.area) ?? 0) }))
    .sort((left, right) => right.score - left.score);
}

function effectsForQuestion(state: ProfileState, questionId: string): Record<VocationalArea, number> {
  return state.evidence
    .filter(evidence => evidence.questionId === questionId)
    .reduce((effects, evidence) => {
      effects[evidence.area] = (effects[evidence.area] ?? 0) + evidence.strength;
      return effects;
    }, {} as Record<VocationalArea, number>);
}

function questionOutcome(state: ProfileState, questionId: string, winner: VocationalArea, runnerUp: VocationalArea) {
  const effects = effectsForQuestion(state, questionId);
  const ranked = (Object.keys(state.areas) as VocationalArea[])
    .map(area => ({ area, value: effects[area] ?? 0 }))
    .sort((left, right) => right.value - left.value);
  const winnerCompatibility = effects[winner] ?? 0;
  const runnerCompatibility = effects[runnerUp] ?? 0;
  const strongestCompetitor = ranked.find(item => item.area !== winner) ?? { area: runnerUp, value: 0 };
  const winnerObservedRank = ranked.findIndex(item => item.area === winner) + 1;
  const expected = calculateExpectedAreaRanking({
    ...state,
    areas: Object.fromEntries(hypothesisRanking(state).map((item, index) => [item.area, {
      ...state.areas[item.area], score: hypothesisRanking(state).length - index,
    }])) as ProfileState["areas"],
  });
  const competitorExpectation = expected.find(item => item.area === strongestCompetitor.area);
  const baseSurprise = calculateResponseSurprise(
    competitorExpectation?.rank ?? 12,
    1,
    competitorExpectation?.relevance ?? 0,
    1
  );
  const winnerScale = Math.max(winnerCompatibility, strongestCompetitor.value, 1);
  const incompatibility = Math.max(strongestCompetitor.value - winnerCompatibility, 0) / winnerScale;
  const confirmationMargin = Math.max(winnerCompatibility - strongestCompetitor.value, 0) / winnerScale;
  return {
    winnerCompatibility,
    runnerCompatibility,
    discrimination: Math.min(Math.abs(winnerCompatibility - strongestCompetitor.value) / winnerScale, 1),
    conflict: incompatibility,
    // Una respuesta neutral (compatibilidades iguales) no es soporte.
    support: winnerCompatibility > strongestCompetitor.value ? Math.min(winnerCompatibility * confirmationMargin, 1) : 0,
    surprise: Math.min(baseSurprise * incompatibility, 1),
    winnerObservedRank,
  };
}

export function evaluateConfirmation(state: ProfileState): ConfirmationAnalysis {
  const ranking = hypothesisRanking(state);
  const winner = ranking[0]?.area;
  const runnerUp = ranking[1]?.area;
  const ids = confirmationQuestionIds(state);
  if (!winner || !runnerUp) {
    return { winner, runnerUp, questionsAnswered: ids.length, confirmationSupport: 0, confirmationConflict: 0, confirmationDiscrimination: 0, confirmationConfidence: 0, confirmationConsistency: 0, confirmationIndependence: 0, responseSurprise: 0, status: "pending", shouldTerminate: false, shouldReopenContrast: false, reason: "missing_hypothesis" };
  }
  const outcomes = ids.map(id => questionOutcome(state, id, winner, runnerUp));
  const questionsAnswered = outcomes.length;
  const average = (field: keyof typeof outcomes[number]) => questionsAnswered
    ? outcomes.reduce((sum, item) => sum + (item[field] as number), 0) / questionsAnswered : 0;
  const support = average("support");
  const conflict = average("conflict");
  const discrimination = average("discrimination");
  const surprise = average("surprise");
  const supportsWinner = outcomes.filter(item => item.support >= item.conflict).length;
  const consistency = questionsAnswered ? supportsWinner / questionsAnswered : 0;
  const dimensions = new Set(ids.map(id => CONFIRMATION_QUESTIONS.find(question => question.id === id)?.dimension ?? CONFIRMATION_QUESTIONS.find(question => question.id === id)?.targetDimension).filter(Boolean));
  const independence = questionsAnswered ? dimensions.size / questionsAnswered : 0;
  const confidence = Math.min((support * 0.5 + consistency * 0.3 + independence * 0.15 + discrimination * 0.05), 1);
  const canEvaluate = questionsAnswered >= MIN_CONFIRMATION_QUESTIONS;
  const strongConfirmation = support >= 0.55 && consistency >= CONSISTENCY_THRESHOLD && independence >= 0.75;
  const strongConsistentEvidence = support >= 0.7 && consistency >= 0.8;
  const strongConflict = conflict >= 0.35 || (conflict > support && consistency < 0.5);
  const baseRanking = Object.values(state.areas).sort((left, right) => right.score - left.score);
  const winnerStable = baseRanking[0]?.area === winner;
  // confidence es una señal de calidad, no un veto aislado. Los soportes
  // observados son deliberadamente pequeños porque cada pregunta confirma
  // una dimensión; exigir confidence >= .65 además de strongConfirmation
  // hacía imposible terminar antes del máximo en perfiles consistentes.
  const consistentEvidence =
    support >= 0.25 &&
    conflict <= 0.15 &&
    consistency >= CONSISTENCY_THRESHOLD &&
    discrimination >= 0.25 &&
    independence >= 0.5 &&
    winnerStable;
  const confidenceEvidence = confidence >= CONFIDENCE_THRESHOLD && winnerStable;
  const confirmed = canEvaluate && !strongConflict &&
    ((confidenceEvidence && (strongConfirmation || strongConsistentEvidence)) || consistentEvidence);
  const conflicting = canEvaluate && strongConflict;
  const reopenCount = state.confirmationReopenCount ?? 0;
  const shouldReopenContrast = conflicting && reopenCount < REOPEN_LIMIT && questionsAnswered < MAX_CONFIRMATION_QUESTIONS;
  const usedSignals = new Set(
    state.evidence
      .filter(evidence => evidence.questionId.startsWith("confirmation_"))
      .map(evidence => evidence.signalId)
  );
  const remainingQuestionHasNewInformation = CONFIRMATION_QUESTIONS
    .filter(question => !ids.includes(question.id))
    .some(question => (question.options ?? []).some((_, index) =>
      (getConfirmationInterpretation(question.id, index)?.signalIds ?? [])
        .some(signalId => !usedSignals.has(signalId))
    ));
  const shouldTerminate = confirmed || !remainingQuestionHasNewInformation ||
    questionsAnswered >= MAX_CONFIRMATION_QUESTIONS || shouldReopenContrast;
  const status: ConfirmationStatus = confirmed ? "confirmed" : conflicting ? (conflict > support * 1.25 ? "rejected" : "conflicting") : questionsAnswered ? "confirming" : "pending";
  return { winner, runnerUp, questionsAnswered, confirmationSupport: support, confirmationConflict: conflict, confirmationDiscrimination: discrimination, confirmationConfidence: confidence, confirmationConsistency: consistency, confirmationIndependence: independence, responseSurprise: surprise, status, shouldTerminate, shouldReopenContrast, reason: confirmed ? "confirmation_evidence_sufficient" : shouldReopenContrast ? "contradictory_confirmation_evidence" : questionsAnswered >= MAX_CONFIRMATION_QUESTIONS ? "maximum_confirmation_questions" : !remainingQuestionHasNewInformation ? "no_new_confirmation_information" : "insufficient_confirmation_evidence" };
}

export function selectBestConfirmationQuestion(state: ProfileState): Question | null {
  const analysis = evaluateConfirmation(state);
  if (!analysis.winner || !analysis.runnerUp) return null;
  const used = new Set(confirmationQuestionIds(state));
  const testedDimensions = new Set(state.evidence.filter(evidence => evidence.questionId.startsWith("confirmation_")).map(evidence => evidence.dimension));
  const candidates = CONFIRMATION_QUESTIONS
    .filter(question => !used.has(question.id))
    .map(question => {
      const effects = (question.options ?? []).map((_, index) => {
        const interpretation = getConfirmationInterpretation(question.id, index);
        return interpretation?.signalIds.reduce((sum, id) => {
          const signal = SIGNALS.find(item => item.id === id);
          return { winner: sum.winner + (signal?.areaEffects[analysis.winner!] ?? 0), runner: sum.runner + (signal?.areaEffects[analysis.runnerUp!] ?? 0) };
        }, { winner: 0, runner: 0 }) ?? { winner: 0, runner: 0 };
      });
      const winnerRelevance = Math.max(...effects.map(effect => effect.winner), 0);
      const discriminationPotential = Math.max(...effects.map(effect => Math.abs(effect.winner - effect.runner)), 0);
      const falsificationPotential = Math.max(...effects.map(effect => Math.max(effect.runner - effect.winner, 0)), 0);
      const independence = testedDimensions.has(question.dimension ?? question.targetDimension!) ? 0 : 1;
      const uncertaintyReduction = 1 - (state.areas[analysis.winner!]?.confidence ?? 0);
      const normalizedRelevance = Math.min(winnerRelevance, 1);
      const normalizedDiscrimination = Math.min(discriminationPotential, 1);
      const normalizedFalsification = Math.min(falsificationPotential, 1);
      const value = normalizedRelevance * Math.max(independence, 0.25) *
        (normalizedDiscrimination * 0.5 + normalizedFalsification * 0.3 + uncertaintyReduction * 0.2);
      const testedSignals = new Set(state.evidence
        .filter(evidence => evidence.questionId.startsWith("confirmation_"))
        .map(evidence => evidence.signalId));
      const unconfirmedSignals = new Set(
        (question.options ?? []).flatMap((_, index) => getConfirmationInterpretation(question.id, index)?.signalIds ?? [])
      ).size - testedSignals.size;
      return { question, value, winnerRelevance, independence, discriminationPotential, falsificationPotential, uncertaintyReduction, unconfirmedSignals: Math.max(unconfirmedSignals, 0) };
    })
    .sort((left, right) => right.value - left.value);
  console.log("🎯 CONFIRMATION QUESTION RANKING");
  console.table(candidates.slice(0, 5).map(candidate => ({ questionId: candidate.question.id, confirmationValue: Number(candidate.value.toFixed(3)), winnerRelevance: Number(candidate.winnerRelevance.toFixed(3)), unconfirmedSignals: candidate.unconfirmedSignals, independence: Number(candidate.independence.toFixed(3)), discriminationPotential: Number(candidate.discriminationPotential.toFixed(3)), falsificationPotential: Number(candidate.falsificationPotential.toFixed(3)), surprisePotential: Number(candidate.falsificationPotential.toFixed(3)) })));
  const selected = candidates[0]?.question;
  if (!selected) return null;

  // La situación se presenta con cuatro acciones: una que apoya la hipótesis,
  // una que puede falsarla y dos alternativas informativas independientes.
  const optionScores = (selected.options ?? []).map((_, index) => {
    const interpretation = getConfirmationInterpretation(selected.id, index);
    const effects = interpretation?.signalIds.reduce((sum, id) => {
      const signal = SIGNALS.find(item => item.id === id);
      return {
        winner: sum.winner + (signal?.areaEffects[analysis.winner!] ?? 0),
        runner: sum.runner + (signal?.areaEffects[analysis.runnerUp!] ?? 0),
      };
    }, { winner: 0, runner: 0 }) ?? { winner: 0, runner: 0 };
    return { index, polarity: effects.winner - effects.runner, information: Math.abs(effects.winner - effects.runner) };
  });
  const winnerOption = [...optionScores].sort((left, right) => right.polarity - left.polarity)[0];
  const falsifyingOption = [...optionScores].sort((left, right) => left.polarity - right.polarity)[0];
  const remaining = optionScores
    .filter(option => option.index !== winnerOption?.index && option.index !== falsifyingOption?.index)
    .sort((left, right) => right.information - left.information)
    .slice(0, 2);
  const indices = [winnerOption, falsifyingOption, ...remaining]
    .filter((option): option is NonNullable<typeof option> => Boolean(option))
    .map(option => option.index);
  return {
    ...selected,
    options: indices.map(index => selected.options?.[index] ?? "Alternativa"),
    optionSourceIndices: indices,
  };
}
