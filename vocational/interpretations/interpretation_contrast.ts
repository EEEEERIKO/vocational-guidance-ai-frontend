// src/vocational/interpretations/interpretation_contrast.ts

import {
  Dimension,
  VocationalArea,
  SignalId,
} from "../types";


// ============================================================
// TIPOS
// ============================================================

/**
 * Representa cuánto favorece una respuesta a cada área
 * vocacional dentro de un contraste.
 *
 * Ejemplo:
 *
 * A1 → 1.0
 * A8 → 0.25
 *
 * significa que la respuesta favorece principalmente
 * a A1 frente a A8.
 */
export interface ContrastAreaWeight {
  area: VocationalArea;
  weight: number;
}


/**
 * Interpretación de una respuesta de contraste.
 *
 * Una respuesta:
 *
 * 1. pertenece a una dimensión
 * 2. puede activar una o varias señales
 * 3. distribuye evidencia entre las áreas competidoras
 */
export interface ContrastAnswerInterpretation {

  signalIds: SignalId[];

  dimension: Dimension;

  areas: ContrastAreaWeight[];

  /**
   * Fuerza global de la evidencia.
   *
   * Exploración → normalmente 0.8
   * Contraste → normalmente 1.0
   */
  strength: number;
}


// ============================================================
// BANCO DE INTERPRETACIONES
// ============================================================

/**
 * Estas interpretaciones son INTENCIONALMENTE generales.
 *
 * El motor adaptativo deberá combinar estas preferencias
 * con las áreas que realmente estén compitiendo.
 *
 * La estructura permite reutilizar una misma pregunta
 * para diferentes pares o grupos de áreas.
 */
export const CONTRAST_INTERPRETATIONS:
  Record<
    string,
    Record<number, ContrastAnswerInterpretation>
  > = {


  // ============================================================
  // INTERESES
  // ============================================================

  contrast_interests_01: {

    // 0 — Desarrollar una solución tecnológica
    0: {
      signalIds: ["technical_curiosity"],
      dimension: "Intereses",
      strength: 1.0,
      areas: [
        { area: "A1", weight: 1.0 },
        { area: "A11", weight: 0.7 },
        { area: "A2", weight: 0.4 },
      ],
    },

    // 1 — Investigar y comprender cómo funciona algo
    1: {
      signalIds: ["scientific_curiosity"],
      dimension: "Intereses",
      strength: 1.0,
      areas: [
        { area: "A2", weight: 1.0 },
        { area: "A1", weight: 0.4 },
        { area: "A12", weight: 0.7 },
      ],
    },

    // 2 — Diseñar una experiencia o producto creativo
    2: {
      signalIds: ["creative_interest"],
      dimension: "Intereses",
      strength: 1.0,
      areas: [
        { area: "A8", weight: 1.0 },
        { area: "A7", weight: 0.7 },
        { area: "A1", weight: 0.4 },
      ],
    },

    // 3 — Crear una estrategia para una organización
    3: {
      signalIds: ["business_interest"],
      dimension: "Intereses",
      strength: 1.0,
      areas: [
        { area: "A5", weight: 1.0 },
        { area: "A7", weight: 0.7 },
        { area: "A6", weight: 0.4 },
      ],
    },

    // 4 — Analizar información para encontrar una oportunidad
    4: {
      signalIds: ["financial_interest"],
      dimension: "Intereses",
      strength: 1.0,
      areas: [
        { area: "A6", weight: 1.0 },
        { area: "A5", weight: 0.7 },
        { area: "A2", weight: 0.4 },
      ],
    },

    // 5 — Desarrollar una iniciativa para ayudar
    5: {
      signalIds: ["human_interest"],
      dimension: "Intereses",
      strength: 1.0,
      areas: [
        { area: "A3", weight: 1.0 },
        { area: "A4", weight: 0.9 },
        { area: "A9", weight: 0.8 },
        { area: "A10", weight: 0.6 },
      ],
    },
  },


  // ============================================================
  // HABILIDADES
  // ============================================================

  contrast_skills_01: {

    // 0 — Resolver la parte técnica
    0: {
      signalIds: ["technical_ability"],
      dimension: "Habilidades",
      strength: 1.0,
      areas: [
        { area: "A1", weight: 1.0 },
        { area: "A11", weight: 0.9 },
        { area: "A2", weight: 0.4 },
      ],
    },

    // 1 — Analizar información
    1: {
      signalIds: ["analytical_ability"],
      dimension: "Habilidades",
      strength: 1.0,
      areas: [
        { area: "A2", weight: 1.0 },
        { area: "A6", weight: 0.9 },
        { area: "A1", weight: 0.6 },
        { area: "A10", weight: 0.5 },
      ],
    },

    // 2 — Diseñar una solución original
    2: {
      signalIds: ["creative_ability"],
      dimension: "Habilidades",
      strength: 1.0,
      areas: [
        { area: "A8", weight: 1.0 },
        { area: "A7", weight: 0.7 },
        { area: "A5", weight: 0.6 },
        { area: "A1", weight: 0.4 },
      ],
    },

    // 3 — Organizar el trabajo
    3: {
      signalIds: ["organizational_ability"],
      dimension: "Habilidades",
      strength: 1.0,
      areas: [
        { area: "A5", weight: 1.0 },
        { area: "A6", weight: 0.7 },
        { area: "A9", weight: 0.6 },
        { area: "A7", weight: 0.6 },
      ],
    },

    // 4 — Explicar ideas
    4: {
      signalIds: ["communication_ability"],
      dimension: "Habilidades",
      strength: 1.0,
      areas: [
        { area: "A7", weight: 1.0 },
        { area: "A9", weight: 0.8 },
        { area: "A10", weight: 0.7 },
        { area: "A4", weight: 0.6 },
      ],
    },

    // 5 — Comprender necesidades
    5: {
      signalIds: ["interpersonal_ability"],
      dimension: "Habilidades",
      strength: 1.0,
      areas: [
        { area: "A4", weight: 1.0 },
        { area: "A9", weight: 0.9 },
        { area: "A3", weight: 0.8 },
        { area: "A10", weight: 0.7 },
      ],
    },
  },


  // ============================================================
  // PENSAMIENTO
  // ============================================================

  contrast_thinking_01: {

    // 0 — Encontrar la causa de un problema
    0: {
      signalIds: ["structured_thinking"],
      dimension: "Pensamiento",
      strength: 1.0,
      areas: [
        { area: "A1", weight: 1.0 },
        { area: "A2", weight: 0.9 },
        { area: "A11", weight: 0.8 },
      ],
    },

    // 1 — Analizar información contradictoria
    1: {
      signalIds: ["critical_thinking"],
      dimension: "Pensamiento",
      strength: 1.0,
      areas: [
        { area: "A10", weight: 1.0 },
        { area: "A2", weight: 0.9 },
        { area: "A6", weight: 0.8 },
      ],
    },

    // 2 — Diseñar una solución diferente
    2: {
      signalIds: ["creative_thinking"],
      dimension: "Pensamiento",
      strength: 1.0,
      areas: [
        { area: "A8", weight: 1.0 },
        { area: "A7", weight: 0.8 },
        { area: "A5", weight: 0.7 },
      ],
    },

    // 3 — Encontrar una solución práctica
    3: {
      signalIds: ["practical_thinking"],
      dimension: "Pensamiento",
      strength: 1.0,
      areas: [
        { area: "A11", weight: 1.0 },
        { area: "A1", weight: 0.8 },
        { area: "A5", weight: 0.7 },
      ],
    },

    // 4 — Comprender relaciones dentro de un modelo
    4: {
      signalIds: ["abstract_thinking"],
      dimension: "Pensamiento",
      strength: 1.0,
      areas: [
        { area: "A2", weight: 1.0 },
        { area: "A1", weight: 0.9 },
        { area: "A6", weight: 0.8 },
        { area: "A11", weight: 0.8 },
      ],
    },

    // 5 — Comprender necesidades de personas
    5: {
      signalIds: ["people_oriented_thinking"],
      dimension: "Pensamiento",
      strength: 1.0,
      areas: [
        { area: "A4", weight: 1.0 },
        { area: "A3", weight: 0.9 },
        { area: "A9", weight: 0.9 },
        { area: "A10", weight: 0.7 },
      ],
    },
  },


  // ============================================================
  // ACTIVIDADES
  // ============================================================

  contrast_activities_01: {

    // 0 — Construir y hacer funcionar una solución
    0: {
      signalIds: ["building"],
      dimension: "Actividades",
      strength: 1.0,
      areas: [
        { area: "A11", weight: 1.0 },
        { area: "A1", weight: 0.9 },
        { area: "A8", weight: 0.5 },
      ],
    },

    // 1 — Investigar antes de decidir
    1: {
      signalIds: ["researching"],
      dimension: "Actividades",
      strength: 1.0,
      areas: [
        { area: "A2", weight: 1.0 },
        { area: "A6", weight: 0.8 },
        { area: "A10", weight: 0.6 },
        { area: "A12", weight: 0.6 },
      ],
    },

    // 2 — Diseñar y crear
    2: {
      signalIds: ["creating"],
      dimension: "Actividades",
      strength: 1.0,
      areas: [
        { area: "A8", weight: 1.0 },
        { area: "A7", weight: 0.7 },
        { area: "A1", weight: 0.5 },
      ],
    },

    // 3 — Analizar problemas y encontrar soluciones
    3: {
      signalIds: ["problem_solving"],
      dimension: "Actividades",
      strength: 1.0,
      areas: [
        { area: "A1", weight: 1.0 },
        { area: "A2", weight: 0.9 },
        { area: "A6", weight: 0.8 },
        { area: "A11", weight: 0.8 },
      ],
    },

    // 4 — Organizar y coordinar
    4: {
      signalIds: ["organizing"],
      dimension: "Actividades",
      strength: 1.0,
      areas: [
        { area: "A5", weight: 1.0 },
        { area: "A9", weight: 0.7 },
        { area: "A6", weight: 0.6 },
        { area: "A7", weight: 0.6 },
      ],
    },

    // 5 — Comunicar ideas
    5: {
      signalIds: ["communicating"],
      dimension: "Actividades",
      strength: 1.0,
      areas: [
        { area: "A7", weight: 1.0 },
        { area: "A9", weight: 0.8 },
        { area: "A10", weight: 0.7 },
        { area: "A4", weight: 0.6 },
      ],
    },

    // 6 — Ayudar directamente
    6: {
      signalIds: ["helping"],
      dimension: "Actividades",
      strength: 1.0,
      areas: [
        { area: "A3", weight: 1.0 },
        { area: "A4", weight: 0.9 },
        { area: "A9", weight: 0.9 },
        { area: "A10", weight: 0.7 },
      ],
    },
  },


  // ============================================================
  // ENTORNO
  // ============================================================

  contrast_environment_01: {

    // 0 — Autonomía
    0: {
      signalIds: ["independence"],
      dimension: "Entorno",
      strength: 1.0,
      areas: [
        { area: "A5", weight: 1.0 },
        { area: "A8", weight: 0.8 },
        { area: "A1", weight: 0.6 },
        { area: "A7", weight: 0.6 },
      ],
    },

    // 1 — Colaboración
    1: {
      signalIds: ["teamwork"],
      dimension: "Entorno",
      strength: 1.0,
      areas: [
        { area: "A9", weight: 1.0 },
        { area: "A4", weight: 0.9 },
        { area: "A7", weight: 0.8 },
        { area: "A3", weight: 0.8 },
      ],
    },

    // 2 — Estructura
    2: {
      signalIds: ["structured_environment"],
      dimension: "Entorno",
      strength: 1.0,
      areas: [
        { area: "A6", weight: 0.8 },
        { area: "A10", weight: 0.8 },
        { area: "A11", weight: 0.7 },
        { area: "A2", weight: 0.7 },
      ],
    },

    // 3 — Dinamismo
    3: {
      signalIds: ["dynamic_environment"],
      dimension: "Entorno",
      strength: 1.0,
      areas: [
        { area: "A5", weight: 1.0 },
        { area: "A7", weight: 0.9 },
        { area: "A8", weight: 0.8 },
        { area: "A1", weight: 0.7 },
      ],
    },

    // 4 — Tecnología
    4: {
      signalIds: ["technical_environment"],
      dimension: "Entorno",
      strength: 1.0,
      areas: [
        { area: "A1", weight: 1.0 },
        { area: "A11", weight: 0.8 },
        { area: "A2", weight: 0.6 },
        { area: "A6", weight: 0.5 },
      ],
    },

    // 5 — Contacto con personas
    5: {
      signalIds: ["people_environment"],
      dimension: "Entorno",
      strength: 1.0,
      areas: [
        { area: "A3", weight: 1.0 },
        { area: "A4", weight: 1.0 },
        { area: "A9", weight: 0.9 },
        { area: "A10", weight: 0.8 },
      ],
    },
  },


  // ============================================================
  // MOTIVACIONES
  // ============================================================

  contrast_motivation_01: {

    // 0 — Resultado difícil
    0: {
      signalIds: ["achievement"],
      dimension: "Motivaciones",
      strength: 1.0,
      areas: [
        { area: "A5", weight: 1.0 },
        { area: "A1", weight: 0.8 },
        { area: "A6", weight: 0.7 },
        { area: "A11", weight: 0.7 },
      ],
    },

    // 1 — Aprender
    1: {
      signalIds: ["learning"],
      dimension: "Motivaciones",
      strength: 1.0,
      areas: [
        { area: "A2", weight: 1.0 },
        { area: "A1", weight: 0.8 },
        { area: "A3", weight: 0.7 },
        { area: "A8", weight: 0.7 },
      ],
    },

    // 2 — Generar una mejora para otros
    2: {
      signalIds: ["impact"],
      dimension: "Motivaciones",
      strength: 1.0,
      areas: [
        { area: "A3", weight: 1.0 },
        { area: "A4", weight: 1.0 },
        { area: "A9", weight: 0.9 },
        { area: "A10", weight: 0.8 },
        { area: "A12", weight: 0.6 },
      ],
    },

    // 3 — Crecimiento económico
    3: {
      signalIds: ["financial_success"],
      dimension: "Motivaciones",
      strength: 1.0,
      areas: [
        { area: "A5", weight: 1.0 },
        { area: "A6", weight: 0.9 },
        { area: "A7", weight: 0.5 },
      ],
    },

    // 4 — Reconocimiento
    4: {
      signalIds: ["recognition"],
      dimension: "Motivaciones",
      strength: 1.0,
      areas: [
        { area: "A5", weight: 1.0 },
        { area: "A7", weight: 0.8 },
        { area: "A8", weight: 0.8 },
        { area: "A1", weight: 0.5 },
      ],
    },

    // 5 — Superar un desafío
    5: {
      signalIds: ["challenge"],
      dimension: "Motivaciones",
      strength: 1.0,
      areas: [
        { area: "A1", weight: 1.0 },
        { area: "A2", weight: 0.8 },
        { area: "A6", weight: 0.7 },
        { area: "A11", weight: 0.8 },
      ],
    },

    // 6 — Libertad
    6: {
      signalIds: ["independence_motivation"],
      dimension: "Motivaciones",
      strength: 1.0,
      areas: [
        { area: "A5", weight: 0.9 },
        { area: "A8", weight: 0.9 },
        { area: "A7", weight: 0.7 },
        { area: "A1", weight: 0.6 },
      ],
    },
  },


  // ============================================================
  // VALORES
  // ============================================================

  contrast_values_01: {

    // 0 — Estabilidad
    0: {
      signalIds: ["stability"],
      dimension: "Valores",
      strength: 1.0,
      areas: [
        { area: "A6", weight: 0.9 },
        { area: "A3", weight: 0.8 },
        { area: "A9", weight: 0.8 },
        { area: "A10", weight: 0.8 },
        { area: "A11", weight: 0.7 },
      ],
    },

    // 1 — Libertad
    1: {
      signalIds: ["freedom"],
      dimension: "Valores",
      strength: 1.0,
      areas: [
        { area: "A5", weight: 0.9 },
        { area: "A8", weight: 0.9 },
        { area: "A7", weight: 0.7 },
        { area: "A1", weight: 0.6 },
      ],
    },

    // 2 — Crecimiento
    2: {
      signalIds: ["growth"],
      dimension: "Valores",
      strength: 1.0,
      areas: [
        { area: "A2", weight: 1.0 },
        { area: "A1", weight: 0.8 },
        { area: "A8", weight: 0.8 },
        { area: "A5", weight: 0.7 },
      ],
    },

    // 3 — Equilibrio
    3: {
      signalIds: ["work_life_balance"],
      dimension: "Valores",
      strength: 1.0,
      areas: [
        { area: "A9", weight: 0.9 },
        { area: "A3", weight: 0.8 },
        { area: "A4", weight: 0.8 },
        { area: "A10", weight: 0.7 },
      ],
    },

    // 4 — Servicio
    4: {
      signalIds: ["service"],
      dimension: "Valores",
      strength: 1.0,
      areas: [
        { area: "A3", weight: 1.0 },
        { area: "A4", weight: 1.0 },
        { area: "A9", weight: 0.9 },
        { area: "A10", weight: 0.8 },
        { area: "A12", weight: 0.5 },
      ],
    },

    // 5 — Innovación
    5: {
      signalIds: ["innovation"],
      dimension: "Valores",
      strength: 1.0,
      areas: [
        { area: "A8", weight: 1.0 },
        { area: "A1", weight: 0.8 },
        { area: "A7", weight: 0.8 },
        { area: "A5", weight: 0.7 },
        { area: "A11", weight: 0.6 },
      ],
    },

    // 6 — Excelencia
    6: {
      signalIds: ["excellence"],
      dimension: "Valores",
      strength: 1.0,
      areas: [
        { area: "A1", weight: 0.9 },
        { area: "A2", weight: 0.9 },
        { area: "A6", weight: 0.8 },
        { area: "A11", weight: 0.8 },
        { area: "A5", weight: 0.7 },
      ],
    },

    // 7 — Integridad
    7: {
      signalIds: ["integrity"],
      dimension: "Valores",
      strength: 1.0,
      areas: [
        { area: "A10", weight: 1.0 },
        { area: "A3", weight: 0.8 },
        { area: "A4", weight: 0.8 },
        { area: "A9", weight: 0.8 },
        { area: "A5", weight: 0.6 },
      ],
    },
  },

};