// src/vocational/matrix.ts

import { Dimension, VocationalArea } from "./types";

/**
 * ============================================================
 * MATRIZ DIMENSIÓN ↔ ÁREA VOCACIONAL
 * ============================================================
 *
 * Esta matriz representa el grado de relación esperado entre
 * cada dimensión del perfil y cada área vocacional.
 *
 * Escala interna:
 *
 * 0.00 → Relación nula o prácticamente irrelevante
 * 0.25 → Relación baja
 * 0.50 → Relación moderada
 * 0.75 → Relación alta
 * 1.00 → Relación muy alta
 *
 * IMPORTANTE:
 * Estos valores representan pesos iniciales de diseño.
 * No constituyen una afirmación científica definitiva.
 *
 * En una etapa posterior podrán ser calibrados mediante:
 * - revisión bibliográfica
 * - juicio de expertos
 * - pruebas piloto
 * - análisis estadístico de respuestas
 * - validación del instrumento
 *
 * La matriz NO calcula scores ni confidence.
 * Solamente establece la importancia relativa de cada
 * dimensión para cada área.
 * ============================================================
 */


/**
 * ============================================================
 * MATRIZ PRINCIPAL
 * ============================================================
 */

export const DIMENSION_AREA_MATRIX: Record<
  VocationalArea,
  Record<Dimension, number>
> = {
  // ----------------------------------------------------------
  // A1 - Tecnología y Computación
  // ----------------------------------------------------------

  A1: {
    Intereses: 1.00,
    Habilidades: 1.00,
    Pensamiento: 1.00,
    Actividades: 1.00,
    Entorno: 0.80,
    Motivaciones: 0.60,
    Valores: 0.40,
  },

  // ----------------------------------------------------------
  // A2 - Ciencia e Investigación
  // ----------------------------------------------------------

  A2: {
    Intereses: 1.00,
    Habilidades: 0.80,
    Pensamiento: 1.00,
    Actividades: 1.00,
    Entorno: 0.60,
    Motivaciones: 0.80,
    Valores: 0.60,
  },

  // ----------------------------------------------------------
  // A3 - Salud y Bienestar
  // ----------------------------------------------------------

  A3: {
    Intereses: 1.00,
    Habilidades: 0.80,
    Pensamiento: 0.80,
    Actividades: 1.00,
    Entorno: 1.00,
    Motivaciones: 1.00,
    Valores: 1.00,
  },

  // ----------------------------------------------------------
  // A4 - Psicología y Comportamiento
  // ----------------------------------------------------------

  A4: {
    Intereses: 1.00,
    Habilidades: 0.80,
    Pensamiento: 0.80,
    Actividades: 1.00,
    Entorno: 1.00,
    Motivaciones: 1.00,
    Valores: 1.00,
  },

  // ----------------------------------------------------------
  // A5 - Negocios y Emprendimiento
  // ----------------------------------------------------------

  A5: {
    Intereses: 1.00,
    Habilidades: 0.80,
    Pensamiento: 0.80,
    Actividades: 1.00,
    Entorno: 1.00,
    Motivaciones: 1.00,
    Valores: 0.80,
  },

  // ----------------------------------------------------------
  // A6 - Economía y Finanzas
  // ----------------------------------------------------------

  A6: {
    Intereses: 1.00,
    Habilidades: 1.00,
    Pensamiento: 1.00,
    Actividades: 1.00,
    Entorno: 0.80,
    Motivaciones: 0.80,
    Valores: 0.60,
  },

  // ----------------------------------------------------------
  // A7 - Comunicación y Marketing
  // ----------------------------------------------------------

  A7: {
    Intereses: 1.00,
    Habilidades: 0.80,
    Pensamiento: 0.80,
    Actividades: 1.00,
    Entorno: 1.00,
    Motivaciones: 1.00,
    Valores: 0.80,
  },

  // ----------------------------------------------------------
  // A8 - Diseño, Arte y Creatividad
  // ----------------------------------------------------------

  A8: {
    Intereses: 1.00,
    Habilidades: 0.80,
    Pensamiento: 0.80,
    Actividades: 1.00,
    Entorno: 0.80,
    Motivaciones: 1.00,
    Valores: 1.00,
  },

  // ----------------------------------------------------------
  // A9 - Educación y Desarrollo Humano
  // ----------------------------------------------------------

  A9: {
    Intereses: 1.00,
    Habilidades: 0.80,
    Pensamiento: 0.80,
    Actividades: 1.00,
    Entorno: 1.00,
    Motivaciones: 1.00,
    Valores: 1.00,
  },

  // ----------------------------------------------------------
  // A10 - Derecho, Sociedad y Humanidades
  // ----------------------------------------------------------

  A10: {
    Intereses: 1.00,
    Habilidades: 0.80,
    Pensamiento: 1.00,
    Actividades: 0.80,
    Entorno: 1.00,
    Motivaciones: 1.00,
    Valores: 1.00,
  },

  // ----------------------------------------------------------
  // A11 - Ingeniería, Construcción y Espacios
  // ----------------------------------------------------------

  A11: {
    Intereses: 1.00,
    Habilidades: 1.00,
    Pensamiento: 1.00,
    Actividades: 1.00,
    Entorno: 0.80,
    Motivaciones: 0.80,
    Valores: 0.60,
  },

  // ----------------------------------------------------------
  // A12 - Naturaleza y Medio Ambiente
  // ----------------------------------------------------------

  A12: {
    Intereses: 1.00,
    Habilidades: 0.80,
    Pensamiento: 1.00,
    Actividades: 1.00,
    Entorno: 1.00,
    Motivaciones: 1.00,
    Valores: 1.00,
  },
};


/**
 * ============================================================
 * FUNCIONES DE CONSULTA
 * ============================================================
 */


/**
 * Obtiene el peso de una dimensión para un área determinada.
 *
 * Ejemplo:
 *
 * getDimensionWeight("A1", "Pensamiento")
 *
 * Resultado:
 *
 * 1.00
 */
export function getDimensionWeight(
  area: VocationalArea,
  dimension: Dimension
): number {
  return DIMENSION_AREA_MATRIX[area][dimension];
}


/**
 * Obtiene todos los pesos de las dimensiones
 * correspondientes a un área.
 *
 * Ejemplo:
 *
 * getAreaWeights("A1")
 *
 * Resultado:
 *
 * {
 *   Intereses: 1.00,
 *   Habilidades: 1.00,
 *   Pensamiento: 1.00,
 *   ...
 * }
 */
export function getAreaWeights(
  area: VocationalArea
): Record<Dimension, number> {
  return DIMENSION_AREA_MATRIX[area];
}


/**
 * Obtiene todas las áreas en las que una determinada
 * dimensión tiene una relevancia mínima.
 *
 * Esto será especialmente útil para el motor adaptativo.
 *
 * Ejemplo:
 *
 * getAreasByDimension("Pensamiento", 0.8)
 *
 * permitirá identificar las áreas donde Pensamiento
 * tiene una relación alta o muy alta.
 */
export function getAreasByDimension(
  dimension: Dimension,
  minimumWeight = 0
): VocationalArea[] {
  return (Object.keys(DIMENSION_AREA_MATRIX) as VocationalArea[])
    .filter(
      (area) =>
        DIMENSION_AREA_MATRIX[area][dimension] >= minimumWeight
    );
}


/**
 * ============================================================
 * UTILIDADES PARA EL MOTOR ADAPTATIVO
 * ============================================================
 */


/**
 * Devuelve las dimensiones más relevantes para un área.
 *
 * Se utilizará posteriormente para determinar qué dimensiones
 * pueden aportar más información al diferenciar determinadas
 * áreas.
 */
export function getRelevantDimensions(
  area: VocationalArea,
  minimumWeight = 0.75
): Dimension[] {
  const weights = DIMENSION_AREA_MATRIX[area];

  return (Object.keys(weights) as Dimension[])
    .filter(
      (dimension) =>
        weights[dimension] >= minimumWeight
    )
    .sort(
      (a, b) =>
        weights[b] - weights[a]
    );
}


/**
 * ============================================================
 * VALIDACIÓN DE LA MATRIZ
 * ============================================================
 *
 * Estas funciones permiten detectar errores de configuración
 * durante el desarrollo.
 */


/**
 * Comprueba que todos los pesos estén dentro del rango válido.
 */
export function validateMatrix(): boolean {
  const areas = Object.keys(
    DIMENSION_AREA_MATRIX
  ) as VocationalArea[];

  for (const area of areas) {
    const dimensions = Object.keys(
      DIMENSION_AREA_MATRIX[area]
    ) as Dimension[];

    for (const dimension of dimensions) {
      const weight =
        DIMENSION_AREA_MATRIX[area][dimension];

      if (weight < 0 || weight > 1) {
        console.error(
          `Peso inválido: ${area} → ${dimension} = ${weight}`
        );

        return false;
      }
    }
  }

  return true;
}