import {
  ProfileState,
  VocationalArea,
  Dimension,
} from "../types";

import { SIGNALS } from "../signals";


import { interpretAnswer } from "../interpretations/interpretations";
import { addSignalEvidence } from "./evidence";

export interface VocationalResult {
  area: VocationalArea;
  score: number;
  confidence: number;
  dimensions: Partial<Record<Dimension, number>>;
}


export function calculateResults(
  state: ProfileState
): VocationalResult[] {

  return Object.values(state.areas)
    .sort((a, b) => b.score - a.score)
    .map((area) => ({
      area: area.area,
      score: area.score,
      confidence: area.confidence,
      dimensions: area.dimensions,
    }));
}



// ============================================================
// PROCESAR RESPUESTA
// ============================================================

export function processAnswer(
  state: ProfileState,
  questionId: string,
  answerIndex: number
): ProfileState {

  let nextState = structuredClone(state);

  // ----------------------------------------------------------
  // 1. INTERPRETAR RESPUESTA
  // ----------------------------------------------------------

  const interpretation = interpretAnswer(
    questionId,
    answerIndex
  );

  // ----------------------------------------------------------
  // 2. SI NO EXISTE INTERPRETACIÓN
  // ----------------------------------------------------------

  if (!interpretation) {
    return nextState;
  }

  // La fuerza por defecto es 1.
  const strength =
    interpretation.strength ?? 1;

  // ----------------------------------------------------------
  // 3. PROCESAR TODAS LAS SEÑALES
  // ----------------------------------------------------------

  for (const signalId of interpretation.signalIds) {

    // --------------------------------------------------------
    // SCORE
    // --------------------------------------------------------

    nextState = applySignalScore(
      nextState,
      signalId,
      strength,
      "positive"
    );

    // --------------------------------------------------------
    // EVIDENCIA
    // --------------------------------------------------------

    nextState = addSignalEvidence(
      nextState,
      questionId,
      answerIndex,
      signalId,
      "positive",
      strength
    );
  }

  // ----------------------------------------------------------
  // 4. RECALCULAR CONFIDENCE
  // ----------------------------------------------------------

  nextState =
    recalculateAllConfidence(nextState);

  return nextState;
}
// ============================================================
// RECALCULAR TODA LA CONFIANZA
// ============================================================

function recalculateAllConfidence(
  state: ProfileState
): ProfileState {

  const nextState =
    structuredClone(state);


  // ----------------------------------------------------------
  // DIMENSIONES
  // ----------------------------------------------------------

  for (const dimensionId of Object.keys(
    nextState.dimensions
  ) as Array<keyof ProfileState["dimensions"]>) {

    nextState.dimensions[
      dimensionId
    ].confidence =
      calculateConfidence(
        nextState,
        dimensionId
      );
  }


  // ----------------------------------------------------------
  // ÁREAS
  // ----------------------------------------------------------

  for (const areaId of Object.keys(
    nextState.areas
  ) as VocationalArea[]) {

    nextState.areas[
      areaId
    ].confidence =
      calculateAreaConfidence(
        nextState,
        areaId
      );
  }


  return nextState;
}



// ============================================================
// ACTUALIZAR SCORE
// ============================================================

export function applySignalScore(
  state: ProfileState,
  signalId: string,
  strength: number,
  direction: "positive" | "negative" | "neutral"
): ProfileState {

  const nextState = structuredClone(state);

  const signal = SIGNALS.find(
    (item) => item.id === signalId
  );

  if (!signal) {
    return nextState;
  }

  // ----------------------------------------------------------
  // DIRECCIÓN DE LA EVIDENCIA
  // ----------------------------------------------------------

  let multiplier = 0;

  if (direction === "positive") {
    multiplier = 1;
  }

  if (direction === "negative") {
    multiplier = -1;
  }

  if (direction === "neutral") {
    multiplier = 0;
  }

  const signalScore =
    strength * multiplier;


  // ----------------------------------------------------------
  // ACTUALIZAR DIMENSIÓN
  // ----------------------------------------------------------

  const dimension =
    nextState.dimensions[signal.dimension];

  if (dimension) {

    dimension.score += signalScore;

    dimension.confidence =
      calculateConfidence(
        nextState,
        signal.dimension
      );
  }


  // ----------------------------------------------------------
  // ACTUALIZAR ÁREAS
  // ----------------------------------------------------------

  for (const [areaId, weight] of Object.entries(
    signal.areaEffects ?? {}
  )) {

    if (weight === undefined) {
      continue;
    }

    const area =
      nextState.areas[
        areaId as VocationalArea
      ];

    if (!area) {
      continue;
    }

    area.score +=
      weight * signalScore;

    area.confidence =
      calculateAreaConfidence(
        nextState,
        areaId as VocationalArea
      );
  }


  return nextState;
}


// ============================================================
// CONFIDENCE DE DIMENSIÓN
// ============================================================

export function calculateConfidence(
  state: ProfileState,
  dimensionName: keyof ProfileState["dimensions"]
): number {

  const evidence =
    state.evidence.filter(
      (item) =>
        item.dimension === dimensionName
    );

  if (evidence.length === 0) {
    return 0;
  }

  // Cantidad de preguntas diferentes
  const uniqueQuestions =
    new Set(
      evidence.map(
        (item) => item.questionId
      )
    ).size;

  // Máximo de confianza alcanzable
  // mediante preguntas diferentes.
  const questionFactor =
    Math.min(
      uniqueQuestions / 4,
      1
    );

  // Cantidad de evidencias
  const evidenceFactor =
    Math.min(
      evidence.length / 6,
      1
    );

  return Math.min(
    questionFactor * 0.6 +
    evidenceFactor * 0.4,
    1
  );
}


// ============================================================
// CONFIDENCE DE ÁREA
// ============================================================

export function calculateAreaConfidence(
  state: ProfileState,
  areaId: VocationalArea
): number {

  const evidence =
    state.evidence.filter(
      (item) =>
        item.area === areaId
    );

  if (evidence.length === 0) {
    return 0;
  }

  const uniqueQuestions =
    new Set(
      evidence.map(
        (item) => item.questionId
      )
    ).size;

  const questionFactor =
    Math.min(
      uniqueQuestions / 4,
      1
    );

  const evidenceFactor =
    Math.min(
      evidence.length / 5,
      1
    );

  return Math.min(
    questionFactor * 0.6 +
    evidenceFactor * 0.4,
    1
  );
}