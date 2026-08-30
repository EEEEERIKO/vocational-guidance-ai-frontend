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
}


// ============================================================
// CALCULAR DISCRIMINACIÓN
// ============================================================

/**
 * Mide qué tan claramente una respuesta diferencia unas áreas
 * de otras.
 *
 * La posición de selección NO interviene.
 *
 * Esto es importante porque en la fase básica las respuestas
 * son libres: todas las opciones seleccionadas tienen el mismo
 * peso.
 *
 * Interpretación:
 *
 * 1 → evidencia muy concentrada en pocas áreas
 * 0 → evidencia muy distribuida entre muchas áreas
 */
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
  // Acumular evidencia por área
  // ----------------------------------------------------------

  const areaScores:
    Partial<Record<VocationalArea, number>> = {};


  for (
    const selection of selections
  ) {

    for (
      const [areaId, areaWeight]
      of Object.entries(
        selection.signal.areaEffects ?? {}
      )
    ) {

      const area =
        areaId as VocationalArea;

      const contribution =
        Math.max(
          areaWeight ?? 0,
          0
        );


      areaScores[area] =
        (areaScores[area] ?? 0) +
        contribution;
    }
  }


  // ----------------------------------------------------------
  // Obtener áreas con evidencia
  // ----------------------------------------------------------

  const activeAreas =
    Object.values(
      areaScores
    ).filter(
      score =>
        (score ?? 0) > 0
    );


  // ----------------------------------------------------------
  // Sin evidencia
  // ----------------------------------------------------------

  if (
    activeAreas.length === 0
  ) {
    return 0;
  }


  // ----------------------------------------------------------
  // Una sola área respaldada
  // ----------------------------------------------------------

  if (
    activeAreas.length === 1
  ) {
    return 1;
  }


  // ----------------------------------------------------------
  // Normalizar evidencia
  // ----------------------------------------------------------

  const totalScore =
    activeAreas.reduce(
      (sum, score) =>
        sum + (score ?? 0),
      0
    );


  if (
    totalScore <= 0
  ) {
    return 0;
  }


  const probabilities =
    activeAreas.map(
      score =>
        (score ?? 0) /
        totalScore
    );


  // ----------------------------------------------------------
  // Entropía
  //
  // La entropía mide qué tan distribuida está la evidencia.
  //
  // Baja entropía:
  // → una o pocas áreas concentran la evidencia
  //
  // Alta entropía:
  // → muchas áreas reciben evidencia similar
  // ----------------------------------------------------------

  let entropy = 0;


  for (
    const probability
    of probabilities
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


  // ----------------------------------------------------------
  // Entropía máxima para la cantidad de áreas activas
  // ----------------------------------------------------------

  const maxEntropy =
    Math.log(
      probabilities.length
    );


  if (
    maxEntropy <= 0
  ) {
    return 1;
  }


  // ----------------------------------------------------------
  // Entropía normalizada
  // ----------------------------------------------------------

  const normalizedEntropy =
    entropy /
    maxEntropy;


  // ----------------------------------------------------------
  // Convertir en discriminación
  //
  // 1 → evidencia muy concentrada
  // 0 → evidencia muy dispersa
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