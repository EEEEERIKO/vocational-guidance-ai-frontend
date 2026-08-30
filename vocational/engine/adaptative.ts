import {
  Dimension,
  ProfileState,
  Question,
  DimensionState,
} from "../types";

import {
  EXPLORATION_QUESTIONS
} from "../questions/exploration";

import {
  SIGNALS,
} from "../signals";

import {
  ANSWER_INTERPRETATIONS,
} from "../interpretations/interpretations";

import {
  EXPLORATION_INTERPRETATIONS,
  ExplorationAnswerInterpretation,
} from "../interpretations/interpretation_exploration";

import { BASE_QUESTIONS } from "@/vocational/questions/base";
import {
  getExplorationInformation,
  questionExpectedImpact,
} from "./explorationValue";
import {
  getAreaUnexpectedEvidence,
  getAreaUnexpectedSelectionCount,
  getUnexpectedSignalStatus,
} from "./unexpectedEvidence";



type VocationalArea = keyof ProfileState["areas"];

interface ExplorationOptionScore {
  index: number;
  option: string;
  score: number;
  relevance: number;
  discrimination: number;
  uncertainty: number;
  redundancy: number;
}

function adaptExplorationQuestion(
  question: Question,
  state: ProfileState,
  optionCount = 4
): Question {

  if (
    question.phase !== "Exploración" ||
    !question.adaptive
  ) {
    return question;
  }

  const selectedOptions =
    selectExplorationOptions(
      question,
      state,
      optionCount
    );

  console.log(
    "🎛️ OPCIONES ADAPTADAS"
  );

  console.table(
    selectedOptions.options.map(
      (option, index) => ({
        position: index + 1,
        option
      })
    )
  );

  return {
    ...question,
    options: selectedOptions.options,
    optionSourceIndices: selectedOptions.indices,
  };
}



// ============================================================
// DIMENSIONES INCIERTAS
// ============================================================

export function getUncertainDimensions(
  state: ProfileState
): Dimension[] {

  return (
    Object.entries(
      state.dimensions
    ) as [
      Dimension,
      ProfileState["dimensions"][Dimension]
    ][]
  )
    .filter(
      ([, dimensionState]) =>
        dimensionState.confidence < 0.7
    )
    .map(
      ([dimension]) =>
        dimension
    );
}

function getCompetitiveAreas(
  state: ProfileState,
  limit: number = 3
): VocationalArea[] {

  const ranked = (Object.values(state.areas) as Array<{
    area: VocationalArea;
    score: number;
    confidence: number;
  }>)
    .sort((a, b) => {
      const scoreA = a.score * (0.5 + a.confidence) + getAreaUnexpectedEvidence(state, a.area) * 0.2;
      const scoreB = b.score * (0.5 + b.confidence) + getAreaUnexpectedEvidence(state, b.area) * 0.2;

      return scoreB - scoreA;
    })
    .slice(0, limit)
    .map(area => area.area);
  const monitored = (Object.keys(state.areas) as VocationalArea[])
    .filter(area => getUnexpectedSignalStatus(state, area) !== "NORMAL");
  const result = [...new Set([...ranked, ...monitored])];
  console.table(result.map(area => ({
    area,
    score: Number(state.areas[area].score.toFixed(3)),
    unexpectedEvidence: Number(getAreaUnexpectedEvidence(state, area).toFixed(3)),
    unexpectedCount: getAreaUnexpectedSelectionCount(state, area),
    status: getUnexpectedSignalStatus(state, area),
  })));
  return result;
}

export function selectBestExplorationDimension(
  state: ProfileState
): Dimension {

  const dimensions = Object.entries(state.dimensions) as Array<[
    Dimension,
    {
      score: number;
      confidence: number;
      evidenceCount: number;
    }
  ]>;

  const ranked = dimensions
    .map(([dimension, data]) => {

      // Cuanto menos determinada esté la dimensión,
      // mayor necesidad de información.
      const uncertainty =
        1 - Math.min(data.confidence, 1);

      // También tenemos en cuenta la cantidad de evidencia.
      const evidenceNeed =
        1 / (1 + data.evidenceCount);

      const value =
        uncertainty * 3 +
        evidenceNeed * 2;

      return {
        dimension,
        value,
        uncertainty,
        evidenceNeed,
      };
    })
    .sort((a, b) => b.value - a.value);

  const best = ranked[0];

  console.log(
    "🎯 DIMENSIÓN DE EXPLORACIÓN SELECCIONADA",
    best
  );

  return best.dimension;
}



function calculateSignalDiscrimination(
  signalId: string,
  competitiveAreas: VocationalArea[]
): number {

  const signal =
    SIGNALS.find(
      item =>
        item.id === signalId
    );

  if (!signal) {
    return 0;
  }

  if (
    competitiveAreas.length < 2
  ) {
    return 0;
  }

  const weights =
    competitiveAreas.map(
      area =>
        signal.areaEffects[area] ?? 0
    );

  const max =
    Math.max(...weights);

  const min =
    Math.min(...weights);

  /**
   * Diferencia entre la mayor
   * y menor influencia.
   */
  return max - min;
}
function calculateQuestionDiscrimination(
  question: Question,
  state: ProfileState
): number {

  const competitiveAreas =
    getCompetitiveAreas(state);

  if (
    competitiveAreas.length < 2
  ) {
    return 0;
  }

  const interpretations =
    ANSWER_INTERPRETATIONS[
      question.id
    ];

  if (!interpretations) {
    return 0;
  }

  const discriminations: number[] = [];

  for (
    const interpretation
    of Object.values(interpretations)
  ) {

    if (
      interpretation.signalIds.length === 0
    ) {
      continue;
    }

    let answerDiscrimination = 0;

    for (
      const signalId
      of interpretation.signalIds
    ) {

      answerDiscrimination +=
        calculateSignalDiscrimination(
          signalId,
          competitiveAreas
        );
    }

    discriminations.push(
      answerDiscrimination
    );
  }

  if (
    discriminations.length === 0
  ) {
    return 0;
  }

  const average =
    discriminations.reduce(
      (sum, value) =>
        sum + value,
      0
    ) / discriminations.length;

  /**
   * Normalizamos aproximadamente
   * a 0–1.
   */
  return Math.min(
    average / 1,
    1
  );
}


function calculateProfileRelevance(
  question: Question,
  state: ProfileState
): number {

  const competitiveAreas =
    getCompetitiveAreas(state);

  if (
    competitiveAreas.length === 0
  ) {
    return 0;
  }

  const interpretations =
    ANSWER_INTERPRETATIONS[
      question.id
    ];

  if (!interpretations) {
    return 0;
  }

  let total = 0;
  let count = 0;

  for (
    const interpretation
    of Object.values(interpretations)
  ) {

    for (
      const signalId
      of interpretation.signalIds
    ) {

      const signal =
        SIGNALS.find(
          item =>
            item.id === signalId
        );

      if (!signal) {
        continue;
      }

      const relevance =
        competitiveAreas.reduce(
          (sum, area) =>
            sum +
            (
              signal.areaEffects[area]
              ?? 0
            ),
          0
        ) /
        competitiveAreas.length;

      total += relevance;
      count++;
    }
  }

  if (count === 0) {
    return 0;
  }

  return Math.min(
    total / count,
    1
  );
}

export function getExplorationInterpretations(
  question: Question
): ExplorationAnswerInterpretation[] {

  return (
    EXPLORATION_INTERPRETATIONS[
      question.id
    ] ?? []
  );
}
function calculateRelevance(
  interpretations: ExplorationAnswerInterpretation[],
  competitiveAreas: VocationalArea[]
): number {

  let bestRelevance = 0;

  for (const interpretation of interpretations) {

    let relevance = 0;

    for (const signalId of interpretation.signalIds) {

      const signal = SIGNALS.find(
        item => item.id === signalId
      );

      if (!signal) {
        continue;
      }

      for (const area of competitiveAreas) {

        relevance +=
          signal.areaEffects[area] ?? 0;
      }
    }

    bestRelevance = Math.max(
      bestRelevance,
      relevance
    );
  }

  return bestRelevance;
}
// ============================================================
// VALOR DE UNA PREGUNTA
// ============================================================

export function calculateQuestionValue(
  question: Question,
  state: ProfileState
): number {

  // ============================================================
  // 1. YA RESPONDIDA
  // ============================================================

  if (
    state.answeredQuestionIds.includes(question.id)
  ) {
    return -Infinity;
  }


  // ============================================================
  // 2. DIMENSIÓN OBJETIVO
  // ============================================================

  const targetDimension =
    question.dimension ??
    question.targetDimension;


  // ============================================================
  // 3. INCERTIDUMBRE DE DIMENSIÓN
  // ============================================================

  const uncertainDimensions =
    getUncertainDimensions(state);

  const dimensionBonus =
    targetDimension &&
    uncertainDimensions.includes(targetDimension)
      ? 2
      : 0;


  // ============================================================
  // 4. FASE
  // ============================================================

  const phaseBonus =
    question.phase === state.phase
      ? 0.5
      : 0;


  // ============================================================
  // 5. INTERPRETACIONES
  // ============================================================

  const interpretations =
  question.phase === "Exploración"
    ? getExplorationInterpretations(question)
    : [];


  // ============================================================
  // 6. SIN INTERPRETACIÓN
  // ============================================================

  if (interpretations.length === 0) {

    return (
      dimensionBonus +
      1 +
      phaseBonus
    );
  }


  // ============================================================
  // 7. ÁREAS COMPETITIVAS
  // ============================================================

  const competitiveAreas =
    getCompetitiveAreas(state);


  // ============================================================
  // 8. RELEVANCIA
  // ============================================================

  const relevance =
    calculateRelevance(
      interpretations,
      competitiveAreas
    );


  // ============================================================
  // 9. DISCRIMINACIÓN
  // ============================================================

  const discrimination =
    calculateDiscrimination(
      interpretations,
      competitiveAreas
    );


  // ============================================================
  // 10. VALOR FINAL
  // ============================================================

  const unansweredBonus = 1;

  return (
    dimensionBonus +
    unansweredBonus +
    phaseBonus +
    relevance * 2 +
    discrimination * 2
  );
}
function calculateDiscrimination(
  interpretations: ExplorationAnswerInterpretation[],
  competitiveAreas: VocationalArea[]
): number {

  if (
    interpretations.length === 0 ||
    competitiveAreas.length < 2
  ) {
    return 0;
  }

  let bestDiscrimination = 0;

  for (const interpretation of interpretations) {

    const relevantWeights: number[] = [];

    for (const area of competitiveAreas) {

      let areaWeight = 0;

      for (const signalId of interpretation.signalIds) {

        const signal = SIGNALS.find(
          item => item.id === signalId
        );

        if (!signal) {
          continue;
        }

        areaWeight +=
          signal.areaEffects[area] ?? 0;
      }

      relevantWeights.push(areaWeight);
    }

    if (relevantWeights.length < 2) {
      continue;
    }

    relevantWeights.sort(
      (a, b) => b - a
    );

    const strongest =
      relevantWeights[0] ?? 0;

    const secondStrongest =
      relevantWeights[1] ?? 0;

    const discrimination =
      strongest - secondStrongest;

    bestDiscrimination = Math.max(
      bestDiscrimination,
      discrimination
    );
  }

  return bestDiscrimination;
}
// ============================================================
// PODER DISCRIMINATIVO
// ============================================================

function calculateDiscriminationPower(
  question: Question,
  state: ProfileState
): number {

  const interpretations =
    ANSWER_INTERPRETATIONS[
      question.id
    ];

  if (!interpretations) {
    return 0;
  }


  // ----------------------------------------------------------
  // ÁREAS CANDIDATAS
  // ----------------------------------------------------------

  const candidateAreas =
    Object.values(state.areas)
      .filter(
        area =>
          area.score > 0
      )
      .sort(
        (a, b) =>
          b.score - a.score
      )
      .slice(0, 4);


  if (
    candidateAreas.length < 2
  ) {
    return 0;
  }


  // ----------------------------------------------------------
  // ANALIZAR RESPUESTAS
  // ----------------------------------------------------------

  let bestDiscrimination = 0;

  for (
    const interpretation
    of Object.values(interpretations)
  ) {

    let answerSpread = 0;

    for (
      const signalId
      of interpretation.signalIds
    ) {

      const signal =
        SIGNALS.find(
          item =>
            item.id === signalId
        );

      if (!signal) {
        continue;
      }


      const weights =
        candidateAreas.map(
          area =>
            signal.areaEffects[
              area.area
            ] ?? 0
        );


      if (
        weights.length < 2
      ) {
        continue;
      }


      const max =
        Math.max(
          ...weights
        );

      const min =
        Math.min(
          ...weights
        );

      answerSpread +=
        max - min;
    }


    bestDiscrimination =
      Math.max(
        bestDiscrimination,
        answerSpread
      );
  }


  return Math.min(
    bestDiscrimination,
    2
  );
}
function scoreExplorationOption(
  question: Question,
  optionIndex: number,
  state: ProfileState,
  selectedOptions: number[] = []
): ExplorationOptionScore {

  const interpretations =
    getExplorationInterpretations(question);

  const interpretation =
    interpretations[optionIndex];

  if (!interpretation) {
    return {
      index: optionIndex,
      option:
        question.options?.[optionIndex] ?? "",
      score: -Infinity,
      relevance: 0,
      discrimination: 0,
      uncertainty: 0,
      redundancy: 0,
    };
  }

  const competitiveAreas =
    getCompetitiveAreas(state, 3);

  let relevance = 0;
  let uncertainty = 0;
  let discrimination = 0;
  let redundancy = 0;


  // ==========================================================
  // 1. RELEVANCIA
  // ==========================================================

  for (const signalId of interpretation.signalIds) {

    const signal =
      SIGNALS.find(
        item => item.id === signalId
      );

    if (!signal) {
      continue;
    }

    for (const area of competitiveAreas) {

      const areaState =
        state.areas[area];

      if (!areaState) {
        continue;
      }

      const areaWeight =
        signal.areaEffects[area] ?? 0;

      relevance +=
        areaState.score *
        areaWeight;


      // ========================================================
      // 2. INCERTIDUMBRE
      // ========================================================

      uncertainty +=
        (1 - areaState.confidence) *
        areaWeight;


      // ========================================================
      // 3. DISCRIMINACIÓN
      // ========================================================

      if (
        competitiveAreas.includes(area)
      ) {

        discrimination +=
          areaWeight;
      }
    }
  }


  // ==========================================================
  // 4. REDUNDANCIA
  // ==========================================================

  for (const selectedIndex of selectedOptions) {

    const selected =
      interpretations[selectedIndex];

    if (!selected) {
      continue;
    }

    redundancy +=
      calculateOptionOverlap(
        interpretation,
        selected
      );
  }


  // ==========================================================
  // 5. SCORE FINAL
  // ==========================================================

  const score =
    relevance * 2 +
    uncertainty * 2 +
    discrimination * 1.5 -
    redundancy * 2;


  return {
    index: optionIndex,
    option:
      question.options?.[optionIndex] ?? "",
    score,
    relevance,
    discrimination,
    uncertainty,
    redundancy,
  };
}

/**
 * Una alternativa puede afectar secundariamente a un área competitiva, pero no
 * debe ocupar una de las cuatro plazas si su señal está anclada en un área que
 * hoy es claramente secundaria. Así evitamos, por ejemplo, ofrecer Naturaleza
 * sólo porque su señal tiene un efecto transversal sobre Ciencia.
 */
function isAnchoredInCompetitiveArea(
  question: Question,
  optionIndex: number,
  competitiveAreas: VocationalArea[]
): boolean {
  const interpretation = getExplorationInterpretations(question)[optionIndex];
  if (!interpretation) return false;

  return interpretation.signalIds.some(signalId => {
    const signal = SIGNALS.find(item => item.id === signalId);
    if (!signal) return false;
    const dominantArea = (Object.entries(signal.areaEffects) as [VocationalArea, number][])
      .sort(([, left], [, right]) => right - left)[0]?.[0];
    return dominantArea ? competitiveAreas.includes(dominantArea) : false;
  });
}

export function selectBestQuestion(
  state: ProfileState,
  questions: Question[]
): Question | null {

  const availableQuestions =
    questions.filter(
      question =>
        !state.answeredQuestionIds.includes(
          question.id
        )
    );

  if (
    availableQuestions.length === 0
  ) {
    return null;
  }


  const rankedQuestions =
    availableQuestions
      .map(question => ({
          question,
          value: question.phase === "Exploración"
            ? questionExpectedImpact(state, question.id).value
            : calculateQuestionValue(question, state),
      }))
      .sort(
        (a, b) =>
          b.value - a.value
      );


  console.table(
    rankedQuestions.map(
      (item, index) => ({
        position: index + 1,
        id: item.question.id,
        dimension:
          item.question.dimension,
        phase:
          item.question.phase,
        value:
          Number(
            item.value.toFixed(3)
          ),
      })
    )
  );


  const selectedQuestion =
    rankedQuestions[0].question;


  // ==========================================================
  // ADAPTACIÓN DE EXPLORACIÓN
  // ==========================================================

  if (
    selectedQuestion.phase ===
      "Exploración" &&
    selectedQuestion.adaptive
  ) {

    return adaptExplorationQuestion(
      selectedQuestion,
      state,
      4
    );
  }


  return selectedQuestion;
}
function calculateOptionOverlap(
  a: ExplorationAnswerInterpretation,
  b: ExplorationAnswerInterpretation
): number {

  const weightsA =
    new Map<VocationalArea, number>();

  const weightsB =
    new Map<VocationalArea, number>();


  // ==========================================================
  // EFECTOS DE LA OPCIÓN A
  // ==========================================================

  for (const signalId of a.signalIds) {

    const signal =
      SIGNALS.find(
        item => item.id === signalId
      );

    if (!signal) {
      continue;
    }

    for (const [area, weight] of Object.entries(
      signal.areaEffects
    ) as [VocationalArea, number][]) {

      weightsA.set(
        area,
        (weightsA.get(area) ?? 0) + weight
      );
    }
  }


  // ==========================================================
  // EFECTOS DE LA OPCIÓN B
  // ==========================================================

  for (const signalId of b.signalIds) {

    const signal =
      SIGNALS.find(
        item => item.id === signalId
      );

    if (!signal) {
      continue;
    }

    for (const [area, weight] of Object.entries(
      signal.areaEffects
    ) as [VocationalArea, number][]) {

      weightsB.set(
        area,
        (weightsB.get(area) ?? 0) + weight
      );
    }
  }


  // ==========================================================
  // ÁREAS PRESENTES EN CUALQUIERA DE LAS DOS
  // ==========================================================

  const allAreas =
    new Set<VocationalArea>([
      ...weightsA.keys(),
      ...weightsB.keys(),
    ]);


  // ==========================================================
  // CALCULAR SOLAPAMIENTO
  // ==========================================================

  let overlap = 0;

  for (const area of allAreas) {

    const weightA =
      weightsA.get(area) ?? 0;

    const weightB =
      weightsB.get(area) ?? 0;

    overlap +=
      Math.min(
        weightA,
        weightB
      );
  }


  return overlap;
}


function selectExplorationOptions(
  question: Question,
  state: ProfileState,
  count = 4
): { options: string[]; indices: number[] } {

  const allOptions =
    question.options ?? [];

  if (allOptions.length <= count) {
    return {
      options: [...allOptions],
      indices: allOptions.map((_, index) => index),
    };
  }

  const scoredOptions =
    allOptions.map(
      (_, index) =>
        scoreExplorationOption(
          question,
          index,
          state
        )
    );

  const competitiveAreas = getCompetitiveAreas(state, 3);
  const anchoredOptions = scoredOptions.filter(option =>
    isAnchoredInCompetitiveArea(question, option.index, competitiveAreas)
  );
  // Sólo recurrimos a señales secundarias si el banco no puede completar las
  // alternativas necesarias con las áreas que realmente están compitiendo.
  const eligibleOptions = anchoredOptions.length >= count
    ? anchoredOptions
    : scoredOptions;

  console.log("🎯 FILTRO DE RELEVANCIA DE OPCIONES", {
    competitiveAreas,
    keptIndices: eligibleOptions.map(option => option.index),
    excludedIndices: scoredOptions
      .filter(option => !eligibleOptions.includes(option))
      .map(option => option.index),
    usedSecondaryFallback: anchoredOptions.length < count,
  });

  console.log(
    "🎯 SCORE DE OPCIONES DE EXPLORACIÓN"
  );

  console.table(
    scoredOptions
      .sort(
        (a, b) =>
          b.score - a.score
      )
      .map(
        (item, index) => ({
          position: index + 1,
          index: item.index,
          option: item.option,
          score:
            Number(
              item.score.toFixed(3)
            ),
          relevance:
            Number(
              item.relevance.toFixed(3)
            ),
          uncertainty:
            Number(
              item.uncertainty.toFixed(3)
            ),
          discrimination:
            Number(
              item.discrimination.toFixed(3)
            ),
        })
      )
  );

  const selected =
    selectDiverseOptions(
      question,
      eligibleOptions,
      count
    );

  console.log(
    "🎯 OPCIONES FINALES SELECCIONADAS"
  );

  console.table(
    selected.map(
      (item, index) => ({
        position: index + 1,
        index: item.index,
        option: item.option,
        score:
          Number(
            item.score.toFixed(3)
          ),
      })
    )
  );

  return {
    options: selected.map(item => item.option),
    indices: selected.map(item => item.index),
  };
}


function selectDiverseOptions(
  question: Question,
  candidates: ExplorationOptionScore[],
  count: number
): ExplorationOptionScore[] {

  const interpretations =
    getExplorationInterpretations(
      question
    );

  const remaining =
    [...candidates];

  const selected:
    ExplorationOptionScore[] = [];


  while (
    selected.length < count &&
    remaining.length > 0
  ) {

    let bestIndex = 0;
    let bestScore = -Infinity;


    for (
      let i = 0;
      i < remaining.length;
      i++
    ) {

      const candidate =
        remaining[i];

      let redundancy = 0;


      for (
        const previous
        of selected
      ) {

        const candidateInterpretation =
          interpretations[
            candidate.index
          ];

        const previousInterpretation =
          interpretations[
            previous.index
          ];

        if (
          !candidateInterpretation ||
          !previousInterpretation
        ) {
          continue;
        }

        redundancy +=
          calculateOptionOverlap(
            candidateInterpretation,
            previousInterpretation
          );
      }


      const diversityScore =
        candidate.score -
        redundancy * 2;


      if (
        diversityScore > bestScore
      ) {

        bestScore =
          diversityScore;

        bestIndex = i;
      }
    }


    const winner =
      remaining.splice(
        bestIndex,
        1
      )[0];

    selected.push({
      ...winner,
      redundancy:
        winner.redundancy
    });
  }


  return selected;
}
// ============================================================
// CONFIGURACIÓN DE EXPLORACIÓN ADAPTATIVA
// ============================================================

// Mínimo de preguntas antes de poder terminar Exploración.
// Evita que el motor termine después de 1 o 2 preguntas.
const MIN_EXPLORATION_QUESTIONS = 2;

// Máximo de seguridad.
// Si después de este número todavía existe incertidumbre,
// terminamos Exploración para evitar un ciclo infinito.
const MAX_EXPLORATION_QUESTIONS = 7;

const MIN_BASE_QUESTIONS = 3;

const BASE_CONFIDENCE_THRESHOLD = 0.65;
const BASE_COVERAGE_THRESHOLD = 0.40;
const BASE_DISCRIMINATION_THRESHOLD = 0.50;
const BASE_RELATIVE_GAP_THRESHOLD = 0.20;


export function shouldEndBase(
  state: ProfileState
): boolean {

  // ==========================================================
  // 1. CANTIDAD DE PREGUNTAS BASE RESPONDIDAS
  // ==========================================================

  const baseAnsweredCount =
    BASE_QUESTIONS.filter(question =>
      state.answeredQuestionIds.includes(
        question.id
      )
    ).length;


  // ==========================================================
  // 2. MÍNIMO DE SEGURIDAD
  // ==========================================================

  if (
    baseAnsweredCount <
    MIN_BASE_QUESTIONS
  ) {

    return false;
  }


  // ==========================================================
  // 3. RANKING DE ÁREAS
  // ==========================================================

  const rankedAreas =
    Object.values(state.areas)
      .sort(
        (a, b) =>
          b.score - a.score
      );


  if (
    rankedAreas.length < 2
  ) {

    return false;
  }


  const winner =
    rankedAreas[0];

  const runnerUp =
    rankedAreas[1];


  // ==========================================================
  // 4. GAP RELATIVO
  // ==========================================================

  const denominator =
    Math.max(
      Math.abs(winner.score),
      0.0001
    );

  const relativeGap =
    (
      winner.score -
      runnerUp.score
    ) /
    denominator;


  // ==========================================================
  // 5. CONFIANZA
  // ==========================================================

  const confidenceEnough =
    winner.confidence >=
    BASE_CONFIDENCE_THRESHOLD;


  // ==========================================================
  // 6. COBERTURA
  // ==========================================================

  const dimensions =
    Object.values(
      state.dimensions
    );

  const dimensionsWithEvidence =
    dimensions.filter(
      dimension =>
        dimension.evidenceCount > 0
    ).length;

  const coverage =
    dimensions.length > 0
      ? dimensionsWithEvidence /
        dimensions.length
      : 0;

  const coverageEnough =
    coverage >=
    BASE_COVERAGE_THRESHOLD;


  // ==========================================================
  // 7. DISCRIMINACIÓN
  // ==========================================================

  const discriminationEnough =
    winner.discrimination >=
    BASE_DISCRIMINATION_THRESHOLD;


  // ==========================================================
  // 8. SEPARACIÓN DEL GANADOR
  // ==========================================================

  const winnerSeparated =
    relativeGap >=
    BASE_RELATIVE_GAP_THRESHOLD;


    // ============================================================
  // 9. DECISIÓN
  // ============================================================

  const shouldFinish =
    confidenceEnough &&
    coverageEnough &&
    discriminationEnough &&
    winnerSeparated;

  console.log(
    "🎯 DECISIÓN ADAPTATIVA BASE",
    {
      baseAnsweredCount,

      winner:
        winner.area,

      winnerScore:
        Number(
          winner.score.toFixed(3)
        ),

      runnerUp:
        runnerUp.area,

      runnerUpScore:
        Number(
          runnerUp.score.toFixed(3)
        ),

      winnerConfidence:
        Number(
          winner.confidence.toFixed(3)
        ),

      coverage:
        Number(
          coverage.toFixed(3)
        ),

      discrimination:
        Number(
          winner.discrimination.toFixed(3)
        ),

      relativeGap:
        Number(
          relativeGap.toFixed(3)
        ),

      confidenceEnough,
      coverageEnough,
      discriminationEnough,
      winnerSeparated,

      shouldFinish,
    }
  );

  return shouldFinish;
}
// ============================================================
// DECISIÓN DE FINALIZACIÓN DE EXPLORACIÓN
// ============================================================

export function shouldEndExploration(
  state: ProfileState
): boolean {

  // ============================================================
  // 1. PREGUNTAS DE EXPLORACIÓN RESPONDIDAS
  // ============================================================

  const explorationAnsweredCount =
    state.answers.filter(answer =>
      EXPLORATION_QUESTIONS.some(
        question =>
          question.id === answer.questionId
      )
    ).length;


  // ============================================================
  // 2. MÍNIMO
  // ============================================================

  if (
    explorationAnsweredCount <
    MIN_EXPLORATION_QUESTIONS
  ) {

    console.log(
      "🟡 EXPLORACIÓN CONTINÚA — MÍNIMO NO ALCANZADO",
      {
        explorationAnsweredCount,
        minimum:
          MIN_EXPLORATION_QUESTIONS
      }
    );

    return false;
  }

  return !getExplorationInformation(state).hasInformativeQuestion;



  // ============================================================
  // 3. MÁXIMO DE SEGURIDAD
  // ============================================================

  if (
    explorationAnsweredCount >=
    MAX_EXPLORATION_QUESTIONS
  ) {

    console.log(
      "🛑 EXPLORACIÓN TERMINADA — MÁXIMO ALCANZADO"
    );

    return true;
  }


  // ============================================================
  // 4. RANKING ACTUAL
  // ============================================================

  const rankedAreas =
    Object.entries(state.areas)
      .map(
        ([area, data]) => ({
          area:
            area as VocationalArea,

          score:
            data.score ?? 0,

          confidence:
            data.confidence ?? 0,
        })
      )
      .sort(
        (a, b) =>
          b.score - a.score
      );


  if (
    rankedAreas.length < 2
  ) {
    return false;
  }


  // ============================================================
  // 5. GANADOR / RUNNER-UP
  // ============================================================

  const winner =
    rankedAreas[0];

  const runnerUp =
    rankedAreas[1];


  // ============================================================
  // 6. GAP RELATIVO
  // ============================================================

  const denominator =
    Math.max(
      Math.abs(winner.score),
      0.0001
    );

  const relativeGap =
    (
      winner.score -
      runnerUp.score
    ) /
    denominator;


  // ============================================================
  // 7. CONFIANZA
  // ============================================================

  const winnerIsConfident =
    winner.confidence >= 0.65;


  // ============================================================
  // 8. SEPARACIÓN
  // ============================================================

  const winnerIsSeparated =
    relativeGap >= 0.15;


  // ============================================================
  // 9. PREGUNTAS RESTANTES
  // ============================================================

  const answeredIds =
    new Set(
      state.answeredQuestionIds
    );

  const remainingQuestions =
    EXPLORATION_QUESTIONS.filter(
      question =>
        !answeredIds.has(
          question.id
        )
    );


  // ============================================================
  // 10. SI NO QUEDAN PREGUNTAS
  // ============================================================

  if (
    remainingQuestions.length === 0
  ) {

    console.log(
      "🛑 EXPLORACIÓN TERMINADA — NO HAY PREGUNTAS RESTANTES"
    );

    return true;
  }


  // ============================================================
  // 11. VALOR DE LAS PREGUNTAS RESTANTES
  // ============================================================

  const questionValues =
    remainingQuestions.map(
      (question: Question) => ({
        question,

        value:
          calculateQuestionValue(
            question,
            state
          ),
      })
    );


  const bestNextQuestion =
    questionValues.reduce(
      (best, current) =>
        current.value > best.value
          ? current
          : best
    );


  const bestNextValue =
    bestNextQuestion.value;


  // ============================================================
  // 12. UTILIDAD MARGINAL
  // ============================================================

  /*
   * calculateQuestionValue() mide la utilidad general
   * de una pregunta.
   *
   * No debemos usar un umbral absoluto como ">= 6"
   * porque sus valores pueden superar fácilmente ese número.
   *
   * En cambio, primero preguntamos:
   *
   * ¿el perfil actual ya está suficientemente estabilizado?
   *
   * Si lo está, terminamos.
   *
   * Si todavía existe incertidumbre o poca separación,
   * seguimos explorando.
   */

  const decisionStillUncertain =
    !winnerIsConfident ||
    !winnerIsSeparated;


  // ============================================================
  // 13. DECISIÓN FINAL
  // ============================================================

  const shouldFinish =
    !decisionStillUncertain;


  // ============================================================
  // 14. DEBUG
  // ============================================================

  console.log(
    "🎯 DECISIÓN INTELIGENTE DE EXPLORACIÓN",
    {

      explorationAnsweredCount,

      remainingQuestions:
        remainingQuestions.length,

      winner:
        winner.area,

      winnerScore:
        Number(
          winner.score.toFixed(3)
        ),

      runnerUp:
        runnerUp.area,

      runnerUpScore:
        Number(
          runnerUp.score.toFixed(3)
        ),

      relativeGap:
        Number(
          relativeGap.toFixed(3)
        ),

      winnerConfidence:
        Number(
          winner.confidence.toFixed(3)
        ),

      winnerIsConfident,

      winnerIsSeparated,

      bestNextQuestion:
        bestNextQuestion.question.id,

      bestNextValue:
        Number(
          bestNextValue.toFixed(3)
        ),

      decisionStillUncertain,

      shouldFinish,
    }
  );


  return shouldFinish;
}
