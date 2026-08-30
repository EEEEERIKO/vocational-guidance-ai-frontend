import { getContrastInterpretation } from "../interpretations/interpretation_contrast";
import { SIGNALS } from "../signals";
import { CONTRAST_QUESTIONS } from "../questions/contrast";
import { ProfileState, Question, VocationalArea } from "../types";
import { getAreaUnexpectedEvidence, isEmergingUnexpectedSignal } from "./unexpectedEvidence";

const CONTRAST_INFORMATION_THRESHOLD = 0.3;
const PRIMARY_AREA_RATIO = 0.7;
const MAX_PRIMARY_AREAS = 3;
const MAX_CONTRAST_QUESTIONS = CONTRAST_QUESTIONS.length;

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
  globalDecisionRelevance: number;
  duelValue: number;
}

interface RelevantAreas {
  primary: VocationalArea[];
  borderline: VocationalArea[];
}

function pairKey(a: VocationalArea, b: VocationalArea): string {
  return [a, b].sort().join(":");
}

function usedPairs(state: ProfileState): Set<string> {
  const pairs = new Set<string>();
  for (const answer of state.answers) {
    const match = answer.questionId.match(/__duel_(A\d+)_(A\d+)$/);
    if (match) pairs.add(pairKey(match[1] as VocationalArea, match[2] as VocationalArea));
  }
  return pairs;
}

function usedSourceQuestionIds(state: ProfileState): Set<string> {
  const sourceIds = new Set(CONTRAST_QUESTIONS.map(question => question.id));
  return new Set(
    state.answers
      .map(answer => answer.questionId.split("__duel_")[0])
      .filter(questionId => sourceIds.has(questionId))
  );
}

/** Contraste sólo enfrenta áreas capaces de alterar el ranking principal. */
function classifyRelevantAreas(state: ProfileState): RelevantAreas {
  const ranked = Object.values(state.areas)
    .filter(area => area.score > 0 || area.evidence.length > 0)
    .sort((a, b) => b.score - a.score);
  const leader = ranked[0];
  if (!leader) return { primary: [], borderline: [] };

  const primary = ranked
    .filter(area => area.score >= leader.score * PRIMARY_AREA_RATIO)
    .slice(0, MAX_PRIMARY_AREAS)
    .map(area => area.area);

  // Sin al menos dos contendientes no existe un duelo significativo.
  for (const area of ranked.slice(0, 2)) {
    if (!primary.includes(area.area)) primary.push(area.area);
  }

  const weakestPrimaryScore = Math.min(...primary.map(area => state.areas[area].score));
  const scoreBorderline = ranked
    .filter(area => !primary.includes(area.area))
    .filter(area => {
      const uncertaintyLift = (1 - area.confidence) * leader.score * 0.25;
      return area.score + uncertaintyLift >= weakestPrimaryScore * 0.9;
    })
    .slice(0, 1)
    .map(area => area.area);
  const emerging = ranked
    .filter(area => !primary.includes(area.area))
    .filter(area => isEmergingUnexpectedSignal(state, area.area))
    .sort((left, right) => getAreaUnexpectedEvidence(state, right.area) - getAreaUnexpectedEvidence(state, left.area))
    .slice(0, 1)
    .map(area => area.area);
  const borderline = [...new Set([...emerging, ...scoreBorderline])].slice(0, 1);

  console.table(ranked.map(area => ({
    area: area.area,
    score: Number(area.score.toFixed(3)),
    confidence: Number(area.confidence.toFixed(3)),
    relevance: primary.includes(area.area) ? "principal" : borderline.includes(area.area) ? "limítrofe" : "secundaria",
  })));
  return { primary, borderline };
}

function candidatePairs(relevant: RelevantAreas): Array<[VocationalArea, VocationalArea]> {
  const pairs: Array<[VocationalArea, VocationalArea]> = [];
  for (let i = 0; i < relevant.primary.length; i++) {
    for (let j = i + 1; j < relevant.primary.length; j++) {
      pairs.push([relevant.primary[i], relevant.primary[j]]);
    }
  }
  // Una señal emergente puede contrastarse contra las áreas principales sin
  // convertirse por ello en líder; el duelo decide si merece consolidarse.
  for (const borderline of relevant.borderline) {
    for (const primary of relevant.primary) {
      pairs.push([primary, borderline]);
    }
  }
  return pairs;
}

function optionEffects(question: Question, index: number, a: VocationalArea, b: VocationalArea) {
  const interpretation = getContrastInterpretation(question.id, index);
  return interpretation?.signalIds.reduce(
    (total, signalId) => {
      const signal = SIGNALS.find(item => item.id === signalId);
      return { a: total.a + (signal?.areaEffects[a] ?? 0), b: total.b + (signal?.areaEffects[b] ?? 0) };
    },
    { a: 0, b: 0 }
  ) ?? { a: 0, b: 0 };
}

function bestOptionForPair(question: Question, a: VocationalArea, b: VocationalArea) {
  const options = Array.from({ length: question.options?.length ?? 0 }, (_, index) => {
    const effects = optionEffects(question, index, a, b);
    return { index, polarity: effects.a - effects.b };
  });
  const first = [...options].sort((left, right) => right.polarity - left.polarity)[0];
  const second = [...options].sort((left, right) => left.polarity - right.polarity)[0];
  if (!first || !second || first.index === second.index) return null;
  const discrimination = Math.abs(first.polarity - second.polarity);
  return discrimination > 0 ? { first: first.index, second: second.index, discrimination } : null;
}

function bestQuestionForPair(state: ProfileState, usedSources: Set<string>, a: VocationalArea, b: VocationalArea) {
  const ranked = CONTRAST_QUESTIONS
    // Cada dimensión se consulta una vez como máximo: nunca reutilizamos el
    // enunciado fuente para otro duelo.
    .filter(question => !usedSources.has(question.id))
    .map(question => {
      const options = bestOptionForPair(question, a, b);
      const dimensionNeed = question.targetDimension
        ? 1 - (state.dimensions[question.targetDimension]?.confidence ?? 0)
        : 0;
      return options ? { question, ...options, value: options.discrimination + dimensionNeed * 0.1 } : null;
    })
    .filter((candidate): candidate is NonNullable<typeof candidate> => candidate !== null)
    .sort((left, right) => {
      const leftUsed = usedSources.has(left.question.id) ? 1 : 0;
      const rightUsed = usedSources.has(right.question.id) ? 1 : 0;
      return leftUsed - rightUsed || right.value - left.value;
    });
  return ranked[0] ?? null;
}

export function selectBestContrastDuel(state: ProfileState): ContrastDuel | null {
  const relevant = classifyRelevantAreas(state);
  const used = usedPairs(state);
  const usedSources = usedSourceQuestionIds(state);
  const candidates: ContrastDuel[] = [];

  if (usedSources.size >= MAX_CONTRAST_QUESTIONS) {
    console.log("🛑 CONTRASTE TERMINADO", {
      reason: "maximum_questions_reached",
      answeredQuestions: usedSources.size,
      maximumQuestions: MAX_CONTRAST_QUESTIONS,
    });
    return null;
  }

  for (const [areaA, areaB] of candidatePairs(relevant)) {
    if (used.has(pairKey(areaA, areaB))) continue;
    const selection = bestQuestionForPair(state, usedSources, areaA, areaB);
    if (!selection) continue;

    const stateA = state.areas[areaA];
    const stateB = state.areas[areaB];
    const gap = Math.abs(stateA.score - stateB.score) / Math.max(Math.abs(stateA.score), Math.abs(stateB.score), 1);
    const uncertainty = (2 - stateA.confidence - stateB.confidence) / 2;
    const discrimination = Math.min(selection.discrimination, 1);
    const leaderScore = Math.max(relevant.primary.reduce(
      (maximum, area) => Math.max(maximum, state.areas[area].score),
      0
    ), 1);
    // La incertidumbre de una pareja secundaria no justifica por sí sola una
    // pregunta: el duelo debe poder alterar una decisión global relevante.
    const globalDecisionRelevance = Math.min(
      Math.max(stateA.score, stateB.score) / leaderScore,
      1
    );
    const localCloseness = 1 - Math.min(gap, 1);
    const duelValue =
      (localCloseness * 0.30) +
      (uncertainty * 0.25) +
      (discrimination * 0.25) +
      (globalDecisionRelevance * 0.20);

    candidates.push({
      question: {
        ...selection.question,
        id: `${selection.question.id}__duel_${areaA}_${areaB}`,
        sourceQuestionId: selection.question.id,
        type: "multiple-choice",
        options: [selection.question.options?.[selection.first] ?? "Alternativa A", selection.question.options?.[selection.second] ?? "Alternativa B"],
        optionSourceIndices: [selection.first, selection.second],
        contrastAreas: [areaA, areaB],
      },
      areaA, areaB, scoreA: stateA.score, scoreB: stateB.score, gap,
      confidenceA: stateA.confidence, confidenceB: stateB.confidence,
      uncertainty, discrimination, globalDecisionRelevance, duelValue,
    });
  }

  candidates.sort((a, b) => b.duelValue - a.duelValue);
  const best = candidates[0] ?? null;
  console.log("⚔️ CONTRASTE — RELEVANCIA", {
    primary: relevant.primary,
    borderline: relevant.borderline,
    usedPairs: [...used],
    usedDimensions: [...usedSources],
    answeredQuestions: usedSources.size,
    maximumQuestions: MAX_CONTRAST_QUESTIONS,
    remainingPairs: candidates.length,
  });
  console.table(candidates.map(candidate => ({
    areas: `${candidate.areaA} vs ${candidate.areaB}`,
    sourceQuestion: candidate.question.sourceQuestionId,
    gap: Number(candidate.gap.toFixed(3)),
    uncertainty: Number(candidate.uncertainty.toFixed(3)),
    discrimination: Number(candidate.discrimination.toFixed(3)),
    globalDecisionRelevance: Number(candidate.globalDecisionRelevance.toFixed(3)),
    duelValue: Number(candidate.duelValue.toFixed(3)),
  })));
  if (best) console.log("🎯 CONTRASTE — SELECCIÓN", { selectedQuestionId: best.question.id, areaA: best.areaA, areaB: best.areaB, duelValue: best.duelValue });
  else console.log("🛑 CONTRASTE TERMINADO", { reason: "no_relevant_unanswered_pairs" });
  return best;
}

export function hasInformativeContrastDuel(state: ProfileState): boolean {
  const best = selectBestContrastDuel(state);
  return Boolean(best && best.duelValue >= CONTRAST_INFORMATION_THRESHOLD);
}
