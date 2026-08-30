// src/vocational/profile.ts

import {
  Dimension,
  VocationalArea,
  ProfileState,
  DimensionState,
  AreaState,
} from "./types";


// ============================================================
// DIMENSIONES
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
// ÁREAS VOCACIONALES
// ============================================================

const VOCATIONAL_AREAS: VocationalArea[] = [
  "A1",
  "A2",
  "A3",
  "A4",
  "A5",
  "A6",
  "A7",
  "A8",
  "A9",
  "A10",
  "A11",
  "A12",
];


// ============================================================
// CREAR ESTADO DE UNA DIMENSIÓN
// ============================================================

function createInitialDimensionState(): DimensionState {
  return {
  score: 0,
  confidence: 0,
  coherence: 0,
  discrimination: 0,
  concentration: 0,
  coverage: 0,
  evidenceCount: 0,
}
}


// ============================================================
// CREAR ESTADO DE UN ÁREA
// ============================================================

function createInitialAreaState(
  area: VocationalArea
): AreaState {
  return {
  area,
  score: 0,
  confidence: 0,
  coherence: 0,
  discrimination: 0,
  concentration: 0,
  coverage: 0,
  evidence: [],
  dimensions: {},
}
}


// ============================================================
// CREAR ESTADO INICIAL DEL PERFIL
// ============================================================

export function createInitialProfile(): ProfileState {
  // Crear las 7 dimensiones
  const dimensions = {} as Record<
    Dimension,
    DimensionState
  >;

  for (const dimension of DIMENSIONS) {
    dimensions[dimension] =
      createInitialDimensionState();
  }


  // Crear las 12 áreas
  const areas = {} as Record<
    VocationalArea,
    AreaState
  >;

  for (const area of VOCATIONAL_AREAS) {
    areas[area] =
      createInitialAreaState(area);
  }


  // Estado inicial completo
  return {
    context: {},

    dimensions,

    areas,

    evidence: [],

    answers: [],

    answeredQuestionIds: [],

    phase: "Perfil inicial",

    questionCount: 0,

    rankingHistory: [],

    confirmationReopenCount: 0,
  };
}
