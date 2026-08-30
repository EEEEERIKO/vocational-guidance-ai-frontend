// src/vocational/engine/termination.ts



import {
  SIGNALS,
  Signal
} from "../signals";

import {
  ProfileState,
  VocationalArea,
  Dimension,
  Question,
} from "../types";

import {
  EXPLORATION_QUESTIONS,
} from "../questions/exploration";

import {
  processAnswer,
} from "../interpretations/interpretations";

// ============================================================
// TERMINATION ANALYSIS
// ============================================================

import{
  getExplorationInterpretations,
} from "../engine/adaptative"

import {
  calculateConcentration,
  SelectionForConcentration,
} from "../scoring/concentration";

import {
  calculateCoherence,
  SelectionForCoherence,
} from "../scoring/coherence";

import {
  calculateDiscrimination,
  SelectionForDiscrimination,
} from "../scoring/discrimination";

import {
  calculateCoverage,
} from "../scoring/coverage";

import {
  calculateConfidence,
} from "../scoring/confidence";
import {
  getExplorationInformation,
  SIGNIFICANT_EXPLORATION_IMPACT,
} from "./explorationValue";


// ============================================================
// RESULTADO DEL ANÁLISIS
// ============================================================

export interface TerminationAnalysis {

  // ----------------------------------------------------------
  // Métricas de selección
  // ----------------------------------------------------------

  selectionStrength: number;

  concentration: number;

  coherence: number;

  discrimination: number;

  coverage: number;

  confidence: number;

  level: TerminationLevel;


  // ----------------------------------------------------------
  // Métricas de diferenciación
  // ----------------------------------------------------------

  relativeScoreGap: number;

  areaUncertainty: number;


  // ----------------------------------------------------------
  // Información del perfil
  // ----------------------------------------------------------

  winner?: VocationalArea;

  runnerUp?: VocationalArea;

  supportedDimensions: Dimension[];

  uncertainDimensions: Dimension[];
}




// ============================================================
// CONFIGURACIÓN
// ============================================================

const DIMENSIONS: Dimension[] = [

  "Intereses",
  "Habilidades",
  "Pensamiento",
  "Actividades",
  "Entorno",
  "Motivaciones",
  "Valores",

];


// ============================================================
// ANALIZAR TERMINACIÓN
// ============================================================

export function analyzeTermination(
  state: ProfileState
): TerminationAnalysis {

  // ==========================================================
  // 1. OBTENER ÁREAS ORDENADAS
  // ==========================================================

  const rankedAreas =
    Object.values(
      state.areas
    ).sort(
      (a, b) =>
        b.score - a.score
    );


  const winner =
    rankedAreas[0];

  const runnerUp =
    rankedAreas[1];


  // ==========================================================
  // 2. SEPARACIÓN RELATIVA
  // ==========================================================

  let relativeScoreGap = 0;

  if (winner) {

    const scoreGap =
      winner.score -
      (runnerUp?.score ?? 0);

    relativeScoreGap =
      scoreGap /
      Math.max(
        Math.abs(winner.score),
        1
      );
  }

  // ==========================================================
// 3. INCERTIDUMBRE ENTRE ÁREAS PRINCIPALES
// ==========================================================

let areaUncertainty = 0;

if (winner && runnerUp) {

  const totalTopScores =
    Math.max(
      winner.score + runnerUp.score,
      0
    );

  if (totalTopScores > 0) {

    areaUncertainty =
      1 -
      Math.abs(
        winner.score - runnerUp.score
      ) /
      totalTopScores;

  }
}


  // ==========================================================
  // 3. DIMENSIONES RESPALDADAS
  // ==========================================================

  const supportedDimensions =
    DIMENSIONS.filter(
      dimension =>
        state.dimensions[
          dimension
        ]?.evidenceCount > 0
    );


  // ==========================================================
  // 4. DIMENSIONES INCIERTAS
  // ==========================================================

  const uncertainDimensions =
    DIMENSIONS.filter(
      dimension =>
        !state.dimensions[
          dimension
        ] ||
        state.dimensions[
          dimension
        ].confidence < 0.5
    );


  // ==========================================================
  // 5. COBERTURA
  // ==========================================================

  const coverage =
    calculateCoverage(
      supportedDimensions
    );

  // ==========================================================
// 6. RECONSTRUIR SELECCIONES DESDE LA EVIDENCIA
// ==========================================================

const concentrationSelections:
  SelectionForConcentration[] = [];

const coherenceSelections:
  SelectionForCoherence[] = [];

const discriminationSelections:
  SelectionForDiscrimination[] = [];


// ----------------------------------------------------------
// Agrupar evidencia por pregunta
// ----------------------------------------------------------

const evidenceByQuestion =
  new Map<string, typeof state.evidence>();

for (const evidence of state.evidence) {

  const existing =
    evidenceByQuestion.get(
      evidence.questionId
    ) ?? [];

  existing.push(evidence);

  evidenceByQuestion.set(
    evidence.questionId,
    existing
  );
}


// ----------------------------------------------------------
// Reconstruir selecciones
// ----------------------------------------------------------

for (
  const [, evidences]
  of evidenceByQuestion
) {

  for (
    const evidence of evidences
  ) {

    const signal =
      SIGNALS.find(
        item =>
          item.id ===
          evidence.signalId
      );

    if (!signal) {
      continue;
    }

    const position =
      evidence.position ?? 0;


    // --------------------------------------------------------
    // ÁREA PRINCIPAL
    // --------------------------------------------------------

    const primaryArea =
      Object.entries(
        signal.areaEffects ?? {}
      )
        .sort(
          ([, a], [, b]) =>
            (b ?? 0) -
            (a ?? 0)
        )[0]?.[0] as
        | VocationalArea
        | undefined;


    if (!primaryArea) {
      continue;
    }


    // --------------------------------------------------------
    // CONCENTRATION
    // --------------------------------------------------------

    concentrationSelections.push({
      area:
        primaryArea,

      position,
    });


    // --------------------------------------------------------
    // COHERENCE
    // --------------------------------------------------------

    coherenceSelections.push({
      signal,

      position,
    });


    // --------------------------------------------------------
    // DISCRIMINATION
    // --------------------------------------------------------

    discriminationSelections.push({
      signal,
    });

  }
}

  // ==========================================================
  // 7. SELECTION STRENGTH
  // ==========================================================

  let selectionStrength = 0;

  for (
    const selection of coherenceSelections
  ) {

    const weight =
      selection.position === 0
        ? 1.0
        : selection.position === 1
          ? 0.7
          : selection.position === 2
            ? 0.4
            : 0;

    selectionStrength +=
      weight;
  }

  selectionStrength =
    Math.min(
      selectionStrength,
      1
    );

  // ==========================================================
  // 8. CONCENTRATION / COHERENCE / DISCRIMINACIÓN
  // ==========================================================

  const concentration =
    calculateConcentration(
      concentrationSelections
    );


  const coherence =
    calculateCoherence(
      coherenceSelections
    );


  const discrimination =
    calculateDiscrimination(
      discriminationSelections
    );


  // ==========================================================
  // 9. CONFIDENCE
  // ==========================================================

  const confidence =
    calculateConfidence({

      selectionStrength:
        Math.min(
          selectionStrength,
          1
        ),

      coherence,

      discrimination,

      concentration,

    });

    // ==========================================================
// 10. NIVEL DEL PERFIL
// ==========================================================

const isClear =
  coverage >=
    TERMINATION_CONFIG.clearCoverage &&

  confidence >=
    TERMINATION_CONFIG.clearConfidence &&

  coherence >=
    TERMINATION_CONFIG.clearCoherence &&

  discrimination >=
    TERMINATION_CONFIG.clearDiscrimination &&

  relativeScoreGap >=
    TERMINATION_CONFIG.clearRelativeScoreGap &&

  areaUncertainty <=
    TERMINATION_CONFIG.clearAreaUncertainty &&

  uncertainDimensions.length <=
    TERMINATION_CONFIG.maxUncertainDimensions;


const isSufficient =
  coverage >=
    TERMINATION_CONFIG.minCoverage &&

  confidence >=
    TERMINATION_CONFIG.minConfidence &&

  coherence >=
    TERMINATION_CONFIG.minCoherence &&

  discrimination >=
    TERMINATION_CONFIG.minDiscrimination &&

  relativeScoreGap >=
    TERMINATION_CONFIG.minRelativeScoreGap &&

  areaUncertainty <=
    TERMINATION_CONFIG.maxAreaUncertainty &&

  uncertainDimensions.length <=
    TERMINATION_CONFIG.maxUncertainDimensions;


const level: TerminationLevel =
  isClear
    ? "claro"
    : isSufficient
      ? "suficiente"
      : "ambiguo";


  // ==========================================================
  // 11. RESULTADO
  // ==========================================================

  return {
    level,

    selectionStrength,

    concentration,

    coherence,

    discrimination,

    coverage,

    confidence,

    relativeScoreGap,

    areaUncertainty,
    
    winner:
      winner?.area,

    runnerUp:
      runnerUp?.area,

    supportedDimensions,

    uncertainDimensions,

  };
}

// ============================================================
// CONFIGURACIÓN DE TERMINACIÓN
// ============================================================

const TERMINATION_CONFIG = {

  // ==========================================================
  // CALIDAD MÍNIMA DEL PERFIL
  // ==========================================================

  // Cobertura mínima de las 7 dimensiones.
  //
  // No representa "cantidad de preguntas".
  // Representa qué proporción del perfil ya tiene evidencia.
  //
  // 4 / 7 ≈ 0.571
  // 5 / 7 ≈ 0.714
  // 6 / 7 ≈ 0.857
  // 7 / 7 = 1.0

  minCoverage: 4 / 7,


  // ==========================================================
  // CALIDAD DE LA EVIDENCIA
  // ==========================================================

  // Confianza global mínima para considerar que
  // el perfil está suficientemente respaldado.

  minConfidence: 0.70,


  // Qué tan relacionadas/coherentes son las elecciones.

  minCoherence: 0.50,


  // Qué tan bien las elecciones permiten diferenciar
  // unas áreas de otras.

  minDiscrimination: 0.50,


  // ==========================================================
  // SEPARACIÓN DEL GANADOR
  // ==========================================================

  // Diferencia RELATIVA entre el área ganadora
  // y la segunda candidata.
  //
  // Evita depender de un valor absoluto como 0.50.

  minRelativeScoreGap: 0.15,

  maxAreaUncertainty: 0.40,

  // ==========================================================
  // NIVELES DE TERMINACIÓN
  // ==========================================================

  clearConfidence: 0.85,

  clearCoverage: 5 / 7,

  clearCoherence: 0.70,

  clearDiscrimination: 0.70,

  clearRelativeScoreGap: 0.30,

  clearAreaUncertainty: 0.25,


  // ==========================================================
  // INCERTIDUMBRE
  // ==========================================================

  // Máximo número de dimensiones consideradas
  // insuficientemente respaldadas antes de impedir
  // una terminación normal.

  maxUncertainDimensions: 2,


  // ==========================================================
  // SEGURIDAD DEL MOTOR
  // ==========================================================

  // Este NO es un criterio vocacional.
  //
  // Es únicamente un límite de seguridad para evitar
  // un ciclo infinito si el motor no consigue resolver
  // el perfil.

  maxQuestionsSafetyLimit: 50,

  significantClassificationImpact: SIGNIFICANT_EXPLORATION_IMPACT,

};


// ============================================================
// RESULTADO
// ============================================================

export type TerminationReason =
  | "winner_found"
  | "maximum_questions"
  | "insufficient_evidence"
  | "still_competing"
  | "no_informative_exploration"
  | "minimum_exploration"
  | "continue";

  export type TerminationLevel =
  | "claro"
  | "suficiente"
  | "ambiguo";


export interface TerminationResult {

  shouldTerminate: boolean;

  reason: TerminationReason;

  winner?: VocationalArea;

  runnerUp?: VocationalArea;

  relativeScoreGap: number;

  areaUncertainty: number;

  level: TerminationLevel;
  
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
  evidence: number;
}> {

  return Object.values(state.areas)
    .map(area => ({
      area: area.area,
      score: area.score ?? 0,
      confidence: area.confidence ?? 0,
      evidence: area.evidence?.length ?? 0,
    }))
    .sort(
      (a, b) =>
        b.score - a.score
    );
}

// ============================================================
// IMPACTO ESPERADO DE UNA PREGUNTA EXPLORATORIA
// ============================================================

function calculateQuestionExpectedImpact(
  state: ProfileState,
  question: Question
): number {

  const currentRanking =
    getRankedAreas(state);

  if (currentRanking.length < 2) {
    return 1;
  }

  const currentWinner =
    currentRanking[0].area;

  const currentRunnerUp =
    currentRanking[1].area;

  const currentWinnerScore =
    currentRanking[0].score;

  const currentRunnerUpScore =
    currentRanking[1].score;

  const currentGap =
    currentWinnerScore -
    currentRunnerUpScore;

  const denominator =
    Math.max(
      Math.abs(currentWinnerScore),
      0.0001
    );

  const currentRelativeGap =
    currentGap /
    denominator;


  // ==========================================================
  // OBTENER INTERPRETACIONES
  // ==========================================================

  const interpretations =
    getExplorationInterpretations(
      question
    );

  if (
    interpretations.length === 0
  ) {
    return 0;
  }


  // ==========================================================
  // SIMULAR CADA POSIBLE RESPUESTA
  // ==========================================================

  let maximumImpact = 0;

  for (
    let position = 0;
    position < interpretations.length;
    position++
  ) {

    const interpretation =
      interpretations[position];

    const simulatedState =
      structuredClone(state);


    // ========================================================
    // APLICAR SEÑALES DE LA RESPUESTA
    // ========================================================

    const signals: Signal[] =
    interpretation.signalIds
      .map((signalId: string) =>
        SIGNALS.find(
          signal => signal.id === signalId
        )
      )
      .filter(
        (signal): signal is Signal =>
          signal !== undefined
      );


    if (
      signals.length === 0
    ) {
      continue;
    }


    // ========================================================
    // PESO DE LA POSICIÓN
    // ========================================================

    const selectionStrength =
      position === 0
        ? 1.0
        : position === 1
          ? 0.7
          : position === 2
            ? 0.4
            : 0;


    // ========================================================
    // SIMULAR SCORES
    // ========================================================

    for (
      const signal of signals
    ) {

      for (
        const [
          areaId,
          weight
        ]
        of Object.entries(
          signal.areaEffects ?? {}
        )
      ) {

        const area =
          areaId as VocationalArea;

        if (
          simulatedState.areas[area]
        ) {

          simulatedState
            .areas[area]
            .score +=
              (weight ?? 0) *
              selectionStrength;
        }
      }
    }


    // ========================================================
    // RANKING SIMULADO
    // ========================================================

    const simulatedRanking =
      getRankedAreas(
        simulatedState
      );

    if (
      simulatedRanking.length < 2
    ) {
      continue;
    }


    const simulatedWinner =
      simulatedRanking[0].area;

    const simulatedWinnerScore =
      simulatedRanking[0].score;

    const simulatedRunnerUpScore =
      simulatedRanking[1].score;


    const simulatedGap =
      simulatedWinnerScore -
      simulatedRunnerUpScore;

    const simulatedDenominator =
      Math.max(
        Math.abs(
          simulatedWinnerScore
        ),
        0.0001
      );

    const simulatedRelativeGap =
      simulatedGap /
      simulatedDenominator;


    // ========================================================
    // IMPACTO SOBRE EL GANADOR
    // ========================================================

    let impact = 0;


    // --------------------------------------------------------
    // CAMBIO DE GANADOR
    // --------------------------------------------------------

    if (
      simulatedWinner !==
      currentWinner
    ) {

      impact += 1.0;
    }


    // --------------------------------------------------------
    // CAMBIO DE RUNNER-UP
    // --------------------------------------------------------

    if (
      simulatedRanking[1].area !==
      currentRunnerUp
    ) {

      impact += 0.30;
    }


    // --------------------------------------------------------
    // CAMBIO EN LA SEPARACIÓN
    // --------------------------------------------------------

    const gapChange =
      Math.abs(
        simulatedRelativeGap -
        currentRelativeGap
      );

    impact +=
      Math.min(
        gapChange,
        1
      );


    // --------------------------------------------------------
    // CAMBIO DIRECTO DEL GAP
    // --------------------------------------------------------

    const scoreScale =
      Math.max(
        Math.abs(
          currentWinnerScore
        ),
        1
      );

    const normalizedScoreChange =
      Math.abs(
        simulatedGap -
        currentGap
      ) /
      scoreScale;

    impact +=
      Math.min(
        normalizedScoreChange,
        1
      );


    maximumImpact =
      Math.max(
        maximumImpact,
        impact
      );
  }


  return Math.min(
    maximumImpact,
    1
  );
}



// ============================================================
// EVALUAR TERMINACIÓN
// ============================================================

export function evaluateTermination(
  state: ProfileState
): TerminationResult {

  // ==========================================================
  // 1. ANALIZAR PERFIL
  // ==========================================================

  const analysis =
    analyzeTermination(state);
  
   console.group("🧠 TERMINATION ANALYSIS");

console.table({
  level: analysis.level,
  winner: analysis.winner,
  runnerUp: analysis.runnerUp,
  confidence: analysis.confidence,
  coverage: analysis.coverage,
  coherence: analysis.coherence,
  discrimination: analysis.discrimination,
  relativeGap: analysis.relativeScoreGap,
  uncertainty: analysis.areaUncertainty,
});

console.groupEnd();


  // ==========================================================
  // 2. SEGURIDAD
  // ==========================================================

  if (!analysis.winner) {

    return {
      shouldTerminate: false,
      
      level: "ambiguo",

      reason:
        "insufficient_evidence",

      relativeScoreGap:
        analysis.relativeScoreGap,

      areaUncertainty:
  analysis.areaUncertainty,

      winnerConfidence:
        analysis.confidence,

      supportedDimensions:
        analysis.supportedDimensions,

      uncertainDimensions:
        analysis.uncertainDimensions,
    };
  }


  // ==========================================================
  // 3. LÍMITE DE SEGURIDAD
  // ==========================================================

  if (
    state.questionCount >=
    TERMINATION_CONFIG.maxQuestionsSafetyLimit
  ) {

    return {
      shouldTerminate: true,

      level: "ambiguo",

      reason:
        "maximum_questions",

      winner:
        analysis.winner,

      runnerUp:
        analysis.runnerUp,

      relativeScoreGap:
        analysis.relativeScoreGap,

      areaUncertainty:
  analysis.areaUncertainty,

      winnerConfidence:
        analysis.confidence,

      supportedDimensions:
        analysis.supportedDimensions,

      uncertainDimensions:
        analysis.uncertainDimensions,
    };
  }

  // ==========================================================
// VALOR INFORMATIVO RESTANTE
// ==========================================================

const explorationValue = getExplorationInformation(state);

if (explorationValue.answeredCount < 2) {
  return {
    shouldTerminate: false,
    level: "ambiguo",
    reason: "minimum_exploration",
    winner: analysis.winner,
    runnerUp: analysis.runnerUp,
    relativeScoreGap: analysis.relativeScoreGap,
    areaUncertainty: analysis.areaUncertainty,
    winnerConfidence: analysis.confidence,
    supportedDimensions: analysis.supportedDimensions,
    uncertainDimensions: analysis.uncertainDimensions,
  };
}


// ==========================================================
// SI TODAVÍA EXISTE UNA PREGUNTA QUE PUEDE
// CAMBIAR SIGNIFICATIVAMENTE LA CLASIFICACIÓN,
// NO TERMINAMOS EXPLORACIÓN.
// ==========================================================

if (
  explorationValue.hasInformativeQuestion
) {

  return {
    shouldTerminate: false,

    level: "ambiguo",

    reason: "still_competing",

    winner:
      analysis.winner,

    runnerUp:
      analysis.runnerUp,

    relativeScoreGap:
      analysis.relativeScoreGap,

    areaUncertainty:
      analysis.areaUncertainty,

    winnerConfidence:
      analysis.confidence,

    supportedDimensions:
      analysis.supportedDimensions,

    uncertainDimensions:
      analysis.uncertainDimensions,
  };
}

// La ambigüedad describe el perfil, pero no puede invalidar la
// conclusión de que ninguna pregunta restante aporta valor.
if (!explorationValue.hasInformativeQuestion) {
  return {
    shouldTerminate: true,
    level: analysis.level,
    reason: "no_informative_exploration",
    winner: analysis.winner,
    runnerUp: analysis.runnerUp,
    relativeScoreGap: analysis.relativeScoreGap,
    areaUncertainty: analysis.areaUncertainty,
    winnerConfidence: analysis.confidence,
    supportedDimensions: analysis.supportedDimensions,
    uncertainDimensions: analysis.uncertainDimensions,
  };
}

  // ==========================================================
// 4. NIVEL CLARO
// ==========================================================

if (
  analysis.level === "claro"
) {

  return {
    shouldTerminate: true,

    level: "claro",

    reason: "winner_found",

    winner:
      analysis.winner,

    runnerUp:
      analysis.runnerUp,

    relativeScoreGap:
      analysis.relativeScoreGap,

    areaUncertainty:
      analysis.areaUncertainty,

    winnerConfidence:
      analysis.confidence,

    supportedDimensions:
      analysis.supportedDimensions,

    uncertainDimensions:
      analysis.uncertainDimensions,
  };
}


// ==========================================================
// 5. NIVEL SUFICIENTE
// ==========================================================

if (
  analysis.level === "suficiente"
) {

  return {
    shouldTerminate: true,

    level: "suficiente",

    reason: "winner_found",

    winner:
      analysis.winner,

    runnerUp:
      analysis.runnerUp,

    relativeScoreGap:
      analysis.relativeScoreGap,

    areaUncertainty:
      analysis.areaUncertainty,

    winnerConfidence:
      analysis.confidence,

    supportedDimensions:
      analysis.supportedDimensions,

    uncertainDimensions:
      analysis.uncertainDimensions,
  };
}




  // ==========================================================
  // 4. CALIDAD DEL PERFIL
  // ==========================================================

  


  const hasTooMuchUncertainty =
    analysis.uncertainDimensions.length >
    TERMINATION_CONFIG.maxUncertainDimensions;


  // ==========================================================
  // 5. DECISIÓN
  // ==========================================================

  const isClear =
  analysis.coverage >=
    TERMINATION_CONFIG.clearCoverage &&

  analysis.confidence >=
    TERMINATION_CONFIG.clearConfidence &&

  analysis.coherence >=
    TERMINATION_CONFIG.clearCoherence &&

  analysis.discrimination >=
    TERMINATION_CONFIG.clearDiscrimination &&

  analysis.relativeScoreGap >=
    TERMINATION_CONFIG.clearRelativeScoreGap &&

  analysis.areaUncertainty <=
    TERMINATION_CONFIG.clearAreaUncertainty &&

  !hasTooMuchUncertainty;


  const isSufficient =
  analysis.coverage >=
    TERMINATION_CONFIG.minCoverage &&

  analysis.confidence >=
    TERMINATION_CONFIG.minConfidence &&

  analysis.coherence >=
    TERMINATION_CONFIG.minCoherence &&

  analysis.discrimination >=
    TERMINATION_CONFIG.minDiscrimination &&

  analysis.relativeScoreGap >=
    TERMINATION_CONFIG.minRelativeScoreGap &&

  analysis.areaUncertainty <=
    TERMINATION_CONFIG.maxAreaUncertainty &&

  !hasTooMuchUncertainty;

  // ==========================================================
// 6. NIVEL CLARO
// ==========================================================

if (isClear) {

  return {
    shouldTerminate: true,

    level: "claro",

    reason: "winner_found",

    winner:
      analysis.winner,

    runnerUp:
      analysis.runnerUp,

    relativeScoreGap:
      analysis.relativeScoreGap,

    areaUncertainty:
      analysis.areaUncertainty,

    winnerConfidence:
      analysis.confidence,

    supportedDimensions:
      analysis.supportedDimensions,

    uncertainDimensions:
      analysis.uncertainDimensions,
  };
}


// ==========================================================
// 7. NIVEL SUFICIENTE
// ==========================================================

if (isSufficient) {

  return {
    shouldTerminate: true,

    level: "suficiente",

    reason: "winner_found",

    winner:
      analysis.winner,

    runnerUp:
      analysis.runnerUp,

    relativeScoreGap:
      analysis.relativeScoreGap,

    areaUncertainty:
      analysis.areaUncertainty,

    winnerConfidence:
      analysis.confidence,

    supportedDimensions:
      analysis.supportedDimensions,

    uncertainDimensions:
      analysis.uncertainDimensions,
  };
}

  // ==========================================================
  // 7. TODAVÍA NO ESTÁ LISTO
  // ==========================================================

  return {
    shouldTerminate: false,

    level: "ambiguo",

    reason:
      "insufficient_evidence",

    winner:
      analysis.winner,

    runnerUp:
      analysis.runnerUp,

    relativeScoreGap:
      analysis.relativeScoreGap,

    areaUncertainty:
  analysis.areaUncertainty,

    winnerConfidence:
      analysis.confidence,

    supportedDimensions:
      analysis.supportedDimensions,

    uncertainDimensions:
      analysis.uncertainDimensions,
  };
}

// Legacy implementation retained below during migration; it is not used.
function hasSignificantExplorationValueLegacy(
  state: ProfileState
): { hasValue: boolean; bestQuestion?: string; bestImpact: number } {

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


  if (
    remainingQuestions.length === 0
  ) {

    return {
      hasValue: false,
      bestImpact: 0,
    };
  }


  let bestImpact = 0;

  let bestQuestion:
    string | undefined;


  for (
    const question of remainingQuestions
  ) {

    const impact =
      calculateQuestionExpectedImpact(
        state,
        question
      );


    if (
      impact > bestImpact
    ) {

      bestImpact =
        impact;

      bestQuestion =
        question.id;
    }

    console.log(
      "🔎 IMPACTO PREGUNTA EXPLORATORIA",
      {
        questionId: question.id,

        impact:
          Number(
            impact.toFixed(3)
          ),

        currentWinner:
          getRankedAreas(state)[0]?.area,

        currentRunnerUp:
          getRankedAreas(state)[1]?.area,
      }
    );
  }


  const hasValue =
    bestImpact >=
    TERMINATION_CONFIG
      .significantClassificationImpact;


  console.log(
    "🔬 VALOR INFORMATIVO DE EXPLORACIÓN",
    {
      remainingQuestions:
        remainingQuestions.length,

      bestQuestion,

      bestImpact:
        Number(
          bestImpact.toFixed(3)
        ),

      threshold:
        TERMINATION_CONFIG
          .significantClassificationImpact,

      hasValue,
    }
  );

  console.log(
    "🔬 VALOR INFORMATIVO DE EXPLORACIÓN",
    {
      remainingQuestions:
        remainingQuestions.length,

      bestQuestion,

      bestImpact:
        Number(
          bestImpact.toFixed(3)
        ),

      threshold:
        TERMINATION_CONFIG
          .significantClassificationImpact,

      hasValue,
    }
  );


  return {
    hasValue,
    bestQuestion,
    bestImpact,
  };
}
