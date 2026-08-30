import { getContrastInterpretation } from "../interpretations/interpretation_contrast";
import { SIGNALS } from "../signals";
import { CONTRAST_QUESTIONS } from "../questions/contrast";
import { ProfileState, Question, VocationalArea } from "../types";

export interface ContrastDuel {
  question: Question;
  areaA: VocationalArea;
  areaB: VocationalArea;
  scoreA: number;
  scoreB: number;
  gap: number;
  confidenceA: number;
  confidenceB: number;
  uncertainty: number;
  discrimination: number;
  duelValue: number;
}

function usedPairs(state: ProfileState): Set<string> {
  const pairs = new Set<string>();
  for (const answer of state.answers) {
    const match = answer.questionId.match(/__duel_(A\d+)_(A\d+)$/);
    if (match) pairs.add(pairKey(match[1] as VocationalArea, match[2] as VocationalArea));
  }
  return pairs;
}

function pairKey(a: VocationalArea, b: VocationalArea): string {
  return [a, b].sort().join(":");
}

function activeAreas(state: ProfileState): VocationalArea[] {
  return Object.values(state.areas)
    .filter(area => area.score > 0 || area.evidence.length > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map(area => area.area);
}

function bestOptionForPair(
  question: Question,
  a: VocationalArea,
  b: VocationalArea
): { first: number; second: number; discrimination: number } | null {
  const interpretations = Object.fromEntries(
    Array.from({ length: question.options?.length ?? 0 }, (_, index) => [
      index,
      getContrastInterpretation(question.id, index),
    ])
  );
  let best: { first: number; second: number; discrimination: number } | null = null;
  for (const [indexText, interpretation] of Object.entries(interpretations)) {
    if (!interpretation) continue;
    const index = Number(indexText);
    const signalWeights = interpretation.signalIds.map(signalId => {
      const signal = SIGNALS.find(item => item.id === signalId);
      return {
        a: signal?.areaEffects[a] ?? 0,
        b: signal?.areaEffects[b] ?? 0,
      };
    });
    const discrimination = signalWeights.reduce(
      (sum, weights) => sum + Math.abs(weights.a - weights.b),
      0
    );
    if (!best || discrimination > best.discrimination) {
      best = { first: index, second: index, discrimination };
    }
  }
  if (!best || best.discrimination === 0) return null;

  // La segunda alternativa debe expresar el polo opuesto. Si el banco
  // no tiene una opción específica para B, elegimos su mejor señal.
  let second = best.first;
  let secondDiscrimination = -1;
  for (const [indexText, interpretation] of Object.entries(interpretations)) {
    if (!interpretation) continue;
    const index = Number(indexText);
    const signal = SIGNALS.find(item => item.id === interpretation.signalIds[0]);
    const value = Math.abs((signal?.areaEffects[a] ?? 0) - (signal?.areaEffects[b] ?? 0));
    if (index !== best.first && value > secondDiscrimination) {
      second = index;
      secondDiscrimination = value;
    }
  }
  return { first: best.first, second, discrimination: Math.max(best.discrimination, secondDiscrimination) };
}

export function selectBestContrastDuel(state: ProfileState): ContrastDuel | null {
  const areas = activeAreas(state);
  const used = usedPairs(state);
  const candidates: ContrastDuel[] = [];

  for (let i = 0; i < areas.length; i++) {
    for (let j = i + 1; j < areas.length; j++) {
      const areaA = areas[i];
      const areaB = areas[j];
      if (used.has(pairKey(areaA, areaB))) continue;
      const stateA = state.areas[areaA];
      const stateB = state.areas[areaB];
      const scale = Math.max(Math.abs(stateA.score), Math.abs(stateB.score), 1);
      const gap = Math.abs(stateA.score - stateB.score) / scale;
      const similarity = 1 - Math.min(gap, 1);
      const uncertainty = (1 - stateA.confidence + 1 - stateB.confidence) / 2;

      for (const question of CONTRAST_QUESTIONS) {
        if (state.answeredQuestionIds.includes(question.id)) continue;
        const options = bestOptionForPair(question, areaA, areaB);
        if (!options) continue;
        const discrimination = Math.min(options.discrimination / 2, 1);
        const duelValue = similarity * 0.4 + uncertainty * 0.3 + discrimination * 0.3;
        candidates.push({
          question: {
            ...question,
            id: `${question.id}__duel_${areaA}_${areaB}`,
            sourceQuestionId: question.id,
            type: "multiple-choice",
            options: [question.options?.[options.first] ?? "Alternativa A", question.options?.[options.second] ?? "Alternativa B"],
            optionSourceIndices: [options.first, options.second],
            contrastAreas: [areaA, areaB],
          },
          areaA,
          areaB,
          scoreA: stateA.score,
          scoreB: stateB.score,
          gap,
          confidenceA: stateA.confidence,
          confidenceB: stateB.confidence,
          uncertainty,
          discrimination,
          duelValue,
        });
      }
    }
  }
  candidates.sort((a, b) => b.duelValue - a.duelValue);
  const best = candidates[0] ?? null;
  console.log("CONTRAST DUEL CANDIDATES", candidates.map(candidate => ({
    areas: `${candidate.areaA} vs ${candidate.areaB}`,
    gap: Number(candidate.gap.toFixed(3)),
    uncertainty: Number(candidate.uncertainty.toFixed(3)),
    discrimination: Number(candidate.discrimination.toFixed(3)),
    duelValue: Number(candidate.duelValue.toFixed(3)),
  })));
  return best;
}

export function hasInformativeContrastDuel(state: ProfileState): boolean {
  const best = selectBestContrastDuel(state);
  const hasValue = Boolean(best && best.duelValue >= 0.30);
  console.log("CONTRAST INFORMATION VALUE", {
    bestDuel: best ? `${best.areaA} vs ${best.areaB}` : null,
    duelValue: best?.duelValue ?? 0,
    threshold: 0.30,
    hasInformativeDuel: hasValue,
  });
  return hasValue;
}
