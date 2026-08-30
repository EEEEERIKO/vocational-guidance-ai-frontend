import { EXPLORATION_QUESTIONS } from "../questions/exploration";
import { EXPLORATION_INTERPRETATIONS } from "../interpretations/interpretation_exploration";
import { SIGNALS } from "../signals";
import { ProfileState, VocationalArea } from "../types";

export interface ExplorationInformation {
  answeredCount: number;
  remainingQuestions: number;
  currentWinner?: VocationalArea;
  currentRunnerUp?: VocationalArea;
  currentGap: number;
  bestQuestion?: string;
  bestImpact: number;
  threshold: number;
  hasInformativeQuestion: boolean;
}

export const SIGNIFICANT_EXPLORATION_IMPACT = 0.30;

type RankedArea = { area: VocationalArea; score: number };

function rank(state: ProfileState): RankedArea[] {
  return Object.values(state.areas)
    .map(area => ({ area: area.area, score: area.score ?? 0 }))
    .sort((a, b) => b.score - a.score);
}

function relativeGap(ranking: RankedArea[]): number {
  const winner = ranking[0]?.score ?? 0;
  return ((winner - (ranking[1]?.score ?? 0)) / Math.max(Math.abs(winner), 1));
}

export function questionExpectedImpact(
  state: ProfileState,
  questionId: string
): { value: number; simulatedWinner?: VocationalArea; maxSimulatedGap: number } {
  const current = rank(state);
  const currentWinner = current[0]?.area;
  const currentRunner = current[1]?.area;
  const currentGap = (current[0]?.score ?? 0) - (current[1]?.score ?? 0);
  const currentRelativeGap = relativeGap(current);
  const interpretations = EXPLORATION_INTERPRETATIONS[questionId] ?? [];
  let best = 0;
  let bestWinner = currentWinner;
  let maxSimulatedGap = currentGap;

  for (const [position, interpretation] of interpretations.entries()) {
    const strength = position === 0 ? 1 : position === 1 ? 0.7 : position === 2 ? 0.4 : 0;
    const simulated = structuredClone(state);
    for (const signalId of interpretation.signalIds) {
      const signal = SIGNALS.find(item => item.id === signalId);
      if (!signal) continue;
      for (const [area, weight] of Object.entries(signal.areaEffects)) {
        simulated.areas[area as VocationalArea].score += (weight ?? 0) * strength;
      }
    }
    const after = rank(simulated);
    const afterWinner = after[0]?.area;
    const afterGap = (after[0]?.score ?? 0) - (after[1]?.score ?? 0);
    const gapDelta = Math.abs(relativeGap(after) - currentRelativeGap);
    const scoreDelta = Math.abs(afterGap - currentGap) / Math.max(Math.abs(current[0]?.score ?? 0), 1);
    const impact = Math.min(
      (afterWinner !== currentWinner ? 0.6 : 0) +
      (after[1]?.area !== currentRunner ? 0.15 : 0) +
      Math.min(gapDelta, 0.15) + Math.min(scoreDelta, 0.15),
      1
    );
    if (impact > best) {
      best = impact;
      bestWinner = afterWinner;
      maxSimulatedGap = afterGap;
    }
  }
  return { value: best, simulatedWinner: bestWinner, maxSimulatedGap };
}

export function getExplorationInformation(state: ProfileState): ExplorationInformation {
  const answered = EXPLORATION_QUESTIONS.filter(question => state.answeredQuestionIds.includes(question.id));
  const remaining = EXPLORATION_QUESTIONS.filter(question => !state.answeredQuestionIds.includes(question.id));
  const ranking = rank(state);
  const currentGap = (ranking[0]?.score ?? 0) - (ranking[1]?.score ?? 0);
  let bestImpact = 0;
  let bestQuestion: string | undefined;

  for (const question of remaining) {
    const result = questionExpectedImpact(state, question.id);
    console.log("QUESTION IMPACT", {
      questionId: question.id,
      currentWinner: ranking[0]?.area,
      simulatedWinner: result.simulatedWinner,
      currentGap,
      simulatedGap: result.maxSimulatedGap,
      impact: Number(result.value.toFixed(3)),
    });
    if (result.value > bestImpact) {
      bestImpact = result.value;
      bestQuestion = question.id;
    }
  }
  const threshold = SIGNIFICANT_EXPLORATION_IMPACT;
  const result = {
    answeredCount: answered.length,
    remainingQuestions: remaining.length,
    currentWinner: ranking[0]?.area,
    currentRunnerUp: ranking[1]?.area,
    currentGap,
    bestQuestion,
    bestImpact,
    threshold,
    hasInformativeQuestion: bestImpact >= threshold,
  };
  console.log("EXPLORATION INFORMATION VALUE", result);
  return result;
}
