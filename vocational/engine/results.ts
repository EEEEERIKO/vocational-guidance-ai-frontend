// src/vocational/engine/results.ts

import {
  ProfileState,
  VocationalArea,
  Dimension,
} from "../types";


// ============================================================
// RESULTADO DE UN ÁREA
// ============================================================

export interface AreaResult {

  area: VocationalArea;

  /**
   * Score acumulado del área.
   */
  score: number;

  /**
   * Score normalizado entre 0 y 100.
   */
  percentage: number;

  /**
   * Confianza actual del área.
   */
  confidence: number;

  /**
   * Número total de evidencias.
   */
  evidenceCount: number;

  /**
   * Dimensiones que aportaron evidencia.
   */
  supportedDimensions: Dimension[];

  /**
   * Score aportado por cada dimensión.
   */
  dimensions: Partial<
    Record<Dimension, number>
  >;

}


// ============================================================
// RESULTADO COMPLETO
// ============================================================

export interface VocationalResults {

  ranking: AreaResult[];

  /**
   * Área actualmente mejor posicionada.
   */
  topArea?: AreaResult;

  /**
   * Segunda área mejor posicionada.
   */
  secondArea?: AreaResult;

  /**
   * Diferencia entre primera y segunda.
   */
  scoreGap: number;
}


// ============================================================
// OBTENER DIMENSIONES CON EVIDENCIA
// ============================================================

function getSupportedDimensions(
  dimensions: Partial<Record<Dimension, number>>
): Dimension[] {

  return (
    Object.entries(dimensions) as [
      Dimension,
      number
    ][]
  )
    .filter(([, score]) => score > 0)
    .map(([dimension]) => dimension);
}


// ============================================================
// CALCULAR PORCENTAJE
// ============================================================

function calculatePercentage(
  score: number,
  maxScore: number
): number {

  if (maxScore <= 0) {
    return 0;
  }

  return Math.min(
    (score / maxScore) * 100,
    100
  );
}


// ============================================================
// CALCULAR RESULTADOS
// ============================================================

export function calculateAreaResults(
  state: ProfileState
): VocationalResults {

  const areas = Object.values(state.areas);

  if (areas.length === 0) {

    return {
      ranking: [],
      scoreGap: 0,
    };
  }


  // ----------------------------------------------------------
  // Encontrar score máximo
  // ----------------------------------------------------------

  const maxScore = Math.max(
    ...areas.map(area => area.score)
  );


  // ----------------------------------------------------------
  // Transformar áreas
  // ----------------------------------------------------------

  const ranking: AreaResult[] =
    areas.map(area => {

      const supportedDimensions =
        getSupportedDimensions(
          area.dimensions
        );

      return {

        area: area.area,

        score: area.score,

        percentage:
          calculatePercentage(
            area.score,
            maxScore
          ),

        confidence:
          Math.min(
            Math.max(area.confidence, 0),
            1
          ),

        evidenceCount:
          area.evidence.length,

        supportedDimensions,

        dimensions:
          area.dimensions,
      };
    });


  // ----------------------------------------------------------
  // Ordenar de mayor a menor
  // ----------------------------------------------------------

  ranking.sort(
    (a, b) =>
      b.score - a.score
  );


  // ----------------------------------------------------------
  // Primera y segunda área
  // ----------------------------------------------------------

  const topArea =
    ranking[0];

  const secondArea =
    ranking[1];


  // ----------------------------------------------------------
  // Diferencia
  // ----------------------------------------------------------

  const scoreGap =
    topArea && secondArea
      ? topArea.score - secondArea.score
      : topArea?.score ?? 0;


  return {

    ranking,

    topArea,

    secondArea,

    scoreGap,
  };
}


// ============================================================
// OBTENER TOP N ÁREAS
// ============================================================

export function getTopAreas(
  state: ProfileState,
  limit = 3
): AreaResult[] {

  const results =
    calculateAreaResults(state);

  return results.ranking.slice(
    0,
    limit
  );
}


// ============================================================
// OBTENER ÁREAS COMPETIDORAS
// ============================================================

export function getCompetingAreas(
  state: ProfileState,
  threshold = 0.15
): AreaResult[] {

  const results =
    calculateAreaResults(state);

  const top =
    results.topArea;

  if (!top) {
    return [];
  }


  /**
   * Consideramos competidoras las áreas
   * cuyo score esté relativamente cerca
   * de la candidata principal.
   *
   * Ejemplo:
   *
   * A1 = 80
   * A8 = 76
   *
   * diferencia = 5%
   *
   * ambas siguen compitiendo.
   */

  return results.ranking.filter(
    area => {

      if (area.area === top.area) {
        return true;
      }

      if (top.score <= 0) {
        return false;
      }

      const relativeDifference =
        (top.score - area.score) /
        top.score;

      return (
        relativeDifference <=
        threshold
      );
    }
  );
}


// ============================================================
// OBTENER ÁREAS DESCARTADAS
// ============================================================

export function getWeakAreas(
  state: ProfileState,
  threshold = 0.40
): AreaResult[] {

  const results =
    calculateAreaResults(state);

  const top =
    results.topArea;

  if (!top || top.score <= 0) {
    return [];
  }


  return results.ranking.filter(
    area => {

      const relativeScore =
        area.score / top.score;

      return relativeScore < threshold;
    }
  );
}