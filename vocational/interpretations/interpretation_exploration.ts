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
}

export function getExplorationInterpretation(
  questionId: string,
  answerIndex: number
): ExplorationAnswerInterpretation | null {
  const interpretation = EXPLORATION_INTERPRETATIONS[questionId]?.[answerIndex] ?? null;
  console.log("🔬 EXPLORATION INTERPRETATION", {
    questionId,
    found: Boolean(interpretation),
    signalIds: interpretation?.signalIds ?? [],
  });
  return interpretation;
}
export const EXPLORATION_INTERPRETATIONS:
  Record<string, ExplorationAnswerInterpretation[]> = {
  // ============================================================
  // INTERESES
  // ============================================================

  exploration_interests_01: [

    // 0 — Tecnología y computación
    {
      signalIds: ["technical_interest"],
      dimension: "Intereses",
      
      
    },

    // 1 — Ciencia e investigación
    {
      signalIds: ["scientific_interest"],
      dimension: "Intereses",
      
    },

    // 2 — Salud y bienestar
    {
      signalIds: ["health_interest"],
      dimension: "Intereses",
      
      
    },

    // 3 — Personas y comportamiento
    {
      signalIds: ["psychological_interest"],
      dimension: "Intereses",
      
      
    },

    // 4 — Negocios y emprendimiento
    {
      signalIds: ["business_interest"],
      dimension: "Intereses",
      
      
    },

    // 5 — Economía y finanzas
    {
      signalIds: ["financial_interest"],
      dimension: "Intereses",
      
      
    },

    // 6 — Comunicación y medios
    {
      signalIds: ["communication_interest"],
      dimension: "Intereses",
      
      
    },

    // 7 — Arte y diseño
    {
      signalIds: ["creative_interest"],
      dimension: "Intereses",
      
      
    },

    // 8 — Educación y desarrollo humano
    {
      signalIds: ["human_development_interest"],
      dimension: "Intereses",
      
      
    },

    // 9 — Derecho y sociedad
    {
      signalIds: ["social_humanistic_interest"],
      dimension: "Intereses",
      
     
    },

    // 10 — Ingeniería y construcción
    {
      signalIds: ["constructive_spatial_interest"],
      dimension: "Intereses",
      
      
    },

    // 11 — Naturaleza y medio ambiente
    {
      signalIds: ["environmental_interest"],
      dimension: "Intereses",
      
     
    },
  ],

  // ============================================================
  // HABILIDADES
  // ============================================================

  exploration_skills_01: [

    // 0 — Resolver problemas técnicos
    {
      signalIds: ["technical_ability"],
      dimension: "Habilidades",
    },

    // 1 — Analizar información y encontrar patrones
    {
      signalIds: ["analytical_ability"],
      dimension: "Habilidades",
    },

    // 2 — Comprender y atender las necesidades de las personas
    {
      signalIds: ["health_ability"],
      dimension: "Habilidades",
    },

    // 3 — Comprender a las personas y relacionarse con ellas
    {
      signalIds: ["interpersonal_ability"],
      dimension: "Habilidades",
    },

    // 4 — Coordinar personas y dirigir actividades
    {
      signalIds: ["leadership_ability"],
      dimension: "Habilidades",
    },

    // 5 — Trabajar con números y recursos
    {
      signalIds: ["numerical_ability"],
      dimension: "Habilidades",
    },

    // 6 — Explicar ideas y comunicar información
    {
      signalIds: ["communication_ability"],
      dimension: "Habilidades",
    },

    // 7 — Generar ideas y soluciones creativas
    {
      signalIds: ["creative_ability"],
      dimension: "Habilidades",
    },

    // 8 — Enseñar y acompañar procesos de aprendizaje
    {
      signalIds: ["pedagogical_ability"],
      dimension: "Habilidades",
    },

    // 9 — Argumentar y analizar problemas sociales
    {
      signalIds: ["social_analysis_ability"],
      dimension: "Habilidades",
    },

    // 10 — Construir y resolver problemas concretos
    {
      signalIds: ["solving_ability"],
      dimension: "Habilidades",
    },

    // 11 — Comprender sistemas naturales y ambientales
    {
      signalIds: ["natural_systems_ability"],
      dimension: "Habilidades",
    },
  ],

    // ============================================================
  // PENSAMIENTO
  // ============================================================

  exploration_thinking_01: [

    // 0 — Ordenar información y encontrar relaciones lógicas
    {
      signalIds: ["structured_thinking"],
      dimension: "Pensamiento",
    },

    // 1 — Analizar evidencia y comprender fenómenos
    {
      signalIds: ["scientific_thinking"],
      dimension: "Pensamiento",
    },

    // 2 — Identificar problemas y formular explicaciones
    {
      signalIds: ["diagnostic_thinking"],
      dimension: "Pensamiento",
    },

    // 3 — Comprender comportamientos y contextos humanos
    {
      signalIds: ["psychological_thinking"],
      dimension: "Pensamiento",
    },

    // 4 — Identificar oportunidades y planificar acciones
    {
      signalIds: ["strategic_thinking"],
      dimension: "Pensamiento",
    },

    // 5 — Analizar información numérica y cuantitativa
    {
      signalIds: ["quantitative_thinking"],
      dimension: "Pensamiento",
    },

    // 6 — Estructurar ideas y construir mensajes persuasivos
    {
      signalIds: ["persuasive_thinking"],
      dimension: "Pensamiento",
    },

    // 7 — Generar posibilidades y soluciones originales
    {
      signalIds: ["creative_thinking"],
      dimension: "Pensamiento",
    },

    // 8 — Comprender procesos de aprendizaje y desarrollo
    {
      signalIds: ["developmental_thinking"],
      dimension: "Pensamiento",
    },

    // 9 — Cuestionar, evaluar evidencias y argumentar
    {
      signalIds: ["critical_thinking"],
      dimension: "Pensamiento",
    },

    // 10 — Comprender problemas concretos y desarrollar soluciones
    {
      signalIds: ["practical_thinking"],
      dimension: "Pensamiento",
    },

    // 11 — Comprender relaciones entre sistemas naturales
    {
      signalIds: ["systems_thinking"],
      dimension: "Pensamiento",
    },
  ],


  // ============================================================
  // ACTIVIDADES
  // ============================================================

  exploration_activities_01: [

    // 0 — Crear una aplicación
    {
      signalIds: ["problem_solving"],
      dimension: "Actividades",
      
    },

    // 1 — Investigar
    {
      signalIds: ["researching_solving"],
      dimension: "Actividades",
    },

    // 2 — Ayudar a mejorar la salud
    {
      signalIds: ["helping"],
      dimension: "Actividades",
      
    },

    // 3 — Comprender comportamiento
    {
      signalIds: ["supporting"],
      dimension: "Actividades",
      
    },

    // 4 — Crear un negocio
    {
      signalIds: ["project_management"],
      dimension: "Actividades",
      
    },

    // 5 — Analizar datos
    {
      signalIds: ["decision_making"],
      dimension: "Actividades",
      
    },

    // 6 — Crear una campaña
    {
      signalIds: ["communicating"],
      dimension: "Actividades",
    },

    // 7 — Diseñar algo visual
    {
      signalIds: ["creating"],
      dimension: "Actividades",
    },

    // 8 — Enseñar
    {
      signalIds: ["teaching"],
      dimension: "Actividades",
      
    },

    // 9 — Analizar un problema social
    {
      signalIds: ["social_analysis"],
      dimension: "Actividades",
      
    },

    // 10 — Diseñar o construir una solución física
    {
      signalIds: ["building"],
      dimension: "Actividades",
      
    },

    // 11 — Naturaleza y medio ambiente
    {
      signalIds: ["nature_exploration"],
      dimension: "Actividades",
      
    },
  ],


    // ============================================================
  // ENTORNO
  // ============================================================

  exploration_environment_01: [

    // 0 — Trabajar con tecnología y sistemas
    {
      signalIds: ["technical_environment"],
      dimension: "Entorno",
    },

    // 1 — Investigar y generar conocimiento
    {
      signalIds: ["research_environment"],
      dimension: "Entorno",
    },

    // 2 — Cuidar y promover el bienestar de las personas
    {
      signalIds: ["wellbeing_environment"],
      dimension: "Entorno",
    },

    // 3 — Interactuar directamente con personas
    {
      signalIds: ["people_environment"],
      dimension: "Entorno",
    },

    // 4 — Trabajar en organizaciones y negocios
    {
      signalIds: ["business_environment"],
      dimension: "Entorno",
    },

    // 5 — Analizar recursos, datos y decisiones financieras
    {
      signalIds: ["financial_environment"],
      dimension: "Entorno",
    },

    // 6 — Comunicar ideas e interactuar con audiencias
    {
      signalIds: ["communication_environment"],
      dimension: "Entorno",
    },

    // 7 — Crear, diseñar y experimentar
    {
      signalIds: ["creative_environment"],
      dimension: "Entorno",
    },

    // 8 — Enseñar y desarrollar personas
    {
      signalIds: ["educational_environment"],
      dimension: "Entorno",
    },

    // 9 — Trabajar con sociedad, instituciones y normas
    {
      signalIds: ["social_environment"],
      dimension: "Entorno",
    },

    // 10 — Trabajar con estructuras, infraestructura y soluciones técnicas
    {
      signalIds: ["technical_construction_environment"],
      dimension: "Entorno",
    },

    // 11 — Trabajar con naturaleza y medio ambiente
    {
      signalIds: ["natural_environment"],
      dimension: "Entorno",
    },
  ],

  // ============================================================
  // MOTIVACIONES
  // ============================================================

  exploration_motivation_01: [

    // 0 — Superar desafíos
    {
      signalIds: ["challenge_motivation"],
      dimension: "Motivaciones",
    },

    // 1 — Descubrir y comprender
    {
      signalIds: ["learning_motivation"],
      dimension: "Motivaciones",
    },

    // 2 — Mejorar el bienestar
    {
      signalIds: ["impact_motivation"],
      dimension: "Motivaciones",
    },

    // 3 — Comprender y transformar a las personas
    {
      signalIds: ["personal_impact"],
      dimension: "Motivaciones",
    },

    // 4 — Crear oportunidades y crecer
    {
      signalIds: ["achievement"],
      dimension: "Motivaciones",
    },

    // 5 — Alcanzar seguridad y éxito económico
    {
      signalIds: ["financial_success"],
      dimension: "Motivaciones",
    },

    // 6 — Influir y generar impacto
    {
      signalIds: ["influence_motivation"],
      dimension: "Motivaciones",
    },

    // 7 — Expresar ideas y crear algo propio
    {
      signalIds: ["independence_motivation"],
      dimension: "Motivaciones",
    },

    // 8 — Ayudar y desarrollar personas
    {
      signalIds: ["service_motivation"],
      dimension: "Motivaciones",
    },

    // 9 — Generar cambios en la sociedad
    {
      signalIds: ["social_impact"],
      dimension: "Motivaciones",
    },

    // 10 — Construir y dejar resultados concretos
    {
      signalIds: ["concrete_results"],
      dimension: "Motivaciones",
    },

    // 11 — Proteger y preservar la naturaleza
    {
      signalIds: ["environmental_impact"],
      dimension: "Motivaciones",
    },
  ],

  // ============================================================
  // VALORES
  // ============================================================

  exploration_values_01: [

    // 0 — Innovación
    {
      signalIds: ["innovation"],
      dimension: "Valores",
    },

    // 1 — Rigor y conocimiento
    {
      signalIds: ["knowledge_rigor"],
      dimension: "Valores",
    },

    // 2 — Bienestar humano
    {
      signalIds: ["human_wellbeing"],
      dimension: "Valores",
    },

    // 3 — Comprensión humana
    {
      signalIds: ["human_understanding"],
      dimension: "Valores",
    },

    // 4 — Autonomía y emprendimiento
    {
      signalIds: ["autonomy"],
      dimension: "Valores",
    },

    // 5 — Seguridad y estabilidad
    {
      signalIds: ["stability"],
      dimension: "Valores",
    },

    // 6 — Expresión e influencia
    {
      signalIds: ["influence"],
      dimension: "Valores",
    },

    // 7 — Creatividad y expresión
    {
      signalIds: ["creative_expression"],
      dimension: "Valores",
    },

    // 8 — Desarrollo de las personas
    {
      signalIds: ["human_development"],
      dimension: "Valores",
    },

    // 9 — Justicia y responsabilidad social
    {
      signalIds: ["social_justice"],
      dimension: "Valores",
    },

    // 10 — Precisión y excelencia técnica
    {
      signalIds: ["technical_excellence"],
      dimension: "Valores",
    },

    // 11 — Sostenibilidad
    {
      signalIds: ["sustainability"],
      dimension: "Valores",
    },
  ],
};
