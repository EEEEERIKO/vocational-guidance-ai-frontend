// src/vocational/interpretations/interpretation_exploration.ts
import {
  Dimension,
  VocationalArea,
  SignalId,
} from "../types";

// ============================================================
// TIPOS
// ============================================================

export interface ExplorationAreaWeight {
  area: VocationalArea;
  weight: number;
}


export interface ExplorationAnswerInterpretation {
  signalIds: SignalId[];

  dimension: Dimension;

  areas: ExplorationAreaWeight[];

  /**
   * Fuerza global de la evidencia.
   *
   * Exploración → normalmente 0.8
   */
  strength: number;
}
export const EXPLORATION_INTERPRETATIONS:
  Record<string, ExplorationAnswerInterpretation[]> = {
  // ============================================================
  // INTERESES
  // ============================================================

  exploration_interests_01: [

    // 0 — Tecnología y computación
    {
      signalIds: ["technical_curiosity"],
      dimension: "Intereses",
      strength: 0.8,
      areas: [
        { area: "A1", weight: 1.0 },
        { area: "A11", weight: 0.7 },
        { area: "A2", weight: 0.4 },
      ],
    },

    // 1 — Ciencia e investigación
    {
      signalIds: ["scientific_curiosity"],
      dimension: "Intereses",
      strength: 0.8,
      areas: [
        { area: "A2", weight: 1.0 },
        { area: "A1", weight: 0.4 },
        { area: "A12", weight: 0.7 },
      ],
    },

    // 2 — Salud y bienestar
    {
      signalIds: ["human_interest"],
      dimension: "Intereses",
      strength: 0.8,
      areas: [
        { area: "A3", weight: 1.0 },
        { area: "A9", weight: 0.7 },
        { area: "A4", weight: 0.6 },
      ],
    },

    // 3 — Personas y comportamiento
    {
      signalIds: ["human_interest"],
      dimension: "Intereses",
      strength: 0.8,
      areas: [
        { area: "A4", weight: 1.0 },
        { area: "A9", weight: 0.8 },
        { area: "A10", weight: 0.7 },
        { area: "A3", weight: 0.6 },
      ],
    },

    // 4 — Negocios y emprendimiento
    {
      signalIds: ["business_interest"],
      dimension: "Intereses",
      strength: 0.8,
      areas: [
        { area: "A5", weight: 1.0 },
        { area: "A7", weight: 0.6 },
        { area: "A6", weight: 0.5 },
      ],
    },

    // 5 — Economía y finanzas
    {
      signalIds: ["financial_interest"],
      dimension: "Intereses",
      strength: 0.8,
      areas: [
        { area: "A6", weight: 1.0 },
        { area: "A5", weight: 0.7 },
        { area: "A2", weight: 0.4 },
      ],
    },

    // 6 — Comunicación y medios
    {
      signalIds: ["communication_interest"],
      dimension: "Intereses",
      strength: 0.8,
      areas: [
        { area: "A7", weight: 1.0 },
        { area: "A10", weight: 0.7 },
        { area: "A9", weight: 0.6 },
      ],
    },

    // 7 — Arte y diseño
    {
      signalIds: ["creative_interest"],
      dimension: "Intereses",
      strength: 0.8,
      areas: [
        { area: "A8", weight: 1.0 },
        { area: "A7", weight: 0.7 },
        { area: "A1", weight: 0.4 },
      ],
    },

    // 8 — Educación y desarrollo humano
    {
      signalIds: [
        "human_interest",
        "communication_interest",
      ],
      dimension: "Intereses",
      strength: 0.8,
      areas: [
        { area: "A9", weight: 1.0 },
        { area: "A4", weight: 0.8 },
        { area: "A3", weight: 0.6 },
        { area: "A7", weight: 0.5 },
      ],
    },

    // 9 — Derecho y sociedad
    {
      signalIds: ["social_interest"],
      dimension: "Intereses",
      strength: 0.8,
      areas: [
        { area: "A10", weight: 1.0 },
        { area: "A4", weight: 0.7 },
        { area: "A9", weight: 0.6 },
      ],
    },

    // 10 — Ingeniería y construcción
    {
      signalIds: ["spatial_interest"],
      dimension: "Intereses",
      strength: 0.8,
      areas: [
        { area: "A11", weight: 1.0 },
        { area: "A1", weight: 0.7 },
        { area: "A8", weight: 0.5 },
      ],
    },

    // 11 — Naturaleza y medio ambiente
    {
      signalIds: ["environmental_interest"],
      dimension: "Intereses",
      strength: 0.8,
      areas: [
        { area: "A12", weight: 1.0 },
        { area: "A2", weight: 0.7 },
        { area: "A11", weight: 0.5 },
      ],
    },
  ],


  // ============================================================
  // HABILIDADES
  // ============================================================

  exploration_skills_01: [

    // 0 — Encontrar la causa y plantear una solución
    {
      signalIds: [
        "logical_reasoning",
        "analytical_ability",
      ],
      dimension: "Habilidades",
      strength: 0.8,
      areas: [
        { area: "A1", weight: 1.0 },
        { area: "A2", weight: 0.8 },
        { area: "A6", weight: 0.7 },
        { area: "A11", weight: 0.7 },
      ],
    },

    // 1 — Revisar información y descubrir patrones
    {
      signalIds: ["analytical_ability"],
      dimension: "Habilidades",
      strength: 0.8,
      areas: [
        { area: "A2", weight: 1.0 },
        { area: "A6", weight: 0.8 },
        { area: "A1", weight: 0.7 },
        { area: "A10", weight: 0.6 },
      ],
    },

    // 2 — Proponer diferentes formas de abordar la tarea
    {
      signalIds: ["creative_ability"],
      dimension: "Habilidades",
      strength: 0.8,
      areas: [
        { area: "A8", weight: 1.0 },
        { area: "A7", weight: 0.7 },
        { area: "A5", weight: 0.6 },
        { area: "A1", weight: 0.5 },
      ],
    },

    // 3 — Explicar qué hacer y por qué
    {
      signalIds: ["communication_ability"],
      dimension: "Habilidades",
      strength: 0.8,
      areas: [
        { area: "A7", weight: 1.0 },
        { area: "A9", weight: 0.8 },
        { area: "A10", weight: 0.7 },
        { area: "A4", weight: 0.6 },
      ],
    },

    // 4 — Entender las necesidades de las personas
    {
      signalIds: ["interpersonal_ability"],
      dimension: "Habilidades",
      strength: 0.8,
      areas: [
        { area: "A3", weight: 1.0 },
        { area: "A4", weight: 0.9 },
        { area: "A9", weight: 0.9 },
        { area: "A10", weight: 0.7 },
      ],
    },

    // 5 — Organizar el trabajo
    {
      signalIds: ["organizational_ability"],
      dimension: "Habilidades",
      strength: 0.8,
      areas: [
        { area: "A5", weight: 1.0 },
        { area: "A6", weight: 0.7 },
        { area: "A9", weight: 0.6 },
        { area: "A7", weight: 0.6 },
      ],
    },

    // 6 — Coordinar personas
    {
      signalIds: ["leadership_ability"],
      dimension: "Habilidades",
      strength: 0.8,
      areas: [
        { area: "A5", weight: 1.0 },
        { area: "A7", weight: 0.7 },
        { area: "A9", weight: 0.7 },
        { area: "A10", weight: 0.6 },
      ],
    },

    // 7 — Construir o configurar la parte técnica
    {
      signalIds: ["technical_ability"],
      dimension: "Habilidades",
      strength: 0.8,
      areas: [
        { area: "A1", weight: 1.0 },
        { area: "A11", weight: 0.9 },
        { area: "A2", weight: 0.5 },
      ],
    },
  ],


  // ============================================================
  // PENSAMIENTO
  // ============================================================

  exploration_thinking_01: [

    // 0 — Ordenar el problema y encontrar una secuencia
    {
      signalIds: ["structured_thinking"],
      dimension: "Pensamiento",
      strength: 0.8,
      areas: [
        { area: "A1", weight: 1.0 },
        { area: "A6", weight: 0.8 },
        { area: "A11", weight: 0.8 },
        { area: "A2", weight: 0.7 },
      ],
    },

    // 1 — Buscar datos y relaciones
    {
      signalIds: ["analytical_ability"],
      dimension: "Pensamiento",
      strength: 0.8,
      areas: [
        { area: "A2", weight: 1.0 },
        { area: "A6", weight: 0.9 },
        { area: "A1", weight: 0.7 },
        { area: "A10", weight: 0.6 },
      ],
    },

    // 2 — Cuestionar explicaciones
    {
      signalIds: ["critical_thinking"],
      dimension: "Pensamiento",
      strength: 0.8,
      areas: [
        { area: "A10", weight: 1.0 },
        { area: "A2", weight: 0.9 },
        { area: "A6", weight: 0.7 },
        { area: "A1", weight: 0.6 },
      ],
    },

    // 3 — Imaginar posibilidades nuevas
    {
      signalIds: ["creative_thinking"],
      dimension: "Pensamiento",
      strength: 0.8,
      areas: [
        { area: "A8", weight: 1.0 },
        { area: "A7", weight: 0.7 },
        { area: "A5", weight: 0.6 },
        { area: "A1", weight: 0.5 },
      ],
    },

    // 4 — Probar una alternativa hasta encontrar una solución
    {
      signalIds: ["practical_thinking"],
      dimension: "Pensamiento",
      strength: 0.8,
      areas: [
        { area: "A11", weight: 1.0 },
        { area: "A1", weight: 0.9 },
        { area: "A5", weight: 0.7 },
        { area: "A6", weight: 0.6 },
      ],
    },

    // 5 — Construir un modelo de relaciones
    {
      signalIds: ["abstract_thinking"],
      dimension: "Pensamiento",
      strength: 0.8,
      areas: [
        { area: "A2", weight: 1.0 },
        { area: "A1", weight: 0.9 },
        { area: "A6", weight: 0.8 },
        { area: "A11", weight: 0.7 },
      ],
    },

    // 6 — Comprender necesidades y perspectivas
    {
      signalIds: ["people_oriented_thinking"],
      dimension: "Pensamiento",
      strength: 0.8,
      areas: [
        { area: "A4", weight: 1.0 },
        { area: "A3", weight: 0.9 },
        { area: "A9", weight: 0.9 },
        { area: "A10", weight: 0.7 },
      ],
    },
  ],


  // ============================================================
  // ACTIVIDADES
  // ============================================================

  exploration_activities_01: [

    // 0 — Crear una aplicación
    {
      signalIds: ["creating"],
      dimension: "Actividades",
      strength: 0.8,
      areas: [
        { area: "A1", weight: 1.0 },
        { area: "A8", weight: 0.6 },
        { area: "A11", weight: 0.5 },
      ],
    },

    // 1 — Investigar
    {
      signalIds: ["researching"],
      dimension: "Actividades",
      strength: 0.8,
      areas: [
        { area: "A2", weight: 1.0 },
        { area: "A6", weight: 0.8 },
        { area: "A12", weight: 0.7 },
        { area: "A10", weight: 0.5 },
      ],
    },

    // 2 — Ayudar a mejorar la salud
    {
      signalIds: ["helping"],
      dimension: "Actividades",
      strength: 0.8,
      areas: [
        { area: "A3", weight: 1.0 },
        { area: "A9", weight: 0.8 },
        { area: "A4", weight: 0.7 },
      ],
    },

    // 3 — Comprender comportamiento
    {
      signalIds: ["researching"],
      dimension: "Actividades",
      strength: 0.8,
      areas: [
        { area: "A4", weight: 1.0 },
        { area: "A10", weight: 0.8 },
        { area: "A9", weight: 0.7 },
      ],
    },

    // 4 — Crear un negocio
    {
      signalIds: ["leading"],
      dimension: "Actividades",
      strength: 0.8,
      areas: [
        { area: "A5", weight: 1.0 },
        { area: "A7", weight: 0.6 },
        { area: "A6", weight: 0.5 },
      ],
    },

    // 5 — Analizar datos
    {
      signalIds: ["problem_solving"],
      dimension: "Actividades",
      strength: 0.8,
      areas: [
        { area: "A6", weight: 1.0 },
        { area: "A2", weight: 0.8 },
        { area: "A1", weight: 0.7 },
      ],
    },

    // 6 — Crear una campaña
    {
      signalIds: ["communicating"],
      dimension: "Actividades",
      strength: 0.8,
      areas: [
        { area: "A7", weight: 1.0 },
        { area: "A5", weight: 0.6 },
        { area: "A10", weight: 0.6 },
      ],
    },

    // 7 — Diseñar algo visual
    {
      signalIds: ["creating"],
      dimension: "Actividades",
      strength: 0.8,
      areas: [
        { area: "A8", weight: 1.0 },
        { area: "A7", weight: 0.7 },
        { area: "A1", weight: 0.4 },
      ],
    },

    // 8 — Enseñar
    {
      signalIds: ["helping"],
      dimension: "Actividades",
      strength: 0.8,
      areas: [
        { area: "A9", weight: 1.0 },
        { area: "A4", weight: 0.8 },
        { area: "A3", weight: 0.7 },
        { area: "A7", weight: 0.5 },
      ],
    },

    // 9 — Analizar un problema social
    {
      signalIds: ["communicating"],
      dimension: "Actividades",
      strength: 0.8,
      areas: [
        { area: "A10", weight: 1.0 },
        { area: "A4", weight: 0.7 },
        { area: "A9", weight: 0.6 },
      ],
    },

    // 10 — Diseñar o construir una solución física
    {
      signalIds: ["building"],
      dimension: "Actividades",
      strength: 0.8,
      areas: [
        { area: "A11", weight: 1.0 },
        { area: "A1", weight: 0.7 },
        { area: "A8", weight: 0.5 },
      ],
    },

    // 11 — Naturaleza y medio ambiente
    {
      signalIds: ["researching"],
      dimension: "Actividades",
      strength: 0.8,
      areas: [
        { area: "A12", weight: 1.0 },
        { area: "A2", weight: 0.7 },
        { area: "A11", weight: 0.5 },
      ],
    },
  ],


  // ============================================================
  // ENTORNO
  // ============================================================

  exploration_environment_01: [

    // 0 — Autonomía
    {
      signalIds: ["independence"],
      dimension: "Entorno",
      strength: 0.8,
      areas: [
        { area: "A5", weight: 1.0 },
        { area: "A8", weight: 0.8 },
        { area: "A7", weight: 0.7 },
        { area: "A1", weight: 0.6 },
      ],
    },

    // 1 — Trabajo colaborativo
    {
      signalIds: ["teamwork"],
      dimension: "Entorno",
      strength: 0.8,
      areas: [
        { area: "A9", weight: 1.0 },
        { area: "A4", weight: 0.9 },
        { area: "A3", weight: 0.8 },
        { area: "A7", weight: 0.7 },
      ],
    },

    // 2 — Procedimientos claros
    {
      signalIds: ["structured_environment"],
      dimension: "Entorno",
      strength: 0.8,
      areas: [
        { area: "A6", weight: 0.8 },
        { area: "A10", weight: 0.8 },
        { area: "A11", weight: 0.7 },
        { area: "A2", weight: 0.7 },
      ],
    },

    // 3 — Entorno dinámico
    {
      signalIds: ["dynamic_environment"],
      dimension: "Entorno",
      strength: 0.8,
      areas: [
        { area: "A5", weight: 1.0 },
        { area: "A7", weight: 0.9 },
        { area: "A8", weight: 0.8 },
        { area: "A1", weight: 0.7 },
      ],
    },

    // 4 — Tecnología
    {
      signalIds: ["technical_environment"],
      dimension: "Entorno",
      strength: 0.8,
      areas: [
        { area: "A1", weight: 1.0 },
        { area: "A11", weight: 0.8 },
        { area: "A2", weight: 0.6 },
        { area: "A6", weight: 0.5 },
      ],
    },

    // 5 — Contacto con personas
    {
      signalIds: ["people_environment"],
      dimension: "Entorno",
      strength: 0.8,
      areas: [
        { area: "A3", weight: 1.0 },
        { area: "A4", weight: 1.0 },
        { area: "A9", weight: 0.9 },
        { area: "A10", weight: 0.8 },
      ],
    },
  ],


  // ============================================================
  // MOTIVACIONES
  // ============================================================

  exploration_motivation_01: [

    // 0 — Resultado difícil
    {
      signalIds: ["achievement"],
      dimension: "Motivaciones",
      strength: 0.8,
      areas: [
        { area: "A5", weight: 0.8 },
        { area: "A1", weight: 0.7 },
        { area: "A6", weight: 0.7 },
        { area: "A11", weight: 0.6 },
      ],
    },

    // 1 — Aprender
    {
      signalIds: ["learning"],
      dimension: "Motivaciones",
      strength: 0.8,
      areas: [
        { area: "A2", weight: 1.0 },
        { area: "A1", weight: 0.8 },
        { area: "A3", weight: 0.7 },
        { area: "A4", weight: 0.7 },
        { area: "A8", weight: 0.7 },
      ],
    },

    // 2 — Impacto
    {
      signalIds: ["impact"],
      dimension: "Motivaciones",
      strength: 0.8,
      areas: [
        { area: "A3", weight: 1.0 },
        { area: "A4", weight: 1.0 },
        { area: "A9", weight: 0.9 },
        { area: "A10", weight: 0.8 },
        { area: "A12", weight: 0.6 },
      ],
    },

    // 3 — Estabilidad económica
    {
      signalIds: ["financial_success"],
      dimension: "Motivaciones",
      strength: 0.8,
      areas: [
        { area: "A6", weight: 1.0 },
        { area: "A5", weight: 0.8 },
        { area: "A7", weight: 0.5 },
      ],
    },

    // 4 — Reconocimiento
    {
      signalIds: ["recognition"],
      dimension: "Motivaciones",
      strength: 0.8,
      areas: [
        { area: "A5", weight: 0.8 },
        { area: "A7", weight: 0.7 },
        { area: "A8", weight: 0.7 },
        { area: "A1", weight: 0.5 },
      ],
    },

    // 5 — Desafío
    {
      signalIds: ["challenge"],
      dimension: "Motivaciones",
      strength: 0.8,
      areas: [
        { area: "A1", weight: 0.9 },
        { area: "A2", weight: 0.8 },
        { area: "A6", weight: 0.7 },
        { area: "A11", weight: 0.8 },
      ],
    },

    // 6 — Independencia
    {
      signalIds: ["independence_motivation"],
      dimension: "Motivaciones",
      strength: 0.8,
      areas: [
        { area: "A5", weight: 0.8 },
        { area: "A8", weight: 0.8 },
        { area: "A7", weight: 0.6 },
        { area: "A1", weight: 0.5 },
      ],
    },
  ],


  // ============================================================
  // VALORES
  // ============================================================

  exploration_values_01: [

    // 0 — Estabilidad
    {
      signalIds: ["stability"],
      dimension: "Valores",
      strength: 0.8,
      areas: [
        { area: "A6", weight: 0.8 },
        { area: "A3", weight: 0.7 },
        { area: "A9", weight: 0.7 },
        { area: "A10", weight: 0.7 },
        { area: "A11", weight: 0.6 },
      ],
    },

    // 1 — Libertad
    {
      signalIds: ["freedom"],
      dimension: "Valores",
      strength: 0.8,
      areas: [
        { area: "A5", weight: 0.8 },
        { area: "A8", weight: 0.8 },
        { area: "A7", weight: 0.7 },
        { area: "A1", weight: 0.6 },
      ],
    },

    // 2 — Crecimiento
    {
      signalIds: ["growth"],
      dimension: "Valores",
      strength: 0.8,
      areas: [
        { area: "A2", weight: 0.9 },
        { area: "A1", weight: 0.8 },
        { area: "A8", weight: 0.7 },
        { area: "A5", weight: 0.7 },
      ],
    },

    // 3 — Equilibrio
    {
      signalIds: ["work_life_balance"],
      dimension: "Valores",
      strength: 0.8,
      areas: [
        { area: "A9", weight: 0.9 },
        { area: "A3", weight: 0.8 },
        { area: "A4", weight: 0.8 },
        { area: "A10", weight: 0.7 },
      ],
    },

    // 4 — Servicio
    {
      signalIds: ["service"],
      dimension: "Valores",
      strength: 0.8,
      areas: [
        { area: "A3", weight: 1.0 },
        { area: "A4", weight: 1.0 },
        { area: "A9", weight: 0.9 },
        { area: "A10", weight: 0.8 },
        { area: "A12", weight: 0.5 },
      ],
    },

    // 5 — Innovación
    {
      signalIds: ["innovation"],
      dimension: "Valores",
      strength: 0.8,
      areas: [
        { area: "A8", weight: 0.9 },
        { area: "A1", weight: 0.8 },
        { area: "A7", weight: 0.8 },
        { area: "A5", weight: 0.7 },
        { area: "A11", weight: 0.6 },
      ],
    },

    // 6 — Excelencia
    {
      signalIds: ["excellence"],
      dimension: "Valores",
      strength: 0.8,
      areas: [
        { area: "A1", weight: 0.8 },
        { area: "A2", weight: 0.8 },
        { area: "A6", weight: 0.7 },
        { area: "A11", weight: 0.7 },
        { area: "A5", weight: 0.6 },
      ],
    },

    // 7 — Integridad
    {
      signalIds: ["integrity"],
      dimension: "Valores",
      strength: 0.8,
      areas: [
        { area: "A10", weight: 0.9 },
        { area: "A3", weight: 0.7 },
        { area: "A4", weight: 0.7 },
        { area: "A9", weight: 0.7 },
        { area: "A5", weight: 0.5 },
      ],
    },
  ],
};