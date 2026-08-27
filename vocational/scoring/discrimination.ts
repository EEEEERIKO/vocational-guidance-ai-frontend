// ============================================================
// DISCRIMINATION
// ============================================================

import {
  Signal,
  VocationalArea,
} from "../types";


// ============================================================
// SELECCIÓN
// ============================================================

export interface SelectionForDiscrimination {

  // Señal asociada a la respuesta
  signal: Signal;

  // Posición dentro de la selección
  // 0 = primera
  // 1 = segunda
  // 2 = tercera
  position: number;
}


// ============================================================
// PESO DE SELECCIÓN
// ============================================================

function getSelectionWeight(
  position: number
): number {

  const weights = [
    1.0,
    0.7,
    0.4,
  ];

  return weights[position] ?? 0;
}


// ============================================================
// CALCULAR DISCRIMINACIÓN
// ============================================================

export function calculateDiscrimination(
  selections: SelectionForDiscrimination[]
): number {

  // ----------------------------------------------------------
  // Sin selecciones
  // ----------------------------------------------------------

  if (
    selections.length === 0
  ) {
    return 0;
  }


  // ----------------------------------------------------------
  // Una sola selección
  // ----------------------------------------------------------

  if (
    selections.length === 1
  ) {
    return 1;
  }


  // ----------------------------------------------------------
  // Acumular el peso de cada área
  // ----------------------------------------------------------

  const areaScores:
    Partial<Record<VocationalArea, number>> = {};


  for (
    const selection of selections
  ) {

    const selectionWeight =
      getSelectionWeight(
        selection.position
      );


    for (
      const [areaId, areaWeight]
      of Object.entries(
        selection.signal.areaEffects ?? {}
      )
    ) {

      const area =
        areaId as VocationalArea;


      const contribution =
        (areaWeight ?? 0) *
        selectionWeight;


      areaScores[area] =
        (areaScores[area] ?? 0) +
        contribution;
    }
  }


  // ----------------------------------------------------------
  // Obtener áreas realmente respaldadas
  // ----------------------------------------------------------

  const activeAreas =
    Object.values(
      areaScores
    ).filter(
      score =>
        (score ?? 0) > 0
    );


  if (
    activeAreas.length === 0
  ) {
    return 0;
  }


  // ----------------------------------------------------------
  // Normalizar la distribución
  // ----------------------------------------------------------

  const totalScore =
    activeAreas.reduce(
      (sum, score) =>
        sum + (score ?? 0),
      0
    );


  if (
    totalScore === 0
  ) {
    return 0;
  }


  // ----------------------------------------------------------
  // Calcular concentración de la evidencia
  // ----------------------------------------------------------

  const normalizedScores =
    activeAreas.map(
      score =>
        (score ?? 0) /
        totalScore
    );


  // ----------------------------------------------------------
  // Entropía normalizada
  //
  // Una distribución concentrada:
  // → entropía baja
  // → discriminación alta
  //
  // Una distribución dispersa:
  // → entropía alta
  // → discriminación baja
  // ----------------------------------------------------------

  let entropy = 0;


  for (
    const probability
    of normalizedScores
  ) {

    if (
      probability <= 0
    ) {
      continue;
    }


    entropy -=
      probability *
      Math.log(probability);
  }


  const maxEntropy =
    Math.log(
      normalizedScores.length
    );


  if (
    maxEntropy === 0
  ) {
    return 1;
  }


  const normalizedEntropy =
    entropy /
    maxEntropy;


  // ----------------------------------------------------------
  // Convertir entropía en discriminación
  // ----------------------------------------------------------

  const discrimination =
    1 -
    normalizedEntropy;


  return Math.min(
    Math.max(
      discrimination,
      0
    ),
    1
  );
}