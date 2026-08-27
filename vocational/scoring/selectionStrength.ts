// ============================================================
// SELECTION STRENGTH
// ============================================================

/**
 * Obtiene el peso de una respuesta según su posición
 * dentro de una selección ordenada.
 *
 * 1ª selección → 1.0
 * 2ª selección → 0.7
 * 3ª selección → 0.4
 *
 * @param position Posición de la respuesta, comenzando en 0.
 */
export function getSelectionWeight(
  position: number
): number {

  const weights = [
    1.0,
    0.7,
    0.4,
  ];

  return weights[position] ?? 0;
}