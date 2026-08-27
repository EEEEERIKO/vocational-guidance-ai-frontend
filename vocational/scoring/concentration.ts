// ============================================================
// CONCENTRATION
// ============================================================

import {
  VocationalArea,
  Signal,
} from "../types";

// ============================================================
// TIPOS
// ============================================================

export interface SelectionForConcentration {

  // Área principal asociada a la respuesta
  area: VocationalArea;

  // Posición de selección:
  // 0 = primera
  // 1 = segunda
  // 2 = tercera
  position: number;
}


// ============================================================
// CÁLCULO DE CONCENTRACIÓN
// ============================================================

/**
 * Calcula qué tan concentradas están las selecciones
 * del usuario.
 *
 * Resultado:
 *
 * 0 → elección muy dispersa
 * 1 → elección muy concentrada
 *
 * Las selecciones ordenadas conservan su posición,
 * por lo que la primera selección tiene mayor peso.
 */
export function calculateConcentration(
  selections: SelectionForConcentration[]
): number {

  // ----------------------------------------------------------
  // Sin selecciones
  // ----------------------------------------------------------

  if (selections.length === 0) {
    return 0;
  }


  // ----------------------------------------------------------
  // Una sola selección
  // ----------------------------------------------------------

  if (selections.length === 1) {
    return 1;
  }


  // ----------------------------------------------------------
  // Por ahora:
  //
  // La concentración inicial se basa en la cantidad
  // de selecciones.
  //
  // 1 selección → 1.0
  // 2 selecciones → 0.7
  // 3 selecciones → 0.4
  //
  // Esta parte será refinada posteriormente utilizando
  // la relación entre las áreas seleccionadas.
  // ----------------------------------------------------------

  const concentrationByCount: Record<number, number> = {
    1: 1.0,
    2: 0.7,
    3: 0.4,
  };


  return concentrationByCount[
    selections.length
  ] ?? 0;
}


// ============================================================
// OBTENER ÁREA PRINCIPAL
// ============================================================

export function getPrimaryAreaFromSignals(
  signals: Signal[]
): VocationalArea | null {

  if (signals.length === 0) {
    return null;
  }

  const areaScores: Partial<
    Record<VocationalArea, number>
  > = {};

  // ----------------------------------------------------------
  // Acumular los efectos de todas las señales
  // ----------------------------------------------------------

  for (const signal of signals) {

    for (
      const [areaId, weight]
      of Object.entries(
        signal.areaEffects
      )
    ) {

      const area =
        areaId as VocationalArea;

      areaScores[area] =
        (areaScores[area] ?? 0)
        + weight;

    }
  }

  // ----------------------------------------------------------
  // Encontrar el área con mayor peso
  // ----------------------------------------------------------

  let primaryArea:
    VocationalArea | null = null;

  let highestScore = -Infinity;

  for (
    const [areaId, score]
    of Object.entries(areaScores)
  ) {

    if (
      score > highestScore
    ) {

      highestScore = score;

      primaryArea =
        areaId as VocationalArea;
    }
  }

  return primaryArea;
}