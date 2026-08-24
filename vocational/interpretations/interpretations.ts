// src/vocational/engine/interpretations.ts

import {
  SIGNALS,
  Signal,
} from "../signals";

import {
  ProfileState,
  Evidence,
  SignalId,
  VocationalArea,
  Dimension,
} from "../types";


// ============================================================
// TIPOS
// ============================================================

export interface AnswerInterpretation {

  /**
   * Señales que representa la respuesta.
   *
   * Una respuesta puede producir una o varias señales,
   * aunque normalmente tendrá una señal principal.
   */
  signalIds: SignalId[];

  /**
   * Fuerza de la evidencia producida por la respuesta.
   *
   * 1.00 = evidencia fuerte
   * 0.75 = evidencia alta
   * 0.50 = evidencia moderada
   * 0.25 = evidencia débil
   */
  strength?: number;
}


// ============================================================
// INTERPRETACIONES
// ============================================================

/**
 * Relaciona:
 *
 * pregunta → índice de respuesta → señales
 *
 * IMPORTANTE:
 *
 * Aquí NO se asignan áreas directamente.
 *
 * Las áreas se obtienen posteriormente desde:
 *
 * signal → areaEffects
 *
 * Esto mantiene la lógica centralizada en signals.ts.
 */
export const ANSWER_INTERPRETATIONS: Record<
  string,
  Record<number, AnswerInterpretation>
> = {

  // ==========================================================
  // PERFIL INICIAL
  // ==========================================================

  /**
   * base_01 = Edad
   *
   * No genera señales.
   *
   * Se utiliza únicamente como contexto.
   */

  /**
   * base_02 = Etapa educativa
   *
   * Tampoco genera señales.
   *
   * Se utiliza como contexto.
   */

  // ==========================================================
  // INTERESES INICIALES
  // ==========================================================

  base_03: {

    // Tecnología y computación
    0: {
      signalIds: ["technical_curiosity"],
      strength: 0.8,
    },

    // Ciencia e investigación
    1: {
      signalIds: ["scientific_curiosity"],
      strength: 0.8,
    },

    // Salud y bienestar
    2: {
      signalIds: ["human_interest"],
      strength: 0.8,
    },

    // Personas y comportamiento
    3: {
      signalIds: ["human_interest"],
      strength: 0.8,
    },

    // Negocios y emprendimiento
    4: {
      signalIds: ["business_interest"],
      strength: 0.8,
    },

    // Economía y finanzas
    5: {
      signalIds: ["financial_interest"],
      strength: 0.8,
    },

    // Comunicación y medios
    6: {
      signalIds: ["communication_interest"],
      strength: 0.8,
    },

    // Arte y diseño
    7: {
      signalIds: ["creative_interest"],
      strength: 0.8,
    },

    // Educación y desarrollo humano
    8: {
      signalIds: ["human_interest"],
      strength: 0.8,
    },

    // Derecho y sociedad
    9: {
      signalIds: ["social_interest"],
      strength: 0.8,
    },

    // Ingeniería y construcción
    10: {
      signalIds: ["spatial_interest"],
      strength: 0.8,
    },

    // Naturaleza y medio ambiente
    11: {
      signalIds: ["environmental_interest"],
      strength: 0.8,
    },

    // No estoy seguro todavía
    //
    // No genera una señal vocacional positiva.
    12: {
      signalIds: [],
      strength: 0,
    },
  },


  // ==========================================================
  // HABILIDADES INICIALES
  // ==========================================================

  base_04: {

    // Resolver problemas
    0: {
      signalIds: ["logical_reasoning"],
      strength: 0.8,
    },

    // Analizar información
    1: {
      signalIds: ["analytical_ability"],
      strength: 0.8,
    },

    // Crear ideas nuevas
    2: {
      signalIds: ["creative_ability"],
      strength: 0.8,
    },

    // Explicar o comunicar ideas
    3: {
      signalIds: ["communication_ability"],
      strength: 0.8,
    },

    // Trabajar con otras personas
    4: {
      signalIds: ["interpersonal_ability"],
      strength: 0.8,
    },

    // Organizar y planificar
    5: {
      signalIds: ["organizational_ability"],
      strength: 0.8,
    },

    // Liderar
    6: {
      signalIds: ["leadership_ability"],
      strength: 0.8,
    },

    // Trabajar con números
    7: {
      signalIds: ["analytical_ability"],
      strength: 0.8,
    },

    // Aprender cosas nuevas
    8: {
      signalIds: ["analytical_ability"],
      strength: 0.6,
    },

    // Investigar
    9: {
      signalIds: ["analytical_ability"],
      strength: 0.8,
    },

    // Construir o hacer cosas
    10: {
      signalIds: ["technical_ability"],
      strength: 0.8,
    },

    // No tengo claro todavía
    11: {
      signalIds: [],
      strength: 0,
    },
  },


  // ==========================================================
  // PENSAMIENTO INICIAL
  // ==========================================================

  base_05: {

    // Lo divido en partes y voy paso a paso.
    0: {
      signalIds: ["structured_thinking"],
      strength: 0.8,
    },

    // Busco información para entenderlo.
    1: {
      signalIds: ["critical_thinking"],
      strength: 0.8,
    },

    // Pruebo varias soluciones.
    2: {
      signalIds: ["practical_thinking"],
      strength: 0.8,
    },

    // Busco una solución diferente o creativa.
    3: {
      signalIds: ["creative_thinking"],
      strength: 0.8,
    },

    // Intento entender cómo afecta a las personas.
    4: {
      signalIds: ["people_oriented_thinking"],
      strength: 0.8,
    },

    // Pregunto a alguien y comparo diferentes ideas.
    5: {
      signalIds: ["critical_thinking"],
      strength: 0.7,
    },
  },


  // ==========================================================
  // ACTIVIDADES INICIALES
  // ==========================================================

  base_06: {

    // Crear o programar algo
    0: {
      signalIds: ["creating", "problem_solving"],
      strength: 0.7,
    },

    // Investigar y descubrir algo nuevo
    1: {
      signalIds: ["researching"],
      strength: 0.8,
    },

    // Resolver problemas o acertijos
    2: {
      signalIds: ["problem_solving"],
      strength: 0.8,
    },

    // Diseñar o crear algo visual
    3: {
      signalIds: ["creating"],
      strength: 0.8,
    },

    // Ayudar o acompañar a alguien
    4: {
      signalIds: ["helping"],
      strength: 0.8,
    },

    // Organizar un proyecto
    5: {
      signalIds: ["organizing"],
      strength: 0.8,
    },

    // Crear una idea de negocio
    6: {
      signalIds: ["creating", "leading"],
      strength: 0.7,
    },

    // Analizar números o información
    7: {
      signalIds: ["researching", "problem_solving"],
      strength: 0.7,
    },

    // Escribir, hablar o crear contenido
    8: {
      signalIds: ["communicating", "creating"],
      strength: 0.7,
    },

    // Construir o trabajar con objetos
    9: {
      signalIds: ["building"],
      strength: 0.8,
    },

    // Estar en contacto con la naturaleza
    10: {
      signalIds: ["researching"],
      strength: 0.6,
    },

    // Practicar una actividad física
    11: {
      signalIds: ["helping"],
      strength: 0.4,
    },
  },
};


// ============================================================
// OBTENER INTERPRETACIÓN
// ============================================================

export function interpretAnswer(
  questionId: string,
  answerIndex: number
): AnswerInterpretation | null {

  const questionInterpretations =
    ANSWER_INTERPRETATIONS[questionId];

  if (!questionInterpretations) {
    return null;
  }

  return questionInterpretations[answerIndex] ?? null;
}


// ============================================================
// OBTENER SEÑALES
// ============================================================

export function getSignalsFromAnswer(
  questionId: string,
  answerIndex: number
): Signal[] {

  const interpretation =
    interpretAnswer(
      questionId,
      answerIndex
    );

  if (!interpretation) {
    return [];
  }

  return interpretation.signalIds
    .map(signalId =>
      SIGNALS.find(
        signal => signal.id === signalId
      )
    )
    .filter(
      (signal): signal is Signal =>
        Boolean(signal)
    );
}


// ============================================================
// ACTUALIZAR ÁREAS
// ============================================================

/**
 * Actualiza directamente el score de las áreas.
 *
 * La fórmula conceptual es:
 *
 * score +=
 *   signal.areaEffect
 *   × strength
 *
 * La dimensión NO recibe score.
 *
 * La dimensión únicamente identifica
 * qué tipo de evidencia estamos obteniendo.
 */
export function updateAreas(
  state: ProfileState,
  signals: Signal[],
  strength = 1
): ProfileState {

  const nextState = structuredClone(state);

  for (const signal of signals) {

    for (const [areaId, weight] of Object.entries(
      signal.areaEffects ?? {}
    )) {

      if (weight === undefined) {
        continue;
      }

      const area =
        areaId as VocationalArea;

      const areaState =
        nextState.areas[area];

      if (!areaState) {
        continue;
      }

      const contribution =
        weight * strength;

      // ----------------------------------------------
      // Score del área
      // ----------------------------------------------

      areaState.score += contribution;

      // ----------------------------------------------
      // Registrar cuánto aporta esta dimensión
      // ----------------------------------------------

      const dimension =
        signal.dimension;

      areaState.dimensions[dimension] =
        (areaState.dimensions[dimension] ?? 0)
        + contribution;
    }
  }

  return nextState;
}


// ============================================================
// ACTUALIZAR EVIDENCIA
// ============================================================

/**
 * Cada evidencia representa:
 *
 * respuesta
 *    ↓
 * señal
 *    ↓
 * área afectada
 *
 * Por tanto una misma respuesta puede generar
 * varias evidencias, una por área afectada.
 */
export function addEvidence(
  state: ProfileState,
  questionId: string,
  answerValue: string | string[] | number,
  signals: Signal[],
  strength = 1
): ProfileState {

  const nextState =
    structuredClone(state);

  for (const signal of signals) {

    for (const [areaId, weight] of Object.entries(
      signal.areaEffects ?? {}
    )) {

      if (weight === undefined) {
        continue;
      }

      const area =
        areaId as VocationalArea;

      const evidence: Evidence = {

        questionId,

        answerValue,

        signalId:
          signal.id as SignalId,

        dimension:
          signal.dimension,

        area,

        direction:
          "positive",

        strength:
          weight * strength,
      };

      nextState.evidence.push(
        evidence
      );

      // También guardar la evidencia
      // dentro del estado específico del área.

      if (nextState.areas[area]) {

        nextState.areas[area].evidence.push(
          evidence
        );
      }
    }
  }

  return nextState;
}


// ============================================================
// ACTUALIZAR CONFIANZA
// ============================================================

/**
 * La confianza de una dimensión NO representa
 * un score vocacional.
 *
 * Representa cuánto conocimiento tenemos
 * sobre esa dimensión.
 */
export function updateDimensionConfidence(
  state: ProfileState,
  dimension: Dimension
): ProfileState {

  const nextState =
    structuredClone(state);

  const dimensionState =
    nextState.dimensions[dimension];

  if (!dimensionState) {
    return nextState;
  }

  const evidenceCount =
    nextState.evidence.filter(
      evidence =>
        evidence.dimension === dimension
    ).length;

  dimensionState.evidenceCount =
    evidenceCount;

  /**
   * La confianza aumenta con la cantidad
   * de evidencia, pero se limita a 1.
   *
   * 3 evidencias independientes ≈ confianza alta.
   */
  dimensionState.confidence =
    Math.min(
      evidenceCount / 3,
      1
    );

  return nextState;
}


// ============================================================
// ACTUALIZAR CONFIANZA DEL ÁREA
// ============================================================

export function updateAreaConfidence(
  state: ProfileState,
  area: VocationalArea
): ProfileState {

  const nextState =
    structuredClone(state);

  const areaState =
    nextState.areas[area];

  if (!areaState) {
    return nextState;
  }

  const evidenceCount =
    areaState.evidence.length;

  /**
   * La confianza indica cuánto respaldo
   * existe para el área.
   *
   * No es lo mismo que score.
   */
  areaState.confidence =
    Math.min(
      evidenceCount / 5,
      1
    );

  return nextState;
}


// ============================================================
// PROCESAR RESPUESTA
// ============================================================

/**
 * Flujo:
 *
 * Answer
 *   ↓
 * Interpretation
 *   ↓
 * Signals
 *   ↓
 * Area Effects
 *   ↓
 * Area Scores
 *   ↓
 * Evidence
 *   ↓
 * Confidence
 */
export function processAnswer(
  state: ProfileState,
  questionId: string,
  answerIndex: number,
  answerValue?: string | string[] | number
): ProfileState {

  const interpretation =
    interpretAnswer(
      questionId,
      answerIndex
    );

  /**
   * Algunas preguntas, como edad o etapa educativa,
   * no tienen interpretación vocacional.
   */
  if (!interpretation) {
    return state;
  }

  const signals =
    getSignalsFromAnswer(
      questionId,
      answerIndex
    );

  if (signals.length === 0) {
    return state;
  }

  const strength =
    interpretation.strength ?? 1;

  let nextState =
    structuredClone(state);


  // ==========================================================
  // 1. ACTUALIZAR ÁREAS
  // ==========================================================

  nextState =
    updateAreas(
      nextState,
      signals,
      strength
    );


  // ==========================================================
  // 2. GUARDAR EVIDENCIA
  // ==========================================================

  nextState =
    addEvidence(
      nextState,
      questionId,
      answerValue ?? answerIndex,
      signals,
      strength
    );


  // ==========================================================
  // 3. ACTUALIZAR CONFIANZA DE DIMENSIONES
  // ==========================================================

  const dimensions =
    new Set<Dimension>(
      signals.map(
        signal => signal.dimension
      )
    );

  for (const dimension of dimensions) {

    nextState =
      updateDimensionConfidence(
        nextState,
        dimension
      );
  }


  // ==========================================================
  // 4. ACTUALIZAR CONFIANZA DE ÁREAS
  // ==========================================================

  const affectedAreas =
    new Set<VocationalArea>();

  for (const signal of signals) {

    for (const areaId of Object.keys(
      signal.areaEffects ?? {}
    )) {

      affectedAreas.add(
        areaId as VocationalArea
      );
    }
  }

  for (const area of affectedAreas) {

    nextState =
      updateAreaConfidence(
        nextState,
        area
      );
  }


  // ==========================================================
  // 5. REGISTRAR RESPUESTA
  // ==========================================================

  if (
    !nextState.answeredQuestionIds.includes(
      questionId
    )
  ) {

    nextState.answeredQuestionIds.push(
      questionId
    );
  }


  // ==========================================================
  // 6. CONTADOR
  // ==========================================================

  nextState.questionCount += 1;


  return nextState;
}