import { EXPLORATION_QUESTIONS } from "../questions/exploration";
import { EXPLORATION_INTERPRETATIONS } from "../interpretations/interpretation_exploration";
import { SIGNALS } from "../signals";
import { ProfileState, VocationalArea } from "../types";
import { calculateAnomalyResolutionValue, getAreaUnexpectedEvidence, getAreaUnexpectedSelectionCount, getUnexpectedSignalStatus } from "./unexpectedEvidence";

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
  hasMeaningfulQuestion: boolean;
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
): { value: number; simulatedWinner?: VocationalArea; simulatedRunnerUp?: VocationalArea; maxSimulatedGap: number; gapChange: number; uncertaintyReduction: number; discriminationGain: number; anomalyResolutionValue: number } {
  const current = rank(state);
  const currentWinner = current[0]?.area;
  const currentRunner = current[1]?.area;
  const currentGap = (current[0]?.score ?? 0) - (current[1]?.score ?? 0);
  const currentRelativeGap = relativeGap(current);
  const interpretations = EXPLORATION_INTERPRETATIONS[questionId] ?? [];
  let best = 0;
  let bestWinner = currentWinner;
  let bestRunner = currentRunner;
  let maxSimulatedGap = currentGap;
  let bestUncertaintyReduction = 0;
  let bestDiscriminationGain = 0;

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
    const effects: Array<[VocationalArea, number]> = Object.entries(interpretation.signalIds.reduce<Record<VocationalArea, number>>((result, signalId) => {
      const signal = SIGNALS.find(item => item.id === signalId);
      for (const [area, weight] of Object.entries(signal?.areaEffects ?? {}) as Array<[VocationalArea, number]>) {
        result[area as VocationalArea] = (result[area as VocationalArea] ?? 0) + (weight ?? 0) * strength;
      }
      return result;
    }, {} as Record<VocationalArea, number>)) as Array<[VocationalArea, number]>;
    const affected = effects.filter(([, effect]) => effect !== 0);
    const uncertaintyReduction = affected.length === 0
      ? 0
      : affected.reduce((sum, [area, effect]) => sum + Math.min(1 - (state.areas[area as VocationalArea]?.confidence ?? 0), Math.abs(effect) * 0.1), 0) / affected.length;
    const winnerEffect = effects.find(([area]) => area === currentWinner)?.[1] ?? 0;
    const runnerEffect = effects.find(([area]) => area === currentRunner)?.[1] ?? 0;
    const discriminationGain = affected.length < 2
      ? 0
      : Math.min(Math.abs(winnerEffect - runnerEffect) / 2, 1);
    const impact = Math.min(
      (afterWinner !== currentWinner ? 0.35 : 0) +
      (after[1]?.area !== currentRunner ? 0.10 : 0) +
      Math.min(gapDelta, 0.20) + Math.min(scoreDelta, 0.15) +
      Math.min(uncertaintyReduction, 0.10) + Math.min(discriminationGain, 0.10),
      1
    );
    if (impact > best) {
      best = impact;
      bestWinner = afterWinner;
      bestRunner = after[1]?.area;
      maxSimulatedGap = afterGap;
      bestUncertaintyReduction = uncertaintyReduction;
      bestDiscriminationGain = discriminationGain;
    }
  }
  const question = EXPLORATION_QUESTIONS.find(item => item.id === questionId);
  const anomalyResolutionValue = question ? calculateAnomalyResolutionValue(question, state) : 0;
  return {
    value: Math.min(best + anomalyResolutionValue, 1),
    simulatedWinner: bestWinner,
    simulatedRunnerUp: bestRunner,
    maxSimulatedGap,
    gapChange: Math.abs(maxSimulatedGap - currentGap) / Math.max(Math.abs(current[0]?.score ?? 0), 1),
    uncertaintyReduction: bestUncertaintyReduction,
    discriminationGain: bestDiscriminationGain,
    anomalyResolutionValue,
  };
}

export function getExplorationInformation(state: ProfileState): ExplorationInformation {
  const answered = EXPLORATION_QUESTIONS.filter(question => state.answeredQuestionIds.includes(question.id));
  const remaining = EXPLORATION_QUESTIONS.filter(question => !state.answeredQuestionIds.includes(question.id));
  const ranking = rank(state);
  const currentGap = (ranking[0]?.score ?? 0) - (ranking[1]?.score ?? 0);
  let bestImpact = 0;
  let bestQuestion: string | undefined;
  let hasMeaningfulQuestion = false;
  const threshold = SIGNIFICANT_EXPLORATION_IMPACT;

  for (const question of remaining) {
    const result = questionExpectedImpact(state, question.id);
    const currentTop = ranking.slice(0, 2);
    const currentUncertainty = currentTop.length === 0
      ? 1
      : currentTop.reduce((sum, area) => sum + (1 - (state.areas[area.area]?.confidence ?? 0)), 0) / currentTop.length;
    const currentDiscrimination = currentTop.length === 0
      ? 0
      : currentTop.reduce((sum, area) => sum + (state.areas[area.area]?.discrimination ?? 0), 0) / currentTop.length;
    console.log("QUESTION IMPACT", {
      questionId: question.id,
      currentWinner: ranking[0]?.area,
      simulatedWinner: result.simulatedWinner,
      currentGap,
      simulatedGap: result.maxSimulatedGap,
      uncertaintyReduction: result.uncertaintyReduction,
      discriminationGain: result.discriminationGain,
      anomalyResolutionValue: result.anomalyResolutionValue,
      impact: Number(result.value.toFixed(3)),
    });
    console.log("🔬 EXPLORATION IMPACT DETAIL", {
      questionId: question.id,
      current: {
        winner: ranking[0]?.area,
        runnerUp: ranking[1]?.area,
        gap: currentGap,
        uncertainty: currentUncertainty,
        discrimination: currentDiscrimination,
      },
      simulated: {
        winner: result.simulatedWinner,
        gap: result.maxSimulatedGap,
        uncertainty: Math.max(currentUncertainty - result.uncertaintyReduction, 0),
        discrimination: Math.min(currentDiscrimination + result.discriminationGain, 1),
      },
      changes: {
        rankingChange: result.simulatedWinner !== ranking[0]?.area,
        gapChange: result.maxSimulatedGap - currentGap,
        uncertaintyChange: -result.uncertaintyReduction,
        discriminationChange: result.discriminationGain,
      },
      informationValue: result.value,
    });
    if (result.value > bestImpact) {
      bestImpact = result.value;
      bestQuestion = question.id;
    }
    const changesWinner = result.simulatedWinner !== ranking[0]?.area;
    const changesRunnerUp = result.simulatedRunnerUp !== ranking[1]?.area;
    const meaningfullyReducesUncertainty = result.uncertaintyReduction >= threshold / 2;
    const meaningfullyChangesGap = result.gapChange >= threshold;
    const resolvesAnomaly = result.anomalyResolutionValue > 0;
    if (
      result.value >= threshold &&
      (changesWinner || changesRunnerUp || meaningfullyReducesUncertainty || meaningfullyChangesGap || resolvesAnomaly)
    ) {
      hasMeaningfulQuestion = true;
    }
  }
  console.log("EXPLORATION PRIORITY");
  console.table((Object.keys(state.areas) as VocationalArea[])
    .map(area => {
      const unexpectedEvidence = getAreaUnexpectedEvidence(state, area);
      const uncertainty = 1 - state.areas[area].confidence;
      return {
        area,
        score: Number(state.areas[area].score.toFixed(3)),
        unexpectedEvidence: Number(unexpectedEvidence.toFixed(3)),
        unexpectedCount: getAreaUnexpectedSelectionCount(state, area),
        priority: Number((state.areas[area].score + unexpectedEvidence * 0.2 + uncertainty * 0.1).toFixed(3)),
        status: getUnexpectedSignalStatus(state, area),
      };
    })
    .sort((left, right) => right.priority - left.priority)
  );
  const result = {
    answeredCount: answered.length,
    remainingQuestions: remaining.length,
    currentWinner: ranking[0]?.area,
    currentRunnerUp: ranking[1]?.area,
    currentGap,
    bestQuestion,
    bestImpact,
    threshold,
    // El umbral existente sigue siendo el filtro principal. La segunda
    // condición evita que un impacto compuesto por cambios marginales de
    // separación mantenga viva la exploración sin una consecuencia real.
    hasInformativeQuestion: bestImpact >= threshold,
    hasMeaningfulQuestion,
  };
  console.log("EXPLORATION INFORMATION VALUE", result);
  return result;
}
