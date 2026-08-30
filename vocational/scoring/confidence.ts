// ============================================================
// CONFIDENCE
// ============================================================

import { ProfileState } from "../types";
import { calculateRankingStability } from "../engine/rankingStability";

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

export interface EvidenceConfidenceMetrics extends ConfidenceMetrics {
  /** Madurez acumulada de la evidencia, no calidad de una única respuesta. */
  maturity: number;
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

/**
 * Confianza de una inferencia acumulada. Mantiene separada la calidad local de
 * una respuesta de la cantidad y diversidad de evidencia que la respalda.
 */
export function calculateEvidenceConfidence(metrics: EvidenceConfidenceMetrics): number {
  return calculateConfidence(metrics) * Math.min(Math.max(metrics.maturity, 0), 1);
}

/**
 * Confianza canónica del perfil. El score sólo interviene para medir la
 * estabilidad del ranking; nunca se confunde con la solidez de la evidencia.
 */
export function calculateProfileConfidence(state: ProfileState): number {
  const ranked = Object.values(state.areas).sort((left, right) => right.score - left.score);
  const winner = ranked[0];
  const runnerUp = ranked[1];
  if (!winner) return 0;

  const supportedDimensions = Object.values(state.dimensions)
    .filter(dimension => dimension.evidenceCount > 0);
  const dimensionConfidence = supportedDimensions.length === 0
    ? 0
    : supportedDimensions.reduce((sum, dimension) => sum + dimension.confidence, 0) / supportedDimensions.length;
  const coverage = supportedDimensions.length / 7;
  const marginStability = Math.min(
    Math.max((winner.score - (runnerUp?.score ?? 0)) / Math.max(Math.abs(winner.score), 1), 0),
    1
  );
  const residualUncertainty = [winner, runnerUp]
    .filter((area): area is NonNullable<typeof area> => Boolean(area))
    .reduce((sum, area) => sum + (1 - area.confidence), 0) / (runnerUp ? 2 : 1);

  const observedStability = state.rankingHistory?.length
    ? calculateRankingStability(state)
    : marginStability;

  return Math.min(Math.max(
    (winner.confidence * 0.35) +
    (dimensionConfidence * 0.25) +
    (coverage * 0.20) +
    (observedStability * 0.10) +
    ((1 - residualUncertainty) * 0.10),
    0
  ), 1);
}
