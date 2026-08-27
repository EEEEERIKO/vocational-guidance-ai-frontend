// ============================================================
// COHERENCE
// ============================================================

import {
  Signal,
  VocationalArea,
} from "../types";


// ============================================================
// SELECCIÓN
// ============================================================

export interface SelectionForCoherence {

  // Señal asociada a la respuesta seleccionada
  signal: Signal;

  // Posición dentro de la selección
  // 0 = primera
  // 1 = segunda
  // 2 = tercera
  position: number;
}


// ============================================================
// CALCULAR RELACIÓN ENTRE DOS SEÑALES
// ============================================================

function calculateSignalRelationship(
  signalA: Signal,
  signalB: Signal
): number {

  const effectsA =
    signalA.areaEffects ?? {};

  const effectsB =
    signalB.areaEffects ?? {};


  const areasA =
  Object.keys(
    effectsA
  ) as VocationalArea[];

const areasB =
  Object.keys(
    effectsB
  ) as VocationalArea[];


  if (
    areasA.length === 0 ||
    areasB.length === 0
  ) {
    return 0;
  }


  // ----------------------------------------------------------
  // Buscar áreas compartidas
  // ----------------------------------------------------------

  let sharedWeight = 0;


  for (const area of areasA) {

    if (
      effectsB[area] !== undefined
    ) {

      const weightA =
        effectsA[area] ?? 0;

      const weightB =
        effectsB[area] ?? 0;

      sharedWeight +=
        Math.min(
          weightA,
          weightB
        );
    }
  }


  // ----------------------------------------------------------
  // Normalizar
  // ----------------------------------------------------------

  const maxPossible =
    Math.min(
      areasA.length,
      areasB.length
    );


  if (
    maxPossible === 0
  ) {
    return 0;
  }


  return Math.min(
    sharedWeight / maxPossible,
    1
  );
}


// ============================================================
// CALCULAR COHERENCIA
// ============================================================

export function calculateCoherence(
  selections: SelectionForCoherence[]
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
  // Comparar cada par de señales
  // ----------------------------------------------------------

  let totalRelationship = 0;

  let comparisons = 0;


  for (
    let i = 0;
    i < selections.length;
    i++
  ) {

    for (
      let j = i + 1;
      j < selections.length;
      j++
    ) {

      const relationship =
        calculateSignalRelationship(
          selections[i].signal,
          selections[j].signal
        );


      totalRelationship +=
        relationship;

      comparisons++;
    }
  }


  // ----------------------------------------------------------
  // Promedio de relaciones
  // ----------------------------------------------------------

  if (
    comparisons === 0
  ) {
    return 0;
  }


  return Math.min(
    totalRelationship / comparisons,
    1
  );
}