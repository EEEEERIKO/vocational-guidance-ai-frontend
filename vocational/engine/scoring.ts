// src/vocational/engine/scoring.ts

import {
  ProfileState,
  VocationalArea,
  Dimension,
} from "../types";

import { SIGNALS } from "../signals";


// ============================================================
// RESULTADO VOCACIONAL
// ============================================================

export interface VocationalResult {

  area: VocationalArea;

  score: number;

  confidence: number;

  dimensions: Partial<
    Record<Dimension, number>
  >;

  positiveSupport?: number;
  negativeSupport?: number;
  eliminated?: boolean;
}


// ============================================================
// CALCULAR RESULTADOS FINALES
// ============================================================

export function calculateResults(
  state: ProfileState
): VocationalResult[] {

  return Object.values(state.areas)
    .sort(
      (a, b) =>
        b.score - a.score
    )
    .map((area) => ({
      area: area.area,

      score: area.score,

      confidence: area.confidence,

      dimensions: area.dimensions,
      positiveSupport: area.evidence
        .filter(evidence => evidence.direction === "positive")
        .reduce((sum, evidence) => sum + Math.abs(evidence.strength), 0),
      negativeSupport: area.evidence
        .filter(evidence => evidence.direction === "negative")
        .reduce((sum, evidence) => sum + Math.abs(evidence.strength), 0),
      eliminated: nextStateEliminated(state, area.area),
    }));
}

function nextStateEliminated(state: ProfileState, area: VocationalArea): boolean {
  return state.eliminatedCandidates?.includes(area) ?? false;
}


// ============================================================
// ACTUALIZAR SCORE A PARTIR DE UNA SEÑAL
// ============================================================

export function applySignalScore(
  state: ProfileState,
  signalId: string,
  strength: number,
  direction:
    | "positive"
    | "negative"
    | "neutral"
): ProfileState {

  const nextState =
    structuredClone(state);


  // ==========================================================
  // BUSCAR SEÑAL
  // ==========================================================

  const signal =
    SIGNALS.find(
      (item) =>
        item.id === signalId
    );

  if (!signal) {

    console.warn(
      "⚠️ Señal no encontrada:",
      signalId
    );

    return nextState;
  }


  // ==========================================================
  // DETERMINAR DIRECCIÓN
  // ==========================================================

  let multiplier = 0;

  switch (direction) {

    case "positive":
      multiplier = 1;
      break;

    case "negative":
      multiplier = -1;
      break;

    case "neutral":
      multiplier = 0;
      break;
  }


  // ==========================================================
  // SCORE REAL DE LA SEÑAL
  // ==========================================================

  const signalScore =
    strength * multiplier;


  console.group(
    `%c📡 SEÑAL — ${signal.id}`,
    "color:#22c55e;font-weight:bold"
  );

  console.log(
    "Dimensión:",
    signal.dimension
  );

  console.log(
    "Strength:",
    strength
  );

  console.log(
    "Dirección:",
    direction
  );

  console.log(
    "Signal score:",
    signalScore
  );


  // ==========================================================
  // ACTUALIZAR DIMENSIÓN
  // ==========================================================

  const dimension =
    nextState.dimensions[
      signal.dimension
    ];

  if (dimension) {

    const scoreBefore =
      dimension.score;

    dimension.score +=
      signalScore;

    console.log(
      "📊 DIMENSIÓN",
      {
        dimension:
          signal.dimension,

        before:
          scoreBefore,

        contribution:
          signalScore,

        after:
          dimension.score,
      }
    );
  }


  // ==========================================================
  // ACTUALIZAR ÁREAS
  // ==========================================================

  console.log(
    "🎯 EFECTOS SOBRE ÁREAS:"
  );


  for (
    const [
      areaId,
      weight
    ] of Object.entries(
      signal.areaEffects ?? {}
    )
  ) {

    if (
      weight === undefined
    ) {
      continue;
    }


    const area =
      nextState.areas[
        areaId as VocationalArea
      ];


    if (!area) {

      console.warn(
        "⚠️ Área no encontrada:",
        areaId
      );

      continue;
    }


    // --------------------------------------------------------
    // CÁLCULO
    // --------------------------------------------------------

    const scoreBefore =
      area.score;

    const contribution =
      weight * signalScore;


    // --------------------------------------------------------
    // ACTUALIZAR SCORE
    // --------------------------------------------------------

    area.score +=
      contribution;


    // --------------------------------------------------------
    // REGISTRAR CONTRIBUCIÓN POR DIMENSIÓN
    // --------------------------------------------------------

    const dimensionId =
      signal.dimension;

    area.dimensions[
      dimensionId
    ] =
      (
        area.dimensions[
          dimensionId
        ] ?? 0
      ) + contribution;


    console.log(
      `🎯 ${areaId}`,
      {
        weight,

        signalScore,

        contribution,

        before:
          scoreBefore,

        after:
          area.score,
      }
    );
  }


  console.groupEnd();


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
      item =>
        item.dimension === dimensionName
    );

  const uniqueQuestions =
    new Set(
      evidence.map(
        item => item.questionId
      )
    ).size;

  if (uniqueQuestions === 0) {
    return 0;
  }

  const questionFactor =
    Math.min(
      uniqueQuestions / 4,
      1
    );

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


  // ----------------------------------------------------------
  // SIN EVIDENCIA
  // ----------------------------------------------------------

  if (
    evidence.length === 0
  ) {
    return 0;
  }


  // ----------------------------------------------------------
  // PREGUNTAS DIFERENTES
  // ----------------------------------------------------------

  const uniqueQuestions =
    new Set(
      evidence.map(
        (item) =>
          item.questionId
      )
    ).size;


  // ----------------------------------------------------------
  // FACTOR POR PREGUNTAS
  // ----------------------------------------------------------

  const questionFactor =
    Math.min(
      uniqueQuestions / 4,
      1
    );


  // ----------------------------------------------------------
  // FACTOR POR EVIDENCIA
  // ----------------------------------------------------------

  const evidenceFactor =
    Math.min(
      evidence.length / 5,
      1
    );


  // ----------------------------------------------------------
  // CONFIANZA FINAL
  // ----------------------------------------------------------

  return Math.min(
    questionFactor * 0.6 +
    evidenceFactor * 0.4,
    1
  );
}
