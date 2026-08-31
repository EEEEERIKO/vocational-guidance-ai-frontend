// src/vocational/engine/interpretations.ts

import { Question } from "../types"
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
  VOCATIONAL_AREAS,
} from "../types";

import {
  getSelectionWeight
} from "../scoring/selectionStrength";

import {
  EXPLORATION_INTERPRETATIONS,
  getExplorationInterpretation,
} from "./interpretation_exploration";
import { getContrastInterpretation } from "./interpretation_contrast";
import { getConfirmationInterpretation } from "./interpretation_confrimation";
import { getDiscardInterpretation } from "./interpretation_discord";


import {
  calculateConfidence,
  calculateEvidenceConfidence,
} from "../scoring/confidence";

import {
  calculateConcentration,
  getPrimaryAreaFromSignals,
  SelectionForConcentration,
} from "../scoring/concentration";

import {
  SelectionForCoherence,
  calculateCoherence,
} from "../scoring/coherence";

import {
  calculateDiscrimination,
  SelectionForDiscrimination,
} from "../scoring/discrimination";

import {
  calculateCoverage,
} from "../scoring/coverage";

import {
  ResponseMetrics,
} from "../scoring/responseMetrics";
import {
  analyzeUnexpectedExplorationSelection,
  getAreaUnexpectedSelectionCount,
  getUnexpectedSignalStatus,
  UnexpectedSelectionAnalysis,
} from "../engine/unexpectedEvidence";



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

  // 1 — Tecnología, programación y sistemas
  0: {
    signalIds: ["technical_interest"],
    strength: 1.0,
  },

  // 2 — Ciencia, investigación y descubrimientos
  1: {
    signalIds: ["scientific_interest"],
    strength: 1.0,
  },

  // 3 — Salud, cuerpo y bienestar
  2: {
    signalIds: ["health_interest"],
    strength: 1.0,
  },

  // 4 — Mente, emociones y comportamiento
  3: {
    signalIds: ["psychological_interest"],
    strength: 1.0,
  },

  // 5 — Empresas, negocios y emprendimiento
  4: {
    signalIds: ["business_interest"],
    strength: 1.0,
  },

  // 6 — Dinero, economía y mercados
  5: {
    signalIds: ["financial_interest"],
    strength: 0.8,
  },

  // 7 — Comunicación, medios y marketing
  6: {
    signalIds: ["communication_interest"],
    strength: 1.0,
  },

  // 8 — Arte, diseño y creatividad
  7: {
    signalIds: ["creative_interest"],
    strength: 1.0,
  },

  // 9 — Educación, aprendizaje y desarrollo personal
  8: {
    signalIds: ["human_development_interest"],
    strength: 1.0,
  },

  // 10 — Sociedad, leyes e instituciones
  9: {
    signalIds: ["social_humanistic_interest"],
    strength: 1.0,
  },

  // 11 — Ingeniería, construcción y espacios
  10: {
    signalIds: ["constructive_spatial_interest"],
    strength: 1.0,
  },

  // 12 — Naturaleza, animales y medio ambiente
  11: {
    signalIds: ["environmental_interest"],
    strength: 1.0,
  },
},


  // ==========================================================
// HABILIDADES INICIALES
// ==========================================================

base_04: {

  // 1 — Entender cómo funcionan los sistemas
  0: {
    signalIds: ["technical_ability"],
    strength: 1.0,
  },

  // 2 — Analizar información y encontrar patrones
  1: {
    signalIds: ["analytical_ability"],
    strength: 1.0,
  },

  // 3 — Comprender necesidades relacionadas con la salud
  2: {
    signalIds: ["health_ability"],
    strength: 1.0,
  },

  // 4 — Comprender a las personas y sus emociones
  3: {
    signalIds: ["interpersonal_ability"],
    strength: 1.0,
  },

  // 5 — Organizar proyectos y tomar decisiones
  4: {
    signalIds: ["leadership_ability"],
    strength: 1.0,
  },

  // 6 — Trabajar con números y datos
  5: {
    signalIds: ["numerical_ability"],
    strength: 1.0,
  },

  // 7 — Explicar ideas y comunicarme
  6: {
    signalIds: ["communication_ability"],
    strength: 1.0,
  },

  // 8 — Crear ideas, diseños o soluciones originales
  7: {
    signalIds: ["creative_ability"],
    strength: 1.0,
  },

  // 9 — Explicar, enseñar o ayudar a otros a aprender
  8: {
    signalIds: ["pedagogical_ability"],
    strength: 1.0,
  },

  // 10 — Argumentar y analizar situaciones sociales
  9: {
    signalIds: ["social_analysis_ability"],
    strength: 1.0,
  },

  // 11 — Construir, manipular o resolver problemas técnicos
  10: {
    signalIds: ["solving_ability"],
    strength: 1.0,
  },

  // 12 — Comprender fenómenos de la naturaleza
  11: {
    signalIds: ["natural_systems_ability"],
    strength: 1.0,
  },
},


  // ==========================================================
// PENSAMIENTO INICIAL
// ==========================================================

base_05: {

  // 1 — Ordenar el problema y encontrar una lógica
  0: {
    signalIds: ["structured_thinking"],
    strength: 1.0,
  },

  // 2 — Investigar datos y buscar evidencias
  1: {
    signalIds: ["scientific_thinking"],
    strength: 1.0,
  },

  // 3 — Analizar síntomas y encontrar posibles causas
  2: {
    signalIds: ["diagnostic_thinking"],
    strength: 1.0,
  },

  // 4 — Comprender las causas y perspectivas de las personas
  3: {
    signalIds: ["psychological_thinking"],
    strength: 1.0,
  },

  // 5 — Buscar estrategias y oportunidades
  4: {
    signalIds: ["strategic_thinking"],
    strength: 1.0,
  },

  // 6 — Comparar números, costos y resultados
  5: {
    signalIds: ["quantitative_thinking"],
    strength: 1.0,
  },

  // 7 — Buscar la mejor forma de comunicar o persuadir
  6: {
    signalIds: ["persuasive_thinking"],
    strength: 1.0,
  },

  // 8 — Imaginar alternativas diferentes
  7: {
    signalIds: ["creative_thinking"],
    strength: 1.0,
  },

  // 9 — Pensar cómo ayudar a alguien a desarrollarse
  8: {
    signalIds: ["developmental_thinking"],
    strength: 1.0,
  },

  // 10 — Cuestionar argumentos y evaluar distintas posiciones
  9: {
    signalIds: ["critical_thinking"],
    strength: 1.0,
  },

  // 11 — Pensar cómo convertir una idea en algo funcional
  10: {
    signalIds: ["practical_thinking"],
    strength: 1.0,
  },

  // 12 — Comprender cómo interactúan los elementos de un sistema natural
  11: {
    signalIds: ["systems_thinking"],
    strength: 1.0,
  },
},

  // ==========================================================
// ACTIVIDADES INICIALES
// ==========================================================

base_06: {

  // 1 — Resolver problemas tecnológicos
  0: {
    signalIds: ["problem_solving"],
    strength: 1.0,
  },

  // 2 — Investigar y descubrir información
  1: {
    signalIds: ["researching_solving"],
    strength: 1.0,
  },

  // 3 — Cuidar y mejorar el bienestar
  2: {
    signalIds: ["helping"],
    strength: 1.0,
  },

  // 4 — Comprender y acompañar personas
  3: {
    signalIds: ["supporting"],
    strength: 1.0,
  },

  // 5 — Crear y gestionar proyectos
  4: {
    signalIds: ["project_management"],
    strength: 1.0,
  },

  // 6 — Analizar recursos y tomar decisiones
  5: {
    signalIds: ["decision_making"],
    strength: 1.0,
  },

  // 7 — Comunicar ideas e influir
  6: {
    signalIds: ["communicating"],
    strength: 1.0,
  },

  // 8 — Diseñar y crear
  7: {
    signalIds: ["creating"],
    strength: 1.0,
  },

  // 9 — Enseñar y desarrollar personas
  8: {
    signalIds: ["teaching"],
    strength: 1.0,
  },

  // 10 — Argumentar y analizar problemas sociales
  9: {
    signalIds: ["social_analysis"],
    strength: 1.0,
  },

  // 11 — Construir y transformar
  10: {
    signalIds: ["building"],
    strength: 1.0,
  },

  // 12 — Explorar y trabajar con la naturaleza
  11: {
    signalIds: ["nature_exploration"],
    strength: 1.0,
  },
},

// ==========================================================
// ENTORNO INICIAL
// ==========================================================

base_07: {

  // 1 — Con tecnología, sistemas y herramientas digitales
  0: {
    signalIds: ["technical_environment"],
    strength: 1.0,
  },

  // 2 — En investigación, análisis o experimentación
  1: {
    signalIds: ["research_environment"],
    strength: 1.0,
  },

  // 3 — En un entorno orientado al bienestar
  2: {
    signalIds: ["wellbeing_environment"],
    strength: 1.0,
  },

  // 4 — Con contacto cercano con personas
  3: {
    signalIds: ["people_environment"],
    strength: 1.0,
  },

  // 5 — En empresas y proyectos de negocio
  4: {
    signalIds: ["business_environment"],
    strength: 1.0,
  },

  // 6 — En entornos financieros y analíticos
  5: {
    signalIds: ["financial_environment"],
    strength: 1.0,
  },

  // 7 — En comunicación, medios o marketing
  6: {
    signalIds: ["communication_environment"],
    strength: 1.0,
  },

  // 8 — En espacios creativos y de diseño
  7: {
    signalIds: ["creative_environment"],
    strength: 1.0,
  },

  // 9 — En educación y desarrollo de personas
  8: {
    signalIds: ["educational_environment"],
    strength: 1.0,
  },

  // 10 — En instituciones, sociedad o ámbito jurídico
  9: {
    signalIds: ["social_environment"],
    strength: 1.0,
  },

  // 11 — En entornos técnicos, constructivos o de ingeniería
  10: {
    signalIds: ["technical_construction_environment"],
    strength: 1.0,
  },

  // 12 — En contacto con naturaleza y espacios al aire libre
  11: {
    signalIds: ["natural_environment"],
    strength: 1.0,
  },
},

// ==========================================================
// MOTIVACIONES INICIALES
// ==========================================================

base_08: {

  // 1 — Superar desafíos tecnológicos
  0: {
    signalIds: ["challenge_motivation"],
    strength: 1.0,
  },

  // 2 — Descubrir y comprender cosas nuevas
  1: {
    signalIds: ["learning_motivation"],
    strength: 1.0,
  },

  // 3 — Mejorar el bienestar de las personas
  2: {
    signalIds: ["impact_motivation"],
    strength: 1.0,
  },

  // 4 — Comprender y transformar positivamente a las personas
  3: {
    signalIds: ["personal_impact"],
    strength: 1.0,
  },

  // 5 — Crear oportunidades y hacer crecer proyectos
  4: {
    signalIds: ["achievement"],
    strength: 1.0,
  },

  // 6 — Alcanzar seguridad y éxito económico
  5: {
    signalIds: ["financial_success"],
    strength: 1.0,
  },

  // 7 — Influir y generar impacto
  6: {
    signalIds: ["influence_motivation"],
    strength: 1.0,
  },

  // 8 — Expresar ideas y crear algo propio
  7: {
    signalIds: ["independence_motivation"],
    strength: 1.0,
  },

  // 9 — Ayudar y desarrollar personas
  8: {
    signalIds: ["service_motivation"],
    strength: 1.0,
  },

  // 10 — Generar cambios en la sociedad
  9: {
    signalIds: ["social_impact"],
    strength: 1.0,
  },

  // 11 — Construir y dejar resultados concretos
  10: {
    signalIds: ["concrete_results"],
    strength: 1.0,
  },

  // 12 — Proteger y preservar la naturaleza
  11: {
    signalIds: ["environmental_impact"],
    strength: 1.0,
  },
},

// ==========================================================
// VALORES INICIALES
// ==========================================================

base_09: {

  // 1 — Innovación y nuevas soluciones
  0: {
    signalIds: ["innovation"],
    strength: 1.0,
  },

  // 2 — Rigor y conocimiento
  1: {
    signalIds: ["knowledge_rigor"],
    strength: 1.0,
  },

  // 3 — Bienestar humano
  2: {
    signalIds: ["human_wellbeing"],
    strength: 1.0,
  },

  // 4 — Comprensión de las personas
  3: {
    signalIds: ["human_understanding"],
    strength: 1.0,
  },

  // 5 — Autonomía y emprendimiento
  4: {
    signalIds: ["autonomy"],
    strength: 1.0,
  },

  // 6 — Seguridad y estabilidad
  5: {
    signalIds: ["stability"],
    strength: 1.0,
  },

  // 7 — Expresión e influencia
  6: {
    signalIds: ["influence"],
    strength: 1.0,
  },

  // 8 — Creatividad y expresión
  7: {
    signalIds: ["creative_expression"],
    strength: 1.0,
  },

  // 9 — Desarrollo de las personas
  8: {
    signalIds: ["human_development"],
    strength: 1.0,
  },

  // 10 — Justicia y responsabilidad social
  9: {
    signalIds: ["social_justice"],
    strength: 1.0,
  },

  // 11 — Precisión y excelencia técnica
  10: {
    signalIds: ["technical_excellence"],
    strength: 1.0,
  },

  // 12 — Sostenibilidad
  11: {
    signalIds: ["sustainability"],
    strength: 1.0,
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

  if (questionId.startsWith("exploration_")) {
    const interpretation = getExplorationInterpretation(questionId, answerIndex);
    return interpretation ? { signalIds: interpretation.signalIds } : null;
  }

  if (questionId.startsWith("contrast_")) {
    const interpretation = getContrastInterpretation(questionId, answerIndex);
    return interpretation ? { signalIds: interpretation.signalIds } : null;
  }

  if (questionId.startsWith("confirmation_")) {
    const interpretation = getConfirmationInterpretation(questionId, answerIndex);
    return interpretation ? { signalIds: interpretation.signalIds } : null;
  }

  if (questionId.startsWith("discard_")) {
    const interpretation = getDiscardInterpretation(questionId, answerIndex);
    return interpretation ? { signalIds: interpretation.signalIds } : null;
  }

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

  console.log(
    "🔍 Signal IDs solicitadas:",
    interpretation.signalIds
  );

  console.log(
    "📚 Signal IDs disponibles:",
    SIGNALS.map(
      signal => signal.id
    )
  );

  return interpretation.signalIds
    .map(signalId => {

      const signal =
        SIGNALS.find(
          signal =>
            signal.id === signalId
        );

      if (!signal) {
        console.error(
          `❌ SIGNAL NO ENCONTRADA: ${signalId}`
        );
      }

      return signal;
    })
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

  const deltas = Object.fromEntries(
    Object.keys(VOCATIONAL_AREAS).map(area => [area, 0])
  ) as Record<VocationalArea, number>;

  for (const signal of signals) {

    const effects = Object.fromEntries(
      (Object.keys(VOCATIONAL_AREAS) as VocationalArea[]).map(area => [
        area,
        signal.areaEffects[area] ?? 0,
      ])
    );
    console.log("🔗 SIGNAL ROUTING", {
      signalId: signal.id,
      dimension: signal.dimension,
      effects,
    });

    console.log("🧬 SIGNAL → AREA EFFECTS", {
      signalId: signal.id,
      signalWeight: strength,
      effects,
    });

    console.log("🗺️ AREA SEMANTIC MAP", VOCATIONAL_AREAS);
    console.log("🧮 CONTRIBUTION TRACE", {
      signalId: signal.id,
      areaContributions: Object.fromEntries(
        (Object.keys(VOCATIONAL_AREAS) as VocationalArea[]).map(area => [
          area,
          strength * (signal.areaEffects[area] ?? 0),
        ])
      ),
      formula: "strength × areaEffect",
    });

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

      deltas[area] += contribution;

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

  console.log("📊 AREA SCORE LEDGER", Object.fromEntries(
    (Object.keys(VOCATIONAL_AREAS) as VocationalArea[]).map(area => [
      area,
      {
        previousScore: state.areas[area]?.score ?? 0,
        delta: deltas[area],
        newScore: nextState.areas[area]?.score ?? 0,
      },
    ])
  ));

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
  phase: Question["phase"],
  answerValue: string | string[] | number | number[],
  signals: Signal[],
  strength = 1,
  position = 0,
  unexpectedAnalysis = new Map<VocationalArea, UnexpectedSelectionAnalysis>()
): ProfileState {

  const nextState =
    structuredClone(state);

  for (const signal of signals) {

    for (
      const [areaId, weight]
      of Object.entries(
        signal.areaEffects ?? {}
      )
    ) {

      if (weight === undefined) {
        continue;
      }

      const area =
        areaId as VocationalArea;

      const analysis = unexpectedAnalysis.get(area);


      const evidence: Evidence = {

        questionId,

        phase,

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

        position,

        expectedRank: analysis?.expectedRank,
        expectedRelevance: analysis?.expectedRelevance,
        surprise: analysis?.surprise,
        unexpectedEvidence: analysis
          ? Math.abs(weight * strength) * analysis.surprise
          : undefined,
        unexpectedSelection: analysis?.unexpectedSelection,
      };


      nextState.evidence.push(
        evidence
      );


      if (
        nextState.areas[area]
      ) {

        nextState
          .areas[area]
          .evidence
          .push(evidence);
      }
    }
  }

  return nextState;
}

function addDiscardEvidence(
  state: ProfileState,
  questionId: string,
  phase: Question["phase"],
  answerValue: string | string[] | number | number[],
  signals: Signal[],
  strength: number,
  position: number
): ProfileState {
  const nextState = structuredClone(state);
  const ranking = Object.values(state.areas).sort((left, right) => right.score - left.score);
  const winner = ranking[0];
  const runnerUp = ranking[1];
  const winnerRelativeLead = winner && runnerUp
    ? Math.max((winner.score - runnerUp.score) / Math.max(Math.abs(winner.score), 1), 0)
    : 0;
  for (const signal of signals) {
    for (const [areaId, weight] of Object.entries(signal.areaEffects ?? {})) {
      const area = areaId as VocationalArea;
      const contribution = -Math.abs(weight ?? 0) * strength;
      const evidence: Evidence = {
        questionId, phase, answerValue, signalId: signal.id as SignalId,
        dimension: signal.dimension, area, direction: "negative",
        strength: contribution, position,
        surprise: area === winner?.area ? winnerRelativeLead : 0,
        unexpectedEvidence: area === winner?.area ? Math.abs(contribution) * winnerRelativeLead : 0,
      };
      nextState.evidence.push(evidence);
      nextState.areas[area]?.evidence.push(evidence);
      if (nextState.areas[area]) {
        nextState.areas[area].score += contribution;
        nextState.areas[area].dimensions[signal.dimension] =
          (nextState.areas[area].dimensions[signal.dimension] ?? 0) + contribution;
      }
    }
    const dimension = nextState.dimensions[signal.dimension];
    if (dimension) dimension.score -= strength;
  }
  return nextState;
}

function logAreaEvidenceAudit(
  previous: ProfileState,
  next: ProfileState,
  questionId: string
): void {
  const ledger = Object.fromEntries(
    (Object.keys(VOCATIONAL_AREAS) as VocationalArea[]).map(area => {
      const contributions = next.evidence
        .filter(evidence => evidence.area === area)
        .reduce<Record<string, number>>((result, evidence) => {
          result[evidence.signalId] = (result[evidence.signalId] ?? 0) + evidence.strength;
          return result;
        }, {});
      return [area, {
        score: next.areas[area]?.score ?? 0,
        delta: (next.areas[area]?.score ?? 0) - (previous.areas[area]?.score ?? 0),
        evidenceCount: next.areas[area]?.evidence.length ?? 0,
        topPositiveContributors: Object.entries(contributions)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 3),
        topNegativeContributors: Object.entries(contributions)
          .filter(([, value]) => value < 0)
          .sort((a, b) => a[1] - b[1])
          .slice(0, 3),
      }];
    })
  );
  console.log("📊 AREA SCORE LEDGER", { questionId, ledger });

  if (questionId === "base_03") {
    console.log("🔬 BASE_03 COMPLETE AUDIT", next.evidence
      .filter(evidence => evidence.questionId === questionId)
      .reduce<Record<string, Record<string, number>>>((result, evidence) => {
        result[evidence.signalId] ??= {};
        result[evidence.signalId][evidence.area] = evidence.strength;
        return result;
      }, {}));
    console.log("BASE_03 TOTAL CONTRIBUTION", Object.fromEntries(
      (Object.keys(VOCATIONAL_AREAS) as VocationalArea[]).map(area => [
        area,
        next.evidence
          .filter(evidence => evidence.questionId === questionId && evidence.area === area)
          .reduce((sum, evidence) => sum + evidence.strength, 0),
      ])
    ));
  }

  if (questionId === "base_09") {
    console.log("📊 BASE FINAL — CONTRIBUTION LEDGER", Object.fromEntries(
      (Object.keys(VOCATIONAL_AREAS) as VocationalArea[]).map(area => [
        area,
        {
          baseContribution: next.evidence
            .filter(evidence => evidence.questionId.startsWith("base_") && evidence.area === area)
            .reduce((sum, evidence) => sum + evidence.strength, 0),
          evidence: next.areas[area]?.evidence.length ?? 0,
          confidence: next.areas[area]?.confidence ?? 0,
        },
      ])
    ));
    console.log("📊 BASE FINAL — SIGNAL CONTRIBUTION", Object.fromEntries(
      next.evidence
        .filter(evidence => evidence.questionId.startsWith("base_"))
        .reduce<Map<string, number>>((result, evidence) => {
          result.set(evidence.signalId, (result.get(evidence.signalId) ?? 0) + evidence.strength);
          return result;
        }, new Map())
    ));
  }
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
  dimension: Dimension,
  metrics?: {
    selectionStrength: number;
    coherence: number;
    discrimination: number;
    concentration: number;
  }
): ProfileState {

  const nextState =
    structuredClone(state);


  const dimensionState =
    nextState.dimensions[
      dimension
    ];


  if (!dimensionState) {
    return nextState;
  }


  // ==========================================================
  // CONTAR PREGUNTAS INDEPENDIENTES
  // ==========================================================

  const questionIds =
    new Set(
      nextState.evidence
        .filter(
          evidence =>
            evidence.dimension === dimension
        )
        .map(
          evidence =>
            evidence.questionId
        )
    );


  const evidenceCount =
    questionIds.size;


  dimensionState.evidenceCount =
    evidenceCount;


  // ==========================================================
  // CALCULAR CONFIANZA
  // ==========================================================

  if (metrics) {
    const evidenceStrength = evidenceCount === 0
      ? 0
      : nextState.evidence
        .filter(evidence => evidence.dimension === dimension)
        .reduce((sum, evidence) => sum + Math.abs(evidence.strength), 0) / evidenceCount;
    const globalCoverage = calculateCoverage(nextState.evidence);
    // Una dimensión puede estar bien observada sin pretender que el perfil
    // completo lo esté. La cobertura global sólo aporta una fracción de su
    // madurez para evitar que una única respuesta alcance confianza alta.
    const maturity = Math.min(
      (Math.min(evidenceCount / 3, 1) * 0.5) + 0.3 + (globalCoverage * 0.2),
      1
    );

    dimensionState.confidence = calculateEvidenceConfidence({
      selectionStrength: Math.min(evidenceStrength, 1),
      coherence: metrics.coherence,
      discrimination: metrics.discrimination,
      concentration: metrics.concentration,
      maturity,
    });
  }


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


  // ==========================================================
  // 1. EVIDENCIA ACUMULADA DEL ÁREA
  // ==========================================================

  const evidence =
    areaState.evidence;

  if (evidence.length === 0) {
    areaState.confidence = 0;
    return nextState;
  }


  // ==========================================================
  // 2. CANTIDAD DE PREGUNTAS INDEPENDIENTES
  // ==========================================================

  const questionIds =
    new Set(
      evidence.map(
        item =>
          item.questionId
      )
    );

  const questionCount =
    questionIds.size;


  // ==========================================================
  // 3. FUERZA MEDIA DE LA EVIDENCIA
  // ==========================================================

  const totalStrength =
    evidence.reduce(
      (sum, item) =>
        sum + Math.abs(item.strength),
      0
    );

  const averageStrength =
    totalStrength /
    evidence.length;


  // ==========================================================
  // 4. DIVERSIDAD DE DIMENSIONES
  // ==========================================================

  const dimensions =
    new Set(
      evidence.map(
        item =>
          item.dimension
      )
    );

  const dimensionCoverage =
    dimensions.size / 7;


  // ==========================================================
  // 5. CONSISTENCIA ENTRE PREGUNTAS
  // ==========================================================

  const questionStrengths =
    new Map<string, number>();

  for (const item of evidence) {

    questionStrengths.set(
      item.questionId,

      (
        questionStrengths.get(
          item.questionId
        ) ?? 0
      ) + Math.abs(item.strength)
    );
  }


  const questionValues =
    [...questionStrengths.values()];


  const averageQuestionStrength =
    questionValues.length > 0
      ? questionValues.reduce(
          (sum, value) =>
            sum + value,
          0
        ) /
        questionValues.length
      : 0;


  // ==========================================================
  // 6. NORMALIZAR COMPONENTES
  // ==========================================================

  const evidenceQuality =
    Math.min(
      averageStrength,
      1
    );

  const independentEvidence =
    Math.min(
      questionCount / 3,
      1
    );

  const dimensionalSupport =
    Math.min(
      dimensionCoverage,
      1
    );

  const consistency =
    Math.min(
      averageQuestionStrength,
      1
    );


  // ==========================================================
  // 7. CONFIANZA DEL ÁREA
  // ==========================================================

  const maturity =
    (independentEvidence * 0.50) +
    (dimensionalSupport * 0.35) +
    (calculateCoverage(nextState.evidence) * 0.15);

  const confidence = calculateEvidenceConfidence({
    selectionStrength: evidenceQuality,
    coherence: consistency,
    discrimination: dimensionalSupport,
    concentration: independentEvidence,
    maturity,
  });

  areaState.coverage = dimensionCoverage;


  areaState.confidence =
    Math.min(
      Math.max(
        confidence,
        0
      ),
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
  answerValue?: string | string[] | number,
  question?: Question
): ProfileState {

  const interpretationQuestionId = question?.sourceQuestionId ?? questionId;

  console.group(
    `%c🧠 PROCESS ANSWER — ${questionId}`,
    "color:#a855f7;font-weight:bold"
  );

  console.log("Pregunta:", questionId);
  console.log("Índice UI:", answerIndex);
  console.log("Valor:", answerValue);
  console.log("Fase de perfil:", state.phase);
  console.log("Fase de pregunta:", question?.phase ?? "no materializada");

  if (question && state.phase !== question.phase) {
    console.error("🚨 INVARIANTE DE FASE — respuesta rechazada", {
      questionId,
      selectedPhase: question.phase,
      processedPhase: state.phase,
    });
    console.groupEnd();
    return state;
  }
   // ==========================================================
  // 0. EVITAR PROCESAMIENTO DUPLICADO
  // ==========================================================

  if (
    state.answeredQuestionIds.includes(questionId)
  ) {

    console.warn(
      `⚠️ ${questionId} ya fue procesada. Se ignora.`
    );

    console.groupEnd();

    return state;
  }

  // ==========================================================
  // MÉTRICAS DE LA RESPUESTA COMPLETA
  // ==========================================================

  const allSignals: Signal[] = [];

  const concentrationSelections:
    SelectionForConcentration[] = [];

  const coherenceSelections:
  SelectionForCoherence[] = [];

  const discriminationSelections:
  SelectionForDiscrimination[] = [];


  // ==========================================================
  // 0. DETERMINAR SI ES UNA RESPUESTA ORDENADA
  // ==========================================================

  const isOrderedMultiSelect =
  question?.ordered === true &&
  Array.isArray(answerValue);
  console.log(
    "🔢 Selección ordenada:",
    isOrderedMultiSelect
  );


  // ==========================================================
  // 1. DETERMINAR LAS RESPUESTAS A PROCESAR
  // ==========================================================

  const selectedIndices: number[] =
  Array.isArray(answerValue) &&
  question?.options
    ? (answerValue as string[])
        .map(value =>
          question.options!.indexOf(value)
        )
        .filter(index => index >= 0)
    : [answerIndex];
  // ==========================================================
  // 2. COPIA DEL ESTADO
  // ==========================================================

  let nextState =
    structuredClone(state);

 


  // ==========================================================
  // 3. PROCESAR CADA SELECCIÓN
  // ==========================================================

  for (
    let position = 0;
    position < selectedIndices.length;
    position++
  ) {

    const uiAnswerIndex =
      selectedIndices[position];


    // --------------------------------------------------------
    // 3.1 RESOLVER ÍNDICE REAL
    // --------------------------------------------------------

    const originalAnswerIndex =
      question?.optionSourceIndices?.[
        uiAnswerIndex
      ] ?? uiAnswerIndex;


    console.log(
      `🔄 Selección ${position + 1}:`,
      {
        uiIndex: uiAnswerIndex,
        originalIndex: originalAnswerIndex,
      }
    );


    // --------------------------------------------------------
    // 3.2 INTERPRETACIÓN
    // --------------------------------------------------------
    console.log(
      "🧩 BUSCANDO INTERPRETACIÓN:",
      {
        questionId: interpretationQuestionId,
        originalAnswerIndex,
        available:
          (interpretationQuestionId.startsWith("exploration_")
            ? undefined
            : interpretationQuestionId.startsWith("contrast_")
              ? getContrastInterpretation(interpretationQuestionId, 0)
              : interpretationQuestionId.startsWith("confirmation_")
                ? getConfirmationInterpretation(interpretationQuestionId, 0)
              : ANSWER_INTERPRETATIONS[interpretationQuestionId])
            ? Object.keys(
                interpretationQuestionId.startsWith("exploration_")
                  ? EXPLORATION_INTERPRETATIONS[interpretationQuestionId] ?? {}
                  : interpretationQuestionId.startsWith("contrast_")
                    ? Object.fromEntries(Array.from({ length: 12 }, (_, index) => [
                        index,
                        getContrastInterpretation(interpretationQuestionId, index),
                      ]))
                    : interpretationQuestionId.startsWith("confirmation_")
                      ? Object.fromEntries(Array.from({ length: 12 }, (_, index) => [
                          index,
                          getConfirmationInterpretation(interpretationQuestionId, index),
                        ]))
                    : ANSWER_INTERPRETATIONS[interpretationQuestionId]!
              )
            : null,
      }
    );
    const interpretation =
      interpretAnswer(
        interpretationQuestionId,
        originalAnswerIndex
      );


    console.log(
      "🔍 Interpretación:",
      {
        questionId,
        originalAnswerIndex,
        interpretation,
      }
    );


    if (!interpretation) {
      const isContextOnlyQuestion = ["base_01", "base_02"].includes(interpretationQuestionId);
      if (isContextOnlyQuestion) {
        console.log("ℹ️ Pregunta contextual sin evidencia vocacional", {
          questionId: interpretationQuestionId,
          phase: question?.phase,
        });
      } else {
        console.warn(
          `⚠️ La selección ${position + 1} no tiene interpretación`
        );
      }

      continue;
    }


    // --------------------------------------------------------
    // 3.3 SEÑALES
    // --------------------------------------------------------

    const signals =
      getSignalsFromAnswer(
        interpretationQuestionId,
        originalAnswerIndex
      );

    allSignals.push(
      ...signals
    );

    if (signals.length > 0) {

      coherenceSelections.push({
        signal: signals[0],
        position,
      });

    }

    if (signals.length > 0) {

      discriminationSelections.push({
        signal: signals[0],
      });

    }

    console.log(
      "📡 Señales:",
      signals
    );

    const primaryArea =
      getPrimaryAreaFromSignals(
        signals
      );

    if (primaryArea) {

      concentrationSelections.push({
        area: primaryArea,
        position,
      });

    }


    if (signals.length === 0) {

      console.warn(
        `⚠️ La selección ${position + 1} no produjo señales`
      );

      continue;
    }


    // --------------------------------------------------------
    // 3.4 PESO SEGÚN POSICIÓN
    // --------------------------------------------------------

    const selectionWeight =
      isOrderedMultiSelect
        ? getSelectionWeight(position)
        : 1.0;


    // --------------------------------------------------------
    // 3.5 STRENGTH BASE
    // --------------------------------------------------------

    const baseStrength =
      interpretation.strength ?? 1;


    // --------------------------------------------------------
    // 3.6 STRENGTH EFECTIVO
    // --------------------------------------------------------

    const effectiveStrength =
      baseStrength *
      selectionWeight;

    for (const signal of signals) {
      console.log("🧬 TRACE RESPUESTA", {
        questionId,
        phase: state.phase,
        uiIndex: uiAnswerIndex,
        originalIndex: originalAnswerIndex,
        answerText: Array.isArray(answerValue)
          ? answerValue[position]
          : answerValue,
        signalId: signal.id,
        dimension: signal.dimension,
        selectionWeight,
        strengthBase: baseStrength,
        strengthEffective: effectiveStrength,
      });
    }


    console.log(
      "⚖️ Peso de selección:",
      selectionWeight
    );

    console.log(
      "💪 Strength base:",
      baseStrength
    );

    console.log(
      "🎯 Strength efectivo:",
      effectiveStrength
    );

    // La expectativa se calcula contra el estado anterior a toda la respuesta.
    // Es diagnóstico adaptativo: jamás se añade al score normal.
    const unexpectedAnalysis = question?.phase === "Exploración"
      ? analyzeUnexpectedExplorationSelection(
          state,
          signals.map(signal => signal.id),
          position,
          selectionWeight
        )
      : [];
    const unexpectedByArea = new Map(
      unexpectedAnalysis.map(analysis => [analysis.area, analysis])
    );


    // ========================================================
    // 3.7 ACTUALIZAR DIMENSIONES
    // ========================================================

    for (const signal of signals) {

      const dimension =
        nextState.dimensions[
          signal.dimension
        ];

      if (!dimension) {
        continue;
      }


      if (question?.phase !== "Descarte") {
        dimension.score += effectiveStrength;
      }


      console.log(
        `📊 DIMENSIÓN ${signal.dimension}: +${effectiveStrength}`
      );
    }


    // ========================================================
    // 3.8 ACTUALIZAR ÁREAS
    // ========================================================

    nextState = question?.phase === "Descarte"
      ? addDiscardEvidence(nextState, questionId, question.phase, answerValue ?? originalAnswerIndex, signals, effectiveStrength, position)
      : updateAreas(nextState, signals, effectiveStrength);


    // ========================================================
    // 3.9 GUARDAR EVIDENCIA
    // ========================================================

    const selectedValue =
      Array.isArray(answerValue)
        ? answerValue[position]
        : answerValue;


    if (question?.phase !== "Descarte") {
      nextState = addEvidence(
        nextState,
        questionId,
        question?.phase ?? state.phase,
        selectedValue ?? originalAnswerIndex,
        signals,
        effectiveStrength,
        position,
        unexpectedByArea
      );
    }

    if (unexpectedAnalysis.length > 0) {
      console.group("🧠 EXPLORATION RESPONSE ANALYSIS");
      console.table(unexpectedAnalysis.map(analysis => ({
        area: analysis.area,
        observedPosition: position,
        selectionStrength: Number(analysis.selectionStrength.toFixed(3)),
        expectedRank: analysis.expectedRank,
        expectedRelevance: Number(analysis.expectedRelevance.toFixed(3)),
        surprise: Number(analysis.surprise.toFixed(3)),
        normalEvidence: Number(analysis.normalEvidence.toFixed(3)),
        unexpectedEvidence: Number(analysis.unexpectedEvidence.toFixed(3)),
        unexpectedSelectionCount: getAreaUnexpectedSelectionCount(nextState, analysis.area),
        signalStatus: getUnexpectedSignalStatus(nextState, analysis.area),
      })));
      console.groupEnd();
    }
  }

    // ==========================================================
// 4. MÉTRICAS DE LA RESPUESTA
// ==========================================================

  const selectionWeights =
    selectedIndices.map(
      (_, position) =>
        isOrderedMultiSelect
          ? getSelectionWeight(position)
          : 1.0
    );


  const selectionStrength =
    selectionWeights.length > 0
      ? selectionWeights.reduce(
          (sum, weight) =>
            sum + weight,
          0
        ) / selectionWeights.length
      : 0;


  const concentration =
    calculateConcentration(
      concentrationSelections
    );


  const coherence =
    calculateCoherence(
      coherenceSelections
    );


  const discrimination =
    calculateDiscrimination(
      discriminationSelections
    );

    


  const metrics: ResponseMetrics = {

    selectionStrength,

    concentration,

    coherence,

    discrimination,

  };


  console.log(
    "📊 MÉTRICAS DE RESPUESTA:",
    metrics
  );


  // ==========================================================
// 5. COBERTURA
// ==========================================================

const dimensionsWithEvidence =
  nextState.evidence.map(
    evidence =>
      evidence.dimension
  );


const coverage =
  calculateCoverage(
    dimensionsWithEvidence
  );


console.log(
  "📚 COVERAGE:",
  coverage
);


// ==========================================================
// 6. CONFIDENCE
// ==========================================================

const confidence =
  calculateConfidence(
    metrics
  );

console.log(
  "🔐 CONFIDENCE:",
  confidence
);

// ==========================================================
// 🧪 DIAGNÓSTICO DE CONFIANZA
// ==========================================================

console.group("🧪 DIAGNÓSTICO DE CONFIANZA");

console.log("📌 SELECCIONES RECONSTRUIDAS:", {
  total: coherenceSelections.length,

  concentration: concentrationSelections,

  coherence: coherenceSelections.map(s => ({
    signalId: s.signal.id,
    position: s.position,
    dimension: s.signal.dimension,
    areaEffects: s.signal.areaEffects,
  })),

  discrimination: discriminationSelections.map(s => ({
    signalId: s.signal.id,
    dimension: s.signal.dimension,
    areaEffects: s.signal.areaEffects,
  })),
});

console.log("📊 COMPONENTES DE CONFIDENCE:", {
  selectionStrength,
  concentration,
  coherence,
  discrimination,
});

console.log("🔐 CONFIDENCE FINAL:", confidence);

console.log("🔐 AREA CONFIDENCE TRACE", Object.fromEntries(
  (Object.keys(VOCATIONAL_AREAS) as VocationalArea[]).map(area => [area, {
    evidence: nextState.areas[area]?.evidence.length ?? 0,
    coherence: nextState.areas[area]?.coherence ?? 0,
    discrimination: nextState.areas[area]?.discrimination ?? 0,
    concentration: nextState.areas[area]?.concentration ?? 0,
    coverage: nextState.areas[area]?.coverage ?? 0,
    confidence: nextState.areas[area]?.confidence ?? 0,
  }])
));
console.log("🔐 GLOBAL CONFIDENCE TRACE", {
  areaConfidenceContribution: confidence,
  dimensionConfidenceContribution: Object.values(nextState.dimensions).length > 0
    ? Object.values(nextState.dimensions).reduce((sum, dimension) => sum + dimension.confidence, 0) / Object.values(nextState.dimensions).length
    : 0,
  coverageContribution: coverage,
  coherenceContribution: coherence,
  discriminationContribution: discrimination,
  finalConfidence: confidence,
});

console.groupEnd();


// ==========================================================
// 7. ACTUALIZAR MÉTRICAS DE LAS DIMENSIONES AFECTADAS
// ==========================================================

const affectedDimensions =
  new Set<Dimension>(
    allSignals.map(
      signal =>
        signal.dimension
    )
  );

  // `coverage` siempre describe el mismo estado completo; no la última
  // dimensión tocada por una respuesta.
  for (const dimensionState of Object.values(nextState.dimensions)) {
    dimensionState.coverage = coverage;
  }

  for (
    const dimension of affectedDimensions
  ) {

    const dimensionState =
      nextState.dimensions[
        dimension
      ];

    if (!dimensionState) {
      continue;
    }

    dimensionState.coherence =
      metrics.coherence;

    dimensionState.discrimination =
      metrics.discrimination;

    dimensionState.concentration =
      metrics.concentration;

    nextState = updateDimensionConfidence(nextState, dimension, metrics);
  }

  // ==========================================================
  // AUDITORÍA MATEMÁTICA DE LA RESPUESTA
  // ==========================================================

console.log(
  "🧮 AUDITORÍA MATEMÁTICA:"
);

console.table(
  [...affectedDimensions].map(
    dimension => ({
      interpretationQuestionId,

      dimension,

      selectionWeight:
        Number(
          metrics.selectionStrength.toFixed(3)
        ),

      concentration:
        Number(
          metrics.concentration.toFixed(3)
        ),

      coherence:
        Number(
          metrics.coherence.toFixed(3)
        ),

      discrimination:
        Number(
          metrics.discrimination.toFixed(3)
        ),

      coverage:
        Number(
          coverage.toFixed(3)
        ),

      confidence:
        Number(
          (
            nextState.dimensions[
              dimension
            ]?.confidence ?? 0
          ).toFixed(3)
        ),

      score:
        Number(
          (
            nextState.dimensions[
              dimension
            ]?.score ?? 0
          ).toFixed(3)
        ),
    })
  )
);

  // ==========================================================
  // 8. ACTUALIZAR CONFIANZA DE ÁREAS
  // ==========================================================

  const affectedAreas =
    new Set<VocationalArea>();


  for (const signal of allSignals) {

    for (
      const areaId of Object.keys(
        signal.areaEffects ?? {}
      )
    ) {

      affectedAreas.add(
        areaId as VocationalArea
      );
    }
  }


  for (
    const area of affectedAreas
  ) {

    nextState =
      updateAreaConfidence(
        nextState,
        area,
      );
  }

  // ==========================================================
// AUDITORÍA DE ÁREAS DESPUÉS DE ACTUALIZAR
// ==========================================================

console.log(
  "🎯 ÁREAS DESPUÉS DE ACTUALIZAR:"
);

console.table(
  [...affectedAreas].map(
    area => {

      const areaState =
        nextState.areas[area];

      return {
        area,

        score:
          Number(
            (areaState?.score ?? 0)
              .toFixed(3)
          ),

        confidence:
          Number(
            (areaState?.confidence ?? 0)
              .toFixed(3)
          ),

        evidence:
          areaState?.evidence.length ?? 0,

        dimensions:
          areaState?.dimensions ?? {},
      };
    }
  )
);



  // ==========================================================
  // 8. MATRIZ DE DIMENSIONES
  // ==========================================================

  console.log(
    "📊 MATRIZ DE DIMENSIONES:"
  );


  console.table(
    Object.entries(
      nextState.dimensions
    ).map(
      ([dimension, data]) => ({
        dimension,
        score: data.score,
        confidence: data.confidence,
        evidence:
          data.evidenceCount,
      })
    )
  );


  // ==========================================================
  // 8. MATRIZ DE ÁREAS
  // ==========================================================

  console.log(
    "🎯 MATRIZ DE ÁREAS:"
  );


  console.table(
    Object.entries(
      nextState.areas
    ).map(
      ([area, data]) => ({
        area,

        score:
          Number(
            data.score.toFixed(3)
          ),

        confidence:
          Number(
            data.confidence.toFixed(3)
          ),

        evidence:
          data.evidence.length,
      })
    )
  );

  console.log(
  "📊 MATRIZ DE DIMENSIONES — DATOS:",
  Object.entries(nextState.dimensions)
);

console.table(
  Object.entries(nextState.dimensions).map(
    ([dimension, data]) => ({
      dimension,
      score: Number(data.score.toFixed(3)),
      confidence: Number(data.confidence.toFixed(3)),
      evidence: data.evidenceCount,
      coherence: Number(
        data.coherence.toFixed(3)
      ),
      discrimination: Number(
        data.discrimination.toFixed(3)
      ),
      concentration: Number(
        data.concentration.toFixed(3)
      ),
      coverage: Number(
        data.coverage.toFixed(3)
      ),
    })
  )
);

console.log(
  "🎯 MATRIZ DE ÁREAS — DATOS:",
  Object.entries(nextState.areas)
);

console.table(
  Object.entries(nextState.areas).map(
    ([area, data]) => ({
      area,
      score: Number(
        data.score.toFixed(3)
      ),
      confidence: Number(
        data.confidence.toFixed(3)
      ),
      evidence:
        data.evidence.length,
    })
  )
);


  // ==========================================================
  // 9. ESTADO FINAL
  // ==========================================================

  console.log(
    "📈 ESTADO DESPUÉS:",
    structuredClone(nextState)
  );

  console.groupEnd();


  logAreaEvidenceAudit(state, nextState, questionId);

  return nextState;
}
