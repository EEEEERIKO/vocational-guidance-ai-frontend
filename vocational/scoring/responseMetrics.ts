// ============================================================
// RESPONSE METRICS
// ============================================================

export interface ResponseMetrics {

  // Qué tan fuerte fue la selección según su posición
  selectionStrength: number;

  // Qué tan concentradas están las elecciones
  concentration: number;

  // Qué tan relacionadas/coherentes están
  coherence: number;

  // Qué tan bien diferencian el perfil
  discrimination: number;

}