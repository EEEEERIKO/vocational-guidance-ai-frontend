// ============================================================
// COVERAGE
// ============================================================

import {
  Dimension,
} from "../types";


// ============================================================
// TODAS LAS DIMENSIONES DEL MODELO
// ============================================================

const ALL_DIMENSIONS: Dimension[] = [

  "Intereses",
  "Habilidades",
  "Pensamiento",
  "Actividades",
  "Entorno",
  "Motivaciones",
  "Valores",

];


// ============================================================
// CALCULAR COBERTURA
// ============================================================

/**
 * Calcula qué proporción de las 7 dimensiones
 * del modelo ya cuenta con evidencia.
 *
 * Resultado:
 *
 * 0     → ninguna dimensión respondida
 * 1/7   → una dimensión respondida
 * 4/7   → cuatro dimensiones respondidas
 * 7/7   → todas las dimensiones respondidas
 *
 * El resultado siempre está entre 0 y 1.
 */
export function calculateCoverage(
  dimensionsWithEvidence: Dimension[]
): number {

  // ----------------------------------------------------------
  // Eliminar dimensiones duplicadas
  // ----------------------------------------------------------

  const uniqueDimensions =
    new Set(
      dimensionsWithEvidence
    );


  // ----------------------------------------------------------
  // Contar únicamente dimensiones válidas
  // ----------------------------------------------------------

  const coveredDimensions =
    ALL_DIMENSIONS.filter(
      dimension =>
        uniqueDimensions.has(
          dimension
        )
    );


  // ----------------------------------------------------------
  // Cobertura
  // ----------------------------------------------------------

  return (
    coveredDimensions.length /
    ALL_DIMENSIONS.length
  );
}