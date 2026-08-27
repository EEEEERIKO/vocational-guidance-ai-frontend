// ============================================================
// CONFIDENCE
// ============================================================

export interface ConfidenceMetrics {

  // Qué importancia tuvieron las selecciones
  selectionStrength: number;

  // Qué tan relacionadas están las elecciones
  coherence: number;

  // Qué tan bien diferencian el perfil
  discrimination: number;

  // Qué tan concentrada está la elección
  concentration: number;
}


// ============================================================
// PESOS DE LA FÓRMULA
// ============================================================

const CONFIDENCE_WEIGHTS = {

  selectionStrength: 0.30,

  coherence: 0.30,

  discrimination: 0.25,

  concentration: 0.15,

};


// ============================================================
// CALCULAR CONFIANZA
// ============================================================

/**
 * Calcula la confianza de una evidencia vocacional.
 *
 * Fórmula:
 *
 * 30% Selection Strength
 * 30% Coherence
 * 25% Discrimination
 * 15% Concentration
 *
 * Resultado:
 *
 * 0 → confianza mínima
 * 1 → confianza máxima
 */
export function calculateConfidence(
  metrics: ConfidenceMetrics
): number {

  const confidence =

    metrics.selectionStrength *
      CONFIDENCE_WEIGHTS.selectionStrength

    +

    metrics.coherence *
      CONFIDENCE_WEIGHTS.coherence

    +

    metrics.discrimination *
      CONFIDENCE_WEIGHTS.discrimination

    +

    metrics.concentration *
      CONFIDENCE_WEIGHTS.concentration;


  return Math.min(
    Math.max(
      confidence,
      0
    ),
    1
  );
}