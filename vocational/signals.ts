import { Dimension } from "./types";

export interface Signal {
  id: string;
  name: string;
  description: string;
  dimension: Dimension;

  areaEffects: Partial<Record<string, number>>;
}

export const SIGNALS: Signal[] = [
// ============================================================
// INTERESES
// ============================================================

{
  id: "technical_interest",
  name: "Interés tecnológico",
  description:
    "Interés por comprender, explorar o utilizar tecnología, sistemas y herramientas digitales.",
  dimension: "Intereses",
  areaEffects: {
    A1: 1.0,
    A11: 0.7,
    A2: 0.4,
  },
},

{
  id: "scientific_interest",
  name: "Curiosidad científica",
  description:
    "Interés por comprender fenómenos, investigar y descubrir cómo funcionan las cosas.",
  dimension: "Intereses",
  areaEffects: {
    A2: 1.0,
    A12: 0.7,
    A1: 0.4,
  },
},

{
  id: "health_interest",
  name: "Interés por la salud",
  description:
    "Interés por el bienestar físico, la salud y el cuidado de las personas.",
  dimension: "Intereses",
  areaEffects: {
    A3: 1.0,
    A9: 0.7,
    A4: 0.4,
  },
},

{
  id: "psychological_interest",
  name: "Interés por la mente y el comportamiento",
  description:
    "Interés por comprender la mente, las emociones, el comportamiento y las relaciones humanas.",
  dimension: "Intereses",
  areaEffects: {
    A4: 1.0,
    A3: 0.7,
    A10: 0.4,
  },
},

{
  id: "business_interest",
  name: "Interés empresarial",
  description:
    "Interés por los negocios, el emprendimiento, las organizaciones y la creación de oportunidades.",
  dimension: "Intereses",
  areaEffects: {
    A5: 1.0,
    A7: 0.7,
    A6: 0.4,
  },
},

{
  id: "financial_interest",
  name: "Interés económico y financiero",
  description:
    "Interés por la economía, las finanzas, los recursos y el análisis de decisiones económicas.",
  dimension: "Intereses",
  areaEffects: {
    A6: 1.0,
    A5: 0.7,
    A10: 0.4,
  },
},

{
  id: "communication_interest",
  name: "Interés por la comunicación",
  description:
    "Interés por comunicar ideas, transmitir mensajes, informar e influir en otras personas.",
  dimension: "Intereses",
  areaEffects: {
    A7: 1.0,
    A10: 0.7,
    A5: 0.4,
  },
},

{
  id: "creative_interest",
  name: "Interés creativo y artístico",
  description:
    "Interés por crear, imaginar y expresar ideas mediante recursos visuales, artísticos o creativos.",
  dimension: "Intereses",
  areaEffects: {
    A8: 1.0,
    A7: 0.7,
    A11: 0.4,
  },
},

{
  id: "human_development_interest",
  name: "Interés por enseñar y desarrollar personas",
  description:
    "Interés por enseñar, acompañar y contribuir al aprendizaje y desarrollo de otras personas.",
  dimension: "Intereses",
  areaEffects: {
    A9: 1.0,
    A4: 0.7,
    A3: 0.4,
  },
},

{
  id: "social_humanistic_interest",
  name: "Interés social y humanístico",
  description:
    "Interés por comprender la sociedad, las instituciones, las normas y los asuntos humanos.",
  dimension: "Intereses",
  areaEffects: {
    A10: 1.0,
    A9: 0.7,
    A6: 0.4,
  },
},

{
  id: "constructive_spatial_interest",
  name: "Interés constructivo y espacial",
  description:
    "Interés por estructuras, espacios, objetos, construcción y sistemas físicos.",
  dimension: "Intereses",
  areaEffects: {
    A11: 1.0,
    A1: 0.7,
    A8: 0.4,
  },
},

{
  id: "environmental_interest",
  name: "Interés por la naturaleza",
  description:
    "Interés por la naturaleza, los ecosistemas, el medio ambiente y la sostenibilidad.",
  dimension: "Intereses",
  areaEffects: {
    A12: 1.0,
    A2: 0.7,
    A3: 0.4,
  },
},

// ============================================================
// HABILIDADES
// ============================================================

{
  id: "technical_ability",
  name: "Capacidad tecnológica",
  description:
    "Facilidad percibida para comprender, utilizar y resolver problemas relacionados con tecnología y sistemas digitales.",
  dimension: "Habilidades",
  areaEffects: {
    A1: 1.0,
    A2: 0.7,
    A7: 0.4,
  },
},

{
  id: "analytical_ability",
  name: "Capacidad analítica",
  description:
    "Facilidad percibida para analizar información, identificar relaciones, encontrar patrones y evaluar situaciones.",
  dimension: "Habilidades",
  areaEffects: {
    A2: 1.0,
    A6: 0.7,
    A10: 0.4,
  },
},

{
  id: "health_ability",
  name: "Capacidad para comprender y atender personas",
  description:
    "Facilidad percibida para comprender necesidades y contribuir al bienestar y atención de otras personas.",
  dimension: "Habilidades",
  areaEffects: {
    A3: 1.0,
    A4: 0.7,
    A9: 0.4,
  },
},

{
  id: "interpersonal_ability",
  name: "Capacidad interpersonal",
  description:
    "Facilidad percibida para comprender a otras personas, relacionarse con ellas y desenvolverse eficazmente en situaciones interpersonales.",
  dimension: "Habilidades",
  areaEffects: {
    A4: 1.0,
    A9: 0.7,
    A3: 0.4,
  },
},

{
  id: "leadership_ability",
  name: "Capacidad de liderazgo y gestión",
  description:
    "Facilidad percibida para coordinar personas, organizar recursos, tomar decisiones y dirigir actividades hacia objetivos.",
  dimension: "Habilidades",
  areaEffects: {
    A5: 1.0,
    A6: 0.7,
    A7: 0.4,
  },
},

{
  id: "numerical_ability",
  name: "Capacidad numérica y financiera",
  description:
    "Facilidad percibida para trabajar con números, recursos, cálculos y situaciones financieras.",
  dimension: "Habilidades",
  areaEffects: {
    A6: 1.0,
    A2: 0.7,
    A5: 0.4,
  },
},

{
  id: "communication_ability",
  name: "Capacidad comunicativa",
  description:
    "Facilidad percibida para expresar ideas, explicar información, adaptar mensajes y comunicarse eficazmente.",
  dimension: "Habilidades",
  areaEffects: {
    A7: 1.0,
    A10: 0.7,
    A9: 0.4,
  },
},

{
  id: "creative_ability",
  name: "Capacidad creativa",
  description:
    "Facilidad percibida para generar ideas originales, imaginar posibilidades y desarrollar soluciones creativas.",
  dimension: "Habilidades",
  areaEffects: {
    A8: 1.0,
    A11: 0.7,
    A7: 0.4,
  },
},

{
  id: "pedagogical_ability",
  name: "Capacidad pedagógica y de acompañamiento",
  description:
    "Facilidad percibida para enseñar, explicar, orientar y acompañar procesos de aprendizaje y desarrollo personal.",
  dimension: "Habilidades",
  areaEffects: {
    A9: 1.0,
    A3: 0.7,
    A4: 0.4,
  },
},

{
  id: "social_analysis_ability",
  name: "Capacidad de argumentación y análisis social",
  description:
    "Facilidad percibida para construir argumentos, analizar situaciones sociales y comprender problemas relacionados con la sociedad.",
  dimension: "Habilidades",
  areaEffects: {
    A10: 1.0,
    A7: 0.7,
    A6: 0.4,
  },
},

{
  id: "solving_ability",
  name: "Capacidad técnica y constructiva",
  description:
    "Facilidad percibida para construir, manipular, comprender o resolver problemas relacionados con sistemas, estructuras y espacios físicos.",
  dimension: "Habilidades",
  areaEffects: {
    A11: 1.0,
    A1: 0.7,
    A8: 0.4,
  },
},

{
  id: "natural_systems_ability",
  name: "Capacidad para comprender sistemas naturales",
  description:
    "Facilidad percibida para comprender fenómenos naturales, ecosistemas y relaciones entre los componentes del medio ambiente.",
  dimension: "Habilidades",
  areaEffects: {
    A12: 1.0,
    A11: 0.7,
    A2: 0.4,
  },
},

// ============================================================
// PENSAMIENTO
// ============================================================

{
  id: "structured_thinking",
  name: "Pensamiento lógico y sistemático",
  description:
    "Tendencia a organizar información, identificar relaciones lógicas y resolver problemas mediante procedimientos estructurados.",
  dimension: "Pensamiento",
  areaEffects: {
    A1: 1.0,
    A6: 0.7,
    A11: 0.4,
  },
},

{
  id: "scientific_thinking",
  name: "Pensamiento científico",
  description:
    "Tendencia a formular explicaciones, analizar evidencia y comprender fenómenos mediante razonamiento sistemático.",
  dimension: "Pensamiento",
  areaEffects: {
    A2: 1.0,
    A12: 0.7,
    A1: 0.4,
  },
},

{
  id: "diagnostic_thinking",
  name: "Pensamiento clínico y diagnóstico",
  description:
    "Tendencia a identificar problemas, interpretar información relevante y formular posibles explicaciones para comprender situaciones de bienestar.",
  dimension: "Pensamiento",
  areaEffects: {
    A3: 1.0,
    A4: 0.7,
    A8: 0.4,
  },
},

{
  id: "psychological_thinking",
  name: "Pensamiento psicológico y contextual",
  description:
    "Tendencia a comprender comportamientos, emociones y situaciones considerando el contexto y las características de las personas.",
  dimension: "Pensamiento",
  areaEffects: {
    A4: 1.0,
    A9: 0.7,
    A3: 0.4,
  },
},

{
  id: "strategic_thinking",
  name: "Pensamiento estratégico y emprendedor",
  description:
    "Tendencia a identificar oportunidades, evaluar alternativas y planificar acciones orientadas a objetivos.",
  dimension: "Pensamiento",
  areaEffects: {
    A5: 1.0,
    A7: 0.7,
    A6: 0.4,
  },
},

{
  id: "quantitative_thinking",
  name: "Pensamiento cuantitativo y financiero",
  description:
    "Tendencia a utilizar información numérica, analizar variables cuantitativas y evaluar situaciones económicas y financieras.",
  dimension: "Pensamiento",
  areaEffects: {
    A6: 1.0,
    A5: 0.7,
    A10: 0.4,
  },
},

{
  id: "persuasive_thinking",
  name: "Pensamiento comunicativo y persuasivo",
  description:
    "Tendencia a estructurar ideas, comprender audiencias y construir mensajes orientados a comunicar o influir.",
  dimension: "Pensamiento",
  areaEffects: {
    A7: 1.0,
    A10: 0.7,
    A5: 0.4,
  },
},

{
  id: "creative_thinking",
  name: "Pensamiento creativo y divergente",
  description:
    "Tendencia a generar múltiples posibilidades, establecer conexiones originales y explorar soluciones diferentes.",
  dimension: "Pensamiento",
  areaEffects: {
    A8: 1.0,
    A7: 0.7,
    A11: 0.4,
  },
},

{
  id: "developmental_thinking",
  name: "Pensamiento pedagógico y desarrollador",
  description:
    "Tendencia a comprender procesos de aprendizaje y desarrollo, identificando formas de explicar, orientar y acompañar a otras personas.",
  dimension: "Pensamiento",
  areaEffects: {
    A9: 1.0,
    A4: 0.7,
    A3: 0.4,
  },
},

{
  id: "critical_thinking",
  name: "Pensamiento crítico y argumentativo",
  description:
    "Tendencia a cuestionar afirmaciones, evaluar evidencias, identificar argumentos y construir conclusiones fundamentadas.",
  dimension: "Pensamiento",
  areaEffects: {
    A10: 1.0,
    A6: 0.7,
    A12: 0.4,
  },
},

{
  id: "practical_thinking",
  name: "Pensamiento espacial y práctico",
  description:
    "Tendencia a comprender estructuras, relaciones espaciales y problemas concretos para desarrollar soluciones prácticas.",
  dimension: "Pensamiento",
  areaEffects: {
    A11: 1.0,
    A1: 0.7,
    A8: 0.4,
  },
},

{
  id: "systems_thinking",
  name: "Pensamiento ecológico y sistémico",
  description:
    "Tendencia a comprender relaciones entre sistemas naturales, sus componentes y los efectos de las acciones sobre el entorno.",
  dimension: "Pensamiento",
  areaEffects: {
    A12: 1.0,
    A2: 0.7,
    A11: 0.4,
  },
},


// ============================================================
// ACTIVIDADES
// ============================================================

{
  id: "problem_solving",
  name: "Resolver problemas",
  description:
    "Preferencia por actividades que implican identificar problemas, analizar alternativas y encontrar soluciones.",
  dimension: "Actividades",
  areaEffects: {
    A1: 1.0,
    A2: 0.7,
    A6: 0.4,
  },
},

{
  id: "researching_solving",
  name: "Investigar y descubrir",
  description:
    "Preferencia por actividades que implican investigar, explorar información y descubrir nuevas explicaciones.",
  dimension: "Actividades",
  areaEffects: {
    A2: 1.0,
    A12: 0.7,
    A10: 0.4,
  },
},

{
  id: "helping",
  name: "Cuidar y mejorar el bienestar",
  description:
    "Preferencia por actividades orientadas a cuidar, prevenir problemas y mejorar el bienestar de las personas.",
  dimension: "Actividades",
  areaEffects: {
    A3: 1.0,
    A9: 0.7,
    A4: 0.4,
  },
},

{
  id: "supporting",
  name: "Comprender y acompañar personas",
  description:
    "Preferencia por actividades que implican comprender las experiencias de otras personas y acompañarlas en sus procesos.",
  dimension: "Actividades",
  areaEffects: {
    A4: 1.0,
    A3: 0.7,
    A9: 0.4,
  },
},

{
  id: "project_management",
  name: "Crear y gestionar proyectos",
  description:
    "Preferencia por actividades que implican desarrollar iniciativas, coordinar recursos y llevar proyectos hacia objetivos concretos.",
  dimension: "Actividades",
  areaEffects: {
    A5: 1.0,
    A7: 0.7,
    A11: 0.4,
  },
},

{
  id: "decision_making",
  name: "Analizar recursos y tomar decisiones",
  description:
    "Preferencia por actividades que implican analizar recursos, evaluar alternativas y tomar decisiones fundamentadas.",
  dimension: "Actividades",
  areaEffects: {
    A6: 1.0,
    A5: 0.7,
    A1: 0.4,
  },
},

{
  id: "communicating",
  name: "Comunicar e influir",
  description:
    "Preferencia por actividades que implican comunicar ideas, conectar con audiencias y generar influencia.",
  dimension: "Actividades",
  areaEffects: {
    A7: 1.0,
    A10: 0.7,
    A5: 0.4,
  },
},

{
  id: "creating",
  name: "Diseñar y crear",
  description:
    "Preferencia por actividades que implican imaginar, diseñar y producir soluciones o expresiones originales.",
  dimension: "Actividades",
  areaEffects: {
    A8: 1.0,
    A7: 0.7,
    A11: 0.4,
  },
},

{
  id: "teaching",
  name: "Enseñar y desarrollar personas",
  description:
    "Preferencia por actividades orientadas a enseñar, orientar y contribuir al desarrollo de otras personas.",
  dimension: "Actividades",
  areaEffects: {
    A9: 1.0,
    A4: 0.7,
    A3: 0.4,
  },
},

{
  id: "social_analysis",
  name: "Argumentar y analizar problemas sociales",
  description:
    "Preferencia por actividades que implican analizar situaciones sociales, evaluar argumentos y defender posiciones fundamentadas.",
  dimension: "Actividades",
  areaEffects: {
    A10: 1.0,
    A6: 0.7,
    A2: 0.4,
  },
},

{
  id: "building",
  name: "Construir y transformar",
  description:
    "Preferencia por actividades que implican construir, modificar o transformar objetos, estructuras y sistemas.",
  dimension: "Actividades",
  areaEffects: {
    A11: 1.0,
    A1: 0.7,
    A8: 0.4,
  },
},

{
  id: "nature_exploration",
  name: "Explorar y trabajar con la naturaleza",
  description:
    "Preferencia por actividades que implican explorar, observar y trabajar directamente con la naturaleza y el medio ambiente.",
  dimension: "Actividades",
  areaEffects: {
    A12: 1.0,
    A2: 0.7,
    A11: 0.4,
  },
},

 // ============================================================
// ENTORNO
// ============================================================

{
  id: "technical_environment",
  name: "Entorno tecnológico",
  description:
    "Preferencia por trabajar en contextos donde se utilizan herramientas, sistemas y tecnologías para desarrollar el trabajo.",
  dimension: "Entorno",
  areaEffects: {
    A1: 1.0,
    A11: 0.7,
    A6: 0.4,
  },
},

{
  id: "research_environment",
  name: "Entorno de investigación",
  description:
    "Preferencia por contextos orientados a investigar, analizar información y generar conocimiento.",
  dimension: "Entorno",
  areaEffects: {
    A2: 1.0,
    A12: 0.7,
    A1: 0.4,
  },
},

{
  id: "wellbeing_environment",
  name: "Entorno orientado al bienestar",
  description:
    "Preferencia por contextos laborales centrados en el cuidado, la salud y el desarrollo del bienestar de las personas.",
  dimension: "Entorno",
  areaEffects: {
    A3: 1.0,
    A9: 0.7,
    A4: 0.4,
  },
},

{
  id: "people_environment",
  name: "Entorno interpersonal",
  description:
    "Preferencia por contextos donde existe interacción directa con personas y comprensión de sus necesidades y comportamientos.",
  dimension: "Entorno",
  areaEffects: {
    A4: 1.0,
    A3: 0.7,
    A9: 0.4,
  },
},

{
  id: "business_environment",
  name: "Entorno empresarial",
  description:
    "Preferencia por contextos relacionados con organizaciones, negocios, proyectos y toma de decisiones empresariales.",
  dimension: "Entorno",
  areaEffects: {
    A5: 1.0,
    A7: 0.7,
    A6: 0.4,
  },
},

{
  id: "financial_environment",
  name: "Entorno financiero y analítico",
  description:
    "Preferencia por contextos donde se analizan recursos, datos, riesgos y decisiones económicas o financieras.",
  dimension: "Entorno",
  areaEffects: {
    A6: 1.0,
    A5: 0.7,
    A2: 0.4,
  },
},

{
  id: "communication_environment",
  name: "Entorno comunicativo",
  description:
    "Preferencia por contextos donde la comunicación, la interacción con audiencias y la transmisión de ideas son centrales.",
  dimension: "Entorno",
  areaEffects: {
    A7: 1.0,
    A10: 0.7,
    A5: 0.4,
  },
},

{
  id: "creative_environment",
  name: "Entorno creativo",
  description:
    "Preferencia por contextos que permiten crear, diseñar, experimentar y desarrollar ideas originales.",
  dimension: "Entorno",
  areaEffects: {
    A8: 1.0,
    A7: 0.7,
    A11: 0.4,
  },
},

{
  id: "educational_environment",
  name: "Entorno educativo y de desarrollo",
  description:
    "Preferencia por contextos orientados al aprendizaje, la enseñanza y el desarrollo de otras personas.",
  dimension: "Entorno",
  areaEffects: {
    A9: 1.0,
    A4: 0.7,
    A3: 0.4,
  },
},

{
  id: "social_environment",
  name: "Entorno social e institucional",
  description:
    "Preferencia por contextos relacionados con instituciones, sociedad, normas, asuntos públicos y problemáticas sociales.",
  dimension: "Entorno",
  areaEffects: {
    A10: 1.0,
    A6: 0.7,
    A7: 0.4,
  },
},

{
  id: "technical_construction_environment",
  name: "Entorno técnico y constructivo",
  description:
    "Preferencia por contextos donde se trabaja con estructuras, sistemas, objetos, infraestructura y soluciones técnicas.",
  dimension: "Entorno",
  areaEffects: {
    A11: 1.0,
    A1: 0.7,
    A8: 0.4,
  },
},

{
  id: "natural_environment",
  name: "Entorno natural",
  description:
    "Preferencia por contextos de trabajo relacionados con la naturaleza, el medio ambiente y los espacios al aire libre.",
  dimension: "Entorno",
  areaEffects: {
    A12: 1.0,
    A2: 0.7,
    A11: 0.4,
  },
},

// ============================================================
// MOTIVACIONES
// ============================================================

{
  id: "challenge_motivation",
  name: "Superar desafíos",
  description:
    "Motivación por enfrentarse a problemas difíciles, superar obstáculos y demostrar capacidad para resolver situaciones complejas.",
  dimension: "Motivaciones",
  areaEffects: {
    A1: 1.0,
    A11: 0.7,
    A2: 0.4,
  },
},

{
  id: "learning_motivation",
  name: "Descubrir y comprender",
  description:
    "Motivación por descubrir cómo funcionan las cosas, comprender fenómenos y ampliar el conocimiento.",
  dimension: "Motivaciones",
  areaEffects: {
    A2: 1.0,
    A1: 0.7,
    A12: 0.4,
  },
},

{
  id: "impact_motivation",
  name: "Mejorar el bienestar",
  description:
    "Motivación por contribuir al cuidado, la salud y el bienestar de las personas.",
  dimension: "Motivaciones",
  areaEffects: {
    A3: 1.0,
    A9: 0.7,
    A4: 0.4,
  },
},

{
  id: "personal_impact",
  name: "Comprender y transformar a las personas",
  description:
    "Motivación por comprender a las personas y contribuir positivamente a sus procesos de cambio y desarrollo.",
  dimension: "Motivaciones",
  areaEffects: {
    A4: 1.0,
    A3: 0.7,
    A9: 0.4,
  },
},

{
  id: "achievement",
  name: "Crear oportunidades y crecer",
  description:
    "Motivación por identificar oportunidades, desarrollar iniciativas y alcanzar crecimiento profesional o empresarial.",
  dimension: "Motivaciones",
  areaEffects: {
    A5: 1.0,
    A7: 0.7,
    A6: 0.4,
  },
},

{
  id: "financial_success",
  name: "Alcanzar seguridad y éxito económico",
  description:
    "Motivación por alcanzar estabilidad económica, administrar recursos y obtener crecimiento financiero.",
  dimension: "Motivaciones",
  areaEffects: {
    A6: 1.0,
    A5: 0.7,
    A1: 0.4,
  },
},

{
  id: "influence_motivation",
  name: "Influir y generar impacto",
  description:
    "Motivación por comunicar ideas, influir en otras personas y generar resultados visibles mediante la comunicación.",
  dimension: "Motivaciones",
  areaEffects: {
    A7: 1.0,
    A10: 0.7,
    A5: 0.4,
  },
},

{
  id: "independence_motivation",
  name: "Expresar ideas y crear algo propio",
  description:
    "Motivación por expresar ideas, desarrollar propuestas originales y crear productos o soluciones propias.",
  dimension: "Motivaciones",
  areaEffects: {
    A8: 1.0,
    A7: 0.7,
    A11: 0.4,
  },
},

{
  id: "service_motivation",
  name: "Ayudar y desarrollar personas",
  description:
    "Motivación por ayudar a otras personas, enseñarles y contribuir a su crecimiento y desarrollo.",
  dimension: "Motivaciones",
  areaEffects: {
    A9: 1.0,
    A4: 0.7,
    A3: 0.4,
  },
},

{
  id: "social_impact",
  name: "Generar cambios en la sociedad",
  description:
    "Motivación por contribuir a cambios sociales, defender ideas y mejorar las condiciones de la sociedad.",
  dimension: "Motivaciones",
  areaEffects: {
    A10: 1.0,
    A7: 0.7,
    A6: 0.4,
  },
},

{
  id: "concrete_results",
  name: "Construir y dejar resultados concretos",
  description:
    "Motivación por producir resultados tangibles, construir soluciones y ver materializado el resultado del propio trabajo.",
  dimension: "Motivaciones",
  areaEffects: {
    A11: 1.0,
    A1: 0.7,
    A8: 0.4,
  },
},

{
  id: "environmental_impact",
  name: "Proteger y preservar la naturaleza",
  description:
    "Motivación por proteger el medio ambiente, conservar los recursos naturales y contribuir a la sostenibilidad.",
  dimension: "Motivaciones",
  areaEffects: {
    A12: 1.0,
    A2: 0.7,
    A11: 0.4,
  },
},

// ============================================================
// VALORES
// ============================================================

{
  id: "innovation",
  name: "Innovación",
  description:
    "Valoración de la innovación, el cambio y la generación de nuevas soluciones.",
  dimension: "Valores",
  areaEffects: {
    A1: 1.0,
    A8: 0.7,
    A11: 0.4,
  },
},

{
  id: "knowledge_rigor",
  name: "Rigor y conocimiento",
  description:
    "Valoración del conocimiento, la precisión, la evidencia y la búsqueda de fundamentos sólidos.",
  dimension: "Valores",
  areaEffects: {
    A2: 1.0,
    A6: 0.7,
    A10: 0.4,
  },
},

{
  id: "human_wellbeing",
  name: "Bienestar humano",
  description:
    "Valoración del cuidado, la salud y las condiciones que favorecen el bienestar de las personas.",
  dimension: "Valores",
  areaEffects: {
    A3: 1.0,
    A9: 0.7,
    A4: 0.4,
  },
},

{
  id: "human_understanding",
  name: "Comprensión humana",
  description:
    "Valoración de la comprensión de las personas, sus comportamientos, experiencias y contextos.",
  dimension: "Valores",
  areaEffects: {
    A4: 1.0,
    A3: 0.7,
    A10: 0.4,
  },
},

{
  id: "autonomy",
  name: "Autonomía y emprendimiento",
  description:
    "Valoración de la autonomía, la iniciativa y la capacidad de crear oportunidades y tomar decisiones propias.",
  dimension: "Valores",
  areaEffects: {
    A5: 1.0,
    A7: 0.7,
    A6: 0.4,
  },
},

{
  id: "stability",
  name: "Seguridad y estabilidad",
  description:
    "Valoración de la seguridad, la estabilidad y la previsibilidad en el desarrollo profesional.",
  dimension: "Valores",
  areaEffects: {
    A6: 1.0,
    A5: 0.7,
    A2: 0.4,
  },
},

{
  id: "influence",
  name: "Expresión e influencia",
  description:
    "Valoración de la capacidad para expresar ideas, comunicarlas y generar influencia en otras personas.",
  dimension: "Valores",
  areaEffects: {
    A7: 1.0,
    A8: 0.7,
    A10: 0.4,
  },
},

{
  id: "creative_expression",
  name: "Creatividad y expresión",
  description:
    "Valoración de la creatividad, la originalidad y la posibilidad de expresar ideas mediante la creación.",
  dimension: "Valores",
  areaEffects: {
    A8: 1.0,
    A7: 0.7,
    A11: 0.4,
  },
},

{
  id: "human_development",
  name: "Desarrollo de las personas",
  description:
    "Valoración del aprendizaje, crecimiento y desarrollo integral de otras personas.",
  dimension: "Valores",
  areaEffects: {
    A9: 1.0,
    A4: 0.7,
    A3: 0.4,
  },
},

{
  id: "social_justice",
  name: "Justicia y responsabilidad social",
  description:
    "Valoración de la justicia, la responsabilidad social y la contribución al bienestar de la sociedad.",
  dimension: "Valores",
  areaEffects: {
    A10: 1.0,
    A9: 0.7,
    A6: 0.4,
  },
},

{
  id: "technical_excellence",
  name: "Precisión y excelencia técnica",
  description:
    "Valoración de la precisión, la calidad y el alto nivel de desempeño en soluciones técnicas y constructivas.",
  dimension: "Valores",
  areaEffects: {
    A11: 1.0,
    A1: 0.7,
    A8: 0.4,
  },
},

{
  id: "sustainability",
  name: "Sostenibilidad",
  description:
    "Valoración de la protección de la naturaleza, la conservación de los recursos y el desarrollo sostenible.",
  dimension: "Valores",
  areaEffects: {
    A12: 1.0,
    A2: 0.7,
    A11: 0.4,
  },
},

]