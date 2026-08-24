// src/vocational/interpretations/interpretation_discard.ts

import {
  Dimension,
  VocationalArea,
  SignalId,
} from "../types";


// ============================================================
// TIPOS
// ============================================================

/**
 * Representa cuánto afecta una respuesta a un área
 * durante la fase de descarte.
 *
 * Los pesos negativos representan incompatibilidad.
 *
 * Ejemplo:
 *
 * A1 → -1.0
 *
 * significa que la respuesta constituye evidencia
 * negativa fuerte contra A1.
 */
export interface DiscardAreaWeight {
  area: VocationalArea;
  weight: number;
}


/**
 * Interpretación de una respuesta de descarte.
 *
 * La respuesta:
 *
 * 1. pertenece a una dimensión concreta
 * 2. puede activar una o varias señales
 * 3. puede generar evidencia negativa sobre determinadas áreas
 */
export interface DiscardAnswerInterpretation {

  signalIds: SignalId[];

  dimension: Dimension;

  areas: DiscardAreaWeight[];

  /**
   * Fuerza global de la evidencia.
   *
   * Descarte normalmente utiliza una fuerza alta,
   * pero no necesariamente máxima.
   */
  strength: number;
}


// ============================================================
// BANCO DE INTERPRETACIONES
// ============================================================

export const DISCARD_INTERPRETATIONS:
  Record<
    string,
    Record<number, DiscardAnswerInterpretation>
  > = {


  // ============================================================
  // INTERESES
  // ============================================================

  discard_interests_01: {

    // 0 — Tecnología y computación
    0: {
      signalIds: ["technical_curiosity"],
      dimension: "Intereses",
      strength: 1.0,

      areas: [
        { area: "A1", weight: -1.0 },
        { area: "A11", weight: -0.4 },
      ],
    },

    // 1 — Ciencia e investigación
    1: {
      signalIds: ["scientific_curiosity"],
      dimension: "Intereses",
      strength: 1.0,

      areas: [
        { area: "A2", weight: -1.0 },
        { area: "A12", weight: -0.4 },
      ],
    },

    // 2 — Salud y bienestar
    2: {
      signalIds: ["human_interest"],
      dimension: "Intereses",
      strength: 1.0,

      areas: [
        { area: "A3", weight: -1.0 },
        { area: "A9", weight: -0.4 },
      ],
    },

    // 3 — Personas y comportamiento
    3: {
      signalIds: ["human_interest"],
      dimension: "Intereses",
      strength: 1.0,

      areas: [
        { area: "A4", weight: -1.0 },
        { area: "A9", weight: -0.4 },
      ],
    },

    // 4 — Negocios y emprendimiento
    4: {
      signalIds: ["business_interest"],
      dimension: "Intereses",
      strength: 1.0,

      areas: [
        { area: "A5", weight: -1.0 },
        { area: "A7", weight: -0.3 },
      ],
    },

    // 5 — Economía y finanzas
    5: {
      signalIds: ["financial_interest"],
      dimension: "Intereses",
      strength: 1.0,

      areas: [
        { area: "A6", weight: -1.0 },
        { area: "A5", weight: -0.3 },
      ],
    },

    // 6 — Comunicación y medios
    6: {
      signalIds: ["communication_interest"],
      dimension: "Intereses",
      strength: 1.0,

      areas: [
        { area: "A7", weight: -1.0 },
        { area: "A10", weight: -0.3 },
      ],
    },

    // 7 — Arte y diseño
    7: {
      signalIds: ["creative_interest"],
      dimension: "Intereses",
      strength: 1.0,

      areas: [
        { area: "A8", weight: -1.0 },
        { area: "A7", weight: -0.3 },
      ],
    },

    // 8 — Educación y desarrollo humano
    8: {
      signalIds: ["human_interest"],
      dimension: "Intereses",
      strength: 1.0,

      areas: [
        { area: "A9", weight: -1.0 },
        { area: "A3", weight: -0.3 },
        { area: "A4", weight: -0.3 },
      ],
    },

    // 9 — Derecho y sociedad
    9: {
      signalIds: ["social_interest"],
      dimension: "Intereses",
      strength: 1.0,

      areas: [
        { area: "A10", weight: -1.0 },
        { area: "A7", weight: -0.3 },
      ],
    },

    // 10 — Ingeniería y construcción
    10: {
      signalIds: ["spatial_interest"],
      dimension: "Intereses",
      strength: 1.0,

      areas: [
        { area: "A11", weight: -1.0 },
        { area: "A1", weight: -0.3 },
      ],
    },

    // 11 — Naturaleza y medio ambiente
    11: {
      signalIds: ["environmental_interest"],
      dimension: "Intereses",
      strength: 1.0,

      areas: [
        { area: "A12", weight: -1.0 },
        { area: "A2", weight: -0.3 },
      ],
    },
  },


  // ============================================================
  // HABILIDADES
  // ============================================================

  discard_skills_01: {

    // 0 — Resolver problemas complejos
    0: {
      signalIds: ["logical_reasoning"],
      dimension: "Habilidades",
      strength: 1.0,

      areas: [
        { area: "A1", weight: -1.0 },
        { area: "A2", weight: -0.4 },
        { area: "A6", weight: -0.4 },
        { area: "A11", weight: -0.4 },
      ],
    },

    // 1 — Analizar información y encontrar patrones
    1: {
      signalIds: ["analytical_ability"],
      dimension: "Habilidades",
      strength: 1.0,

      areas: [
        { area: "A2", weight: -1.0 },
        { area: "A6", weight: -0.6 },
      ],
    },

    // 2 — Crear ideas y soluciones originales
    2: {
      signalIds: ["creative_ability"],
      dimension: "Habilidades",
      strength: 1.0,

      areas: [
        { area: "A8", weight: -1.0 },
        { area: "A7", weight: -0.4 },
      ],
    },

    // 3 — Explicar y comunicar ideas
    3: {
      signalIds: ["communication_ability"],
      dimension: "Habilidades",
      strength: 1.0,

      areas: [
        { area: "A7", weight: -1.0 },
        { area: "A9", weight: -0.4 },
        { area: "A10", weight: -0.4 },
      ],
    },

    // 4 — Comprender e interactuar con personas
    4: {
      signalIds: ["interpersonal_ability"],
      dimension: "Habilidades",
      strength: 1.0,

      areas: [
        { area: "A3", weight: -0.8 },
        { area: "A4", weight: -1.0 },
        { area: "A9", weight: -0.8 },
        { area: "A10", weight: -0.6 },
      ],
    },

    // 5 — Organizar tareas y recursos
    5: {
      signalIds: ["organizational_ability"],
      dimension: "Habilidades",
      strength: 1.0,

      areas: [
        { area: "A5", weight: -1.0 },
        { area: "A6", weight: -0.4 },
        { area: "A7", weight: -0.4 },
      ],
    },

    // 6 — Coordinar o dirigir personas
    6: {
      signalIds: ["leadership_ability"],
      dimension: "Habilidades",
      strength: 1.0,

      areas: [
        { area: "A5", weight: -1.0 },
        { area: "A7", weight: -0.5 },
        { area: "A9", weight: -0.4 },
      ],
    },

    // 7 — Construir o trabajar con sistemas técnicos
    7: {
      signalIds: ["technical_ability"],
      dimension: "Habilidades",
      strength: 1.0,

      areas: [
        { area: "A1", weight: -1.0 },
        { area: "A11", weight: -0.8 },
      ],
    },
  },


  // ============================================================
  // PENSAMIENTO
  // ============================================================

  discard_thinking_01: {

    // 0 — Reglas y relaciones claras
    0: {
      signalIds: ["structured_thinking"],
      dimension: "Pensamiento",
      strength: 1.0,

      areas: [
        { area: "A1", weight: -0.8 },
        { area: "A2", weight: -0.6 },
        { area: "A6", weight: -0.6 },
        { area: "A11", weight: -0.6 },
      ],
    },

    // 1 — Analizar información
    1: {
      signalIds: ["analytical_ability"],
      dimension: "Pensamiento",
      strength: 1.0,

      areas: [
        { area: "A2", weight: -1.0 },
        { area: "A6", weight: -0.7 },
      ],
    },

    // 2 — Cuestionar explicaciones
    2: {
      signalIds: ["critical_thinking"],
      dimension: "Pensamiento",
      strength: 1.0,

      areas: [
        { area: "A2", weight: -0.6 },
        { area: "A6", weight: -0.5 },
        { area: "A10", weight: -0.7 },
      ],
    },

    // 3 — Imaginar posibilidades nuevas
    3: {
      signalIds: ["creative_thinking"],
      dimension: "Pensamiento",
      strength: 1.0,

      areas: [
        { area: "A8", weight: -1.0 },
        { area: "A7", weight: -0.5 },
      ],
    },

    // 4 — Encontrar una solución práctica
    4: {
      signalIds: ["practical_thinking"],
      dimension: "Pensamiento",
      strength: 1.0,

      areas: [
        { area: "A1", weight: -0.5 },
        { area: "A5", weight: -0.5 },
        { area: "A11", weight: -0.8 },
      ],
    },

    // 5 — Comprender sistemas
    5: {
      signalIds: ["abstract_thinking"],
      dimension: "Pensamiento",
      strength: 1.0,

      areas: [
        { area: "A1", weight: -0.7 },
        { area: "A2", weight: -0.8 },
        { area: "A6", weight: -0.7 },
      ],
    },

    // 6 — Necesidades de las personas
    6: {
      signalIds: ["people_oriented_thinking"],
      dimension: "Pensamiento",
      strength: 1.0,

      areas: [
        { area: "A3", weight: -0.8 },
        { area: "A4", weight: -0.8 },
        { area: "A9", weight: -0.8 },
        { area: "A10", weight: -0.6 },
      ],
    },
  },


  // ============================================================
  // ACTIVIDADES
  // ============================================================

  discard_activities_01: {

    // 0 — Resolver problemas
    0: {
      signalIds: ["problem_solving"],
      dimension: "Actividades",
      strength: 1.0,

      areas: [
        { area: "A1", weight: -0.8 },
        { area: "A2", weight: -0.8 },
        { area: "A6", weight: -0.7 },
        { area: "A11", weight: -0.7 },
      ],
    },

    // 1 — Investigar
    1: {
      signalIds: ["researching"],
      dimension: "Actividades",
      strength: 1.0,

      areas: [
        { area: "A2", weight: -1.0 },
        { area: "A3", weight: -0.4 },
        { area: "A4", weight: -0.4 },
        { area: "A12", weight: -0.6 },
      ],
    },

    // 2 — Ayudar
    2: {
      signalIds: ["helping"],
      dimension: "Actividades",
      strength: 1.0,

      areas: [
        { area: "A3", weight: -1.0 },
        { area: "A4", weight: -0.8 },
        { area: "A9", weight: -1.0 },
      ],
    },

    // 3 — Comunicar
    3: {
      signalIds: ["communicating"],
      dimension: "Actividades",
      strength: 1.0,

      areas: [
        { area: "A7", weight: -1.0 },
        { area: "A9", weight: -0.5 },
        { area: "A10", weight: -0.6 },
      ],
    },

    // 4 — Organizar
    4: {
      signalIds: ["organizing"],
      dimension: "Actividades",
      strength: 1.0,

      areas: [
        { area: "A5", weight: -1.0 },
        { area: "A6", weight: -0.5 },
        { area: "A7", weight: -0.5 },
      ],
    },

    // 5 — Construir
    5: {
      signalIds: ["building"],
      dimension: "Actividades",
      strength: 1.0,

      areas: [
        { area: "A11", weight: -1.0 },
        { area: "A1", weight: -0.5 },
      ],
    },

    // 6 — Liderar
    6: {
      signalIds: ["leading"],
      dimension: "Actividades",
      strength: 1.0,

      areas: [
        { area: "A5", weight: -1.0 },
        { area: "A7", weight: -0.5 },
      ],
    },

    // 7 — Crear
    7: {
      signalIds: ["creating"],
      dimension: "Actividades",
      strength: 1.0,

      areas: [
        { area: "A8", weight: -1.0 },
        { area: "A7", weight: -0.4 },
        { area: "A1", weight: -0.3 },
      ],
    },
  },


  // ============================================================
  // ENTORNO
  // ============================================================

  discard_environment_01: {

    // 0 — Autonomía
    0: {
      signalIds: ["independence"],
      dimension: "Entorno",
      strength: 1.0,

      areas: [
        { area: "A5", weight: -0.7 },
        { area: "A8", weight: -0.7 },
        { area: "A1", weight: -0.4 },
      ],
    },

    // 1 — Trabajo en equipo
    1: {
      signalIds: ["teamwork"],
      dimension: "Entorno",
      strength: 1.0,

      areas: [
        { area: "A5", weight: -0.7 },
        { area: "A7", weight: -0.7 },
        { area: "A9", weight: -0.8 },
      ],
    },

    // 2 — Entorno estructurado
    2: {
      signalIds: ["structured_environment"],
      dimension: "Entorno",
      strength: 1.0,

      areas: [
        { area: "A6", weight: -0.6 },
        { area: "A3", weight: -0.5 },
        { area: "A10", weight: -0.5 },
        { area: "A11", weight: -0.5 },
      ],
    },

    // 3 — Entorno dinámico
    3: {
      signalIds: ["dynamic_environment"],
      dimension: "Entorno",
      strength: 1.0,

      areas: [
        { area: "A5", weight: -0.7 },
        { area: "A7", weight: -0.7 },
        { area: "A8", weight: -0.6 },
      ],
    },

    // 4 — Entorno tecnológico
    4: {
      signalIds: ["technical_environment"],
      dimension: "Entorno",
      strength: 1.0,

      areas: [
        { area: "A1", weight: -1.0 },
        { area: "A11", weight: -0.6 },
        { area: "A2", weight: -0.3 },
      ],
    },

    // 5 — Entorno interpersonal
    5: {
      signalIds: ["people_environment"],
      dimension: "Entorno",
      strength: 1.0,

      areas: [
        { area: "A3", weight: -0.8 },
        { area: "A4", weight: -0.8 },
        { area: "A9", weight: -0.8 },
        { area: "A10", weight: -0.6 },
      ],
    },
  },


  // ============================================================
  // MOTIVACIONES
  // ============================================================

  discard_motivation_01: {

    // 0 — Logro
    0: {
      signalIds: ["achievement"],
      dimension: "Motivaciones",
      strength: 1.0,

      areas: [
        { area: "A5", weight: -0.6 },
        { area: "A1", weight: -0.5 },
        { area: "A6", weight: -0.5 },
        { area: "A11", weight: -0.4 },
      ],
    },

    // 1 — Aprendizaje
    1: {
      signalIds: ["learning"],
      dimension: "Motivaciones",
      strength: 1.0,

      areas: [
        { area: "A2", weight: -0.8 },
        { area: "A1", weight: -0.6 },
        { area: "A3", weight: -0.5 },
        { area: "A4", weight: -0.5 },
      ],
    },

    // 2 — Impacto
    2: {
      signalIds: ["impact"],
      dimension: "Motivaciones",
      strength: 1.0,

      areas: [
        { area: "A3", weight: -0.9 },
        { area: "A4", weight: -0.9 },
        { area: "A9", weight: -0.9 },
        { area: "A10", weight: -0.8 },
        { area: "A12", weight: -0.5 },
      ],
    },

    // 3 — Éxito económico
    3: {
      signalIds: ["financial_success"],
      dimension: "Motivaciones",
      strength: 1.0,

      areas: [
        { area: "A5", weight: -0.8 },
        { area: "A6", weight: -1.0 },
        { area: "A7", weight: -0.4 },
      ],
    },

    // 4 — Reconocimiento
    4: {
      signalIds: ["recognition"],
      dimension: "Motivaciones",
      strength: 1.0,

      areas: [
        { area: "A5", weight: -0.5 },
        { area: "A7", weight: -0.6 },
        { area: "A8", weight: -0.6 },
      ],
    },

    // 5 — Desafío
    5: {
      signalIds: ["challenge"],
      dimension: "Motivaciones",
      strength: 1.0,

      areas: [
        { area: "A1", weight: -0.7 },
        { area: "A2", weight: -0.6 },
        { area: "A6", weight: -0.6 },
        { area: "A11", weight: -0.6 },
      ],
    },

    // 6 — Independencia
    6: {
      signalIds: ["independence_motivation"],
      dimension: "Motivaciones",
      strength: 1.0,

      areas: [
        { area: "A5", weight: -0.7 },
        { area: "A8", weight: -0.6 },
        { area: "A1", weight: -0.4 },
        { area: "A7", weight: -0.4 },
      ],
    },
  },


  // ============================================================
  // VALORES
  // ============================================================

  discard_values_01: {

    // 0 — Estabilidad
    0: {
      signalIds: ["stability"],
      dimension: "Valores",
      strength: 1.0,

      areas: [
        { area: "A6", weight: -0.6 },
        { area: "A3", weight: -0.5 },
        { area: "A9", weight: -0.5 },
        { area: "A10", weight: -0.5 },
        { area: "A11", weight: -0.5 },
      ],
    },

    // 1 — Libertad
    1: {
      signalIds: ["freedom"],
      dimension: "Valores",
      strength: 1.0,

      areas: [
        { area: "A5", weight: -0.7 },
        { area: "A8", weight: -0.6 },
        { area: "A1", weight: -0.4 },
        { area: "A7", weight: -0.4 },
      ],
    },

    // 2 — Crecimiento
    2: {
      signalIds: ["growth"],
      dimension: "Valores",
      strength: 1.0,

      areas: [
        { area: "A1", weight: -0.5 },
        { area: "A2", weight: -0.7 },
        { area: "A5", weight: -0.5 },
        { area: "A3", weight: -0.4 },
        { area: "A4", weight: -0.4 },
      ],
    },

    // 3 — Equilibrio
    3: {
      signalIds: ["work_life_balance"],
      dimension: "Valores",
      strength: 1.0,

      areas: [
        { area: "A3", weight: -0.5 },
        { area: "A4", weight: -0.5 },
        { area: "A9", weight: -0.5 },
        { area: "A6", weight: -0.4 },
      ],
    },

    // 4 — Servicio
    4: {
      signalIds: ["service"],
      dimension: "Valores",
      strength: 1.0,

      areas: [
        { area: "A3", weight: -0.9 },
        { area: "A4", weight: -0.9 },
        { area: "A9", weight: -0.9 },
        { area: "A10", weight: -0.7 },
      ],
    },

    // 5 — Innovación
    5: {
      signalIds: ["innovation"],
      dimension: "Valores",
      strength: 1.0,

      areas: [
        { area: "A1", weight: -0.7 },
        { area: "A5", weight: -0.5 },
        { area: "A7", weight: -0.5 },
        { area: "A8", weight: -0.7 },
      ],
    },

    // 6 — Excelencia
    6: {
      signalIds: ["excellence"],
      dimension: "Valores",
      strength: 1.0,

      areas: [
        { area: "A1", weight: -0.5 },
        { area: "A2", weight: -0.5 },
        { area: "A6", weight: -0.5 },
        { area: "A11", weight: -0.5 },
      ],
    },

    // 7 — Integridad
    7: {
      signalIds: ["integrity"],
      dimension: "Valores",
      strength: 1.0,

      areas: [
        { area: "A10", weight: -0.8 },
        { area: "A3", weight: -0.5 },
        { area: "A4", weight: -0.5 },
        { area: "A9", weight: -0.5 },
      ],
    },
  },

};