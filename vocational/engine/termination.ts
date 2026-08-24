// src/vocational/engine/termination.ts

import {
  ProfileState,
  VocationalArea,
  Dimension,
} from "../types";


// ============================================================
// CONFIGURACIÓN
// ============================================================

const TERMINATION_CONFIG = {

  // Confianza mínima de la candidata principal
  minWinnerConfidence: 0.75,

  // Diferencia mínima entre primera y segunda área
  minScoreGap: 0.50,

  // Número mínimo de dimensiones con evidencia
  minSupportedDimensions: 3,

  // Confianza mínima de una dimensión para considerarla
  // suficientemente conocida
  minDimensionConfidence: 0.50,

  // Máximo absoluto de preguntas
  maxQuestions: 30,

};


// ============================================================
// RESULTADO
// ============================================================

export type TerminationReason =
  | "winner_found"
  | "maximum_questions"
  | "insufficient_evidence"
  | "still_competing"
  | "continue";


export interface TerminationResult {

  shouldTerminate: boolean;

  reason: TerminationReason;

  winner?: VocationalArea;

  runnerUp?: VocationalArea;

  scoreGap: number;

  winnerConfidence: number;

  supportedDimensions: Dimension[];

  uncertainDimensions: Dimension[];

}


// ============================================================
// OBTENER RANKING
// ============================================================

function getRankedAreas(
  state: ProfileState
): Array<{
  area: VocationalArea;
  score: number;
  confidence: number;
}> {

  return (
    Object.values(state.areas)
      .sort((a, b) => b.score - a.score)
      .map(area => ({
        area: area.area,
        score: area.score,
        confidence: area.confidence,
      }))
  );
}


// ============================================================
// DIMENSIONES CON EVIDENCIA
// ============================================================

function getSupportedDimensions(
  state: ProfileState
): Dimension[] {

  return (
    Object.entries(state.dimensions) as [
      Dimension,
      ProfileState["dimensions"][Dimension]
    ][]
  )
    .filter(
      ([, dimensionState]) =>
        dimensionState.evidenceCount > 0 &&
        dimensionState.confidence >=
          TERMINATION_CONFIG.minDimensionConfidence
    )
    .map(([dimension]) => dimension);
}


// ============================================================
// DIMENSIONES INCIERTAS
// ============================================================

function getUncertainDimensions(
  state: ProfileState
): Dimension[] {

  return (
    Object.entries(state.dimensions) as [
      Dimension,
      ProfileState["dimensions"][Dimension]
    ][]
  )
    .filter(
      ([, dimensionState]) =>
        dimensionState.confidence <
        TERMINATION_CONFIG.minDimensionConfidence
    )
    .map(([dimension]) => dimension);
}


// ============================================================
// EVALUAR TERMINACIÓN
// ============================================================

export function evaluateTermination(
  state: ProfileState
): TerminationResult {

  const rankedAreas = getRankedAreas(state);

  const winner = rankedAreas[0];
  const runnerUp = rankedAreas[1];

  const supportedDimensions =
    getSupportedDimensions(state);

  const uncertainDimensions =
    getUncertainDimensions(state);

  // ----------------------------------------------------------
  // Seguridad
  // ----------------------------------------------------------

  if (!winner) {

    return {
      shouldTerminate: false,
      reason: "insufficient_evidence",
      scoreGap: 0,
      winnerConfidence: 0,
      supportedDimensions,
      uncertainDimensions,
    };
  }


  const scoreGap =
    runnerUp
      ? winner.score - runnerUp.score
      : winner.score;


  // ----------------------------------------------------------
  // 1. Límite absoluto de preguntas
  // ----------------------------------------------------------

  if (
    state.questionCount >=
    TERMINATION_CONFIG.maxQuestions
  ) {

    return {
      shouldTerminate: true,
      reason: "maximum_questions",

      winner: winner.area,
      runnerUp: runnerUp?.area,

      scoreGap,
      winnerConfidence: winner.confidence,

      supportedDimensions,
      uncertainDimensions,
    };
  }


  // ----------------------------------------------------------
  // 2. Confianza de la candidata
  // ----------------------------------------------------------

  const hasEnoughConfidence =
    winner.confidence >=
    TERMINATION_CONFIG.minWinnerConfidence;


  // ----------------------------------------------------------
  // 3. Diferenciación respecto a la segunda
  // ----------------------------------------------------------

  const hasEnoughSeparation =
    scoreGap >=
    TERMINATION_CONFIG.minScoreGap;


  // ----------------------------------------------------------
  // 4. Evidencia distribuida
  // ----------------------------------------------------------

  const hasEnoughEvidence =
    supportedDimensions.length >=
    TERMINATION_CONFIG.minSupportedDimensions;


  // ----------------------------------------------------------
  // 5. No debe existir demasiada incertidumbre
  // ----------------------------------------------------------

  const hasTooMuchUncertainty =
    uncertainDimensions.length >= 3;


  // ----------------------------------------------------------
  // DECISIÓN
  // ----------------------------------------------------------

  if (
    hasEnoughConfidence &&
    hasEnoughSeparation &&
    hasEnoughEvidence &&
    !hasTooMuchUncertainty
  ) {

    return {
      shouldTerminate: true,
      reason: "winner_found",

      winner: winner.area,
      runnerUp: runnerUp?.area,

      scoreGap,
      winnerConfidence: winner.confidence,

      supportedDimensions,
      uncertainDimensions,
    };
  }


  // ----------------------------------------------------------
  // Todavía existen áreas competidoras
  // ----------------------------------------------------------

  if (
    !hasEnoughSeparation ||
    !hasEnoughConfidence
  ) {

    return {
      shouldTerminate: false,
      reason: "still_competing",

      winner: winner.area,
      runnerUp: runnerUp?.area,

      scoreGap,
      winnerConfidence: winner.confidence,

      supportedDimensions,
      uncertainDimensions,
    };
  }


  // ----------------------------------------------------------
  // Falta evidencia
  // ----------------------------------------------------------

  if (
    !hasEnoughEvidence ||
    hasTooMuchUncertainty
  ) {

    return {
      shouldTerminate: false,
      reason: "insufficient_evidence",

      winner: winner.area,
      runnerUp: runnerUp?.area,

      scoreGap,
      winnerConfidence: winner.confidence,

      supportedDimensions,
      uncertainDimensions,
    };
  }


  return {
    shouldTerminate: false,
    reason: "continue",

    winner: winner.area,
    runnerUp: runnerUp?.area,

    scoreGap,
    winnerConfidence: winner.confidence,

    supportedDimensions,
    uncertainDimensions,
  };
}