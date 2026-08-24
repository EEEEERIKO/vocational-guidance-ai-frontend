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
  id: "technical_curiosity",
  name: "Curiosidad tecnológica",
  description: "Interés por comprender, explorar o utilizar tecnología.",
  dimension: "Intereses",
  areaEffects: {
    A1: 1.0,
    A11: 0.7,
    A2: 0.4,
  },
},

{
  id: "scientific_curiosity",
  name: "Curiosidad científica",
  description: "Interés por comprender fenómenos y descubrir cómo funcionan las cosas.",
  dimension: "Intereses",
  areaEffects: {
    A2: 1.0,
    A3: 0.7,
    A12: 0.7,
    A1: 0.7,
  },
},

{
  id: "human_interest",
  name: "Interés por las personas",
  description: "Interés por comprender, ayudar o interactuar con otras personas.",
  dimension: "Intereses",
  areaEffects: {
    A4: 1.0,
    A3: 0.7,
    A9: 0.7,
    A10: 0.4,
  },
},

{
  id: "business_interest",
  name: "Interés empresarial",
  description: "Interés por negocios, oportunidades, organizaciones y emprendimiento.",
  dimension: "Intereses",
  areaEffects: {
    A5: 1.0,
    A6: 0.7,
    A7: 0.4,
    A10: 0.4,
  },
},

{
  id: "financial_interest",
  name: "Interés financiero",
  description: "Interés por dinero, mercados, economía y análisis financiero.",
  dimension: "Intereses",
  areaEffects: {
    A6: 1.0,
    A5: 0.7,
  },
},

{
  id: "creative_interest",
  name: "Interés creativo",
  description: "Interés por crear, imaginar y expresar ideas de manera original.",
  dimension: "Intereses",
  areaEffects: {
    A8: 1.0,
    A7: 0.7,
    
  },
},

{
  id: "communication_interest",
  name: "Interés comunicativo",
  description: "Interés por comunicar ideas, influir, informar o conectar con audiencias.",
  dimension: "Intereses",
  areaEffects: {
    A7: 1.0,
    A10: 0.4,
    A9: 0.4,
    A5: 0.4,
  },
},

{
  id: "social_interest",
  name: "Interés social",
  description: "Interés por comprender o participar en asuntos sociales y humanos.",
  dimension: "Intereses",
  areaEffects: {
    A10: 1.0,
    A9: 0.7,
    A4: 0.7,
    A3: 0.4,
  },
},

{
  id: "environmental_interest",
  name: "Interés ambiental",
  description: "Interés por naturaleza, medio ambiente y sostenibilidad.",
  dimension: "Intereses",
  areaEffects: {
    A12: 1.0,
    A2: 0.7,
    A11: 0.4,
    A3: 0.4,
  },
},

{
  id: "spatial_interest",
  name: "Interés espacial y constructivo",
  description: "Interés por espacios, estructuras, objetos y construcción.",
  dimension: "Intereses",
  areaEffects: {
    A11: 1.0,
    A8: 0.7,
    A12: 0.4,
  },
},

// ============================================================
// HABILIDADES
// ============================================================

{
  id: "logical_reasoning",
  name: "Razonamiento lógico",
  description: "Facilidad percibida para analizar relaciones, reglas y problemas lógicos.",
  dimension: "Habilidades",
  areaEffects: {
   A1: 0.7,   
    A2: 0.4,   
    A6: 0.7,
    A11: 0.7,
  },
},

{
  id: "analytical_ability",
  name: "Capacidad analítica",
  description: "Facilidad percibida para analizar información y encontrar patrones.",
  dimension: "Habilidades",
  areaEffects: {
    A2: 0.7,
    A6: 1.0,
    A1: 0.4,
    A3: 0.7,  
    A12: 0.7,  
  },
},

{
  id: "creative_ability",
  name: "Capacidad creativa",
  description: "Facilidad percibida para generar ideas y soluciones originales.",
  dimension: "Habilidades",
  areaEffects: {
    A8: 1.0,
    A7: 0.4,
    A5: 0.7,
    A11: 0.4,
  },
},

{
  id: "communication_ability",
  name: "Capacidad comunicativa",
  description: "Facilidad percibida para explicar, expresar y transmitir ideas.",
  dimension: "Habilidades",
  areaEffects: {
    A7: 0.7,
    A9: 0.7,
    A10: 0.7,
    A4: 0.7,
  },
},

{
  id: "interpersonal_ability",
  name: "Capacidad interpersonal",
  description: "Facilidad percibida para comprender e interactuar con otras personas.",
  dimension: "Habilidades",
  areaEffects: {
    A4: 1.0,
    A9: 0.7,
    A3: 1.0,
    A10: 0.7,
  },
},

{
  id: "organizational_ability",
  name: "Capacidad organizativa",
  description: "Facilidad percibida para organizar tareas, recursos y actividades.",
  dimension: "Habilidades",
  areaEffects: {
    A5: 1.0,
    A9: 0.4,
    A11: 0.4,
    A7: 0.4,
    A12: 0.7,
  },
},

{
  id: "leadership_ability",
  name: "Capacidad de liderazgo",
  description: "Facilidad percibida para coordinar, orientar o movilizar personas.",
  dimension: "Habilidades",
  areaEffects: {
    A5: 0.7,
    A7: 0.4,   
    A9: 0.4,  
    A10: 0.4,
  },
},

{
  id: "technical_ability",
  name: "Capacidad técnica",
  description: "Facilidad percibida para construir, utilizar o comprender sistemas técnicos.",
  dimension: "Habilidades",
  areaEffects: {
    A1: 0.4,
    A11: 0.7,
    A2: 0.4,
    A6: 0.4,
  },
},


// ============================================================
// ACTIVIDADES
// ============================================================

{
  id: "problem_solving",
  name: "Resolución de problemas",
  description: "Preferencia por actividades que implican encontrar soluciones.",
  dimension: "Actividades",
  areaEffects: {
    A1: 1.0,
    A2: 0.7,
    A6: 0.7,
    A11: 0.7,
  },
},

{
  id: "creating",
  name: "Creación",
  description: "Preferencia por actividades donde se produce algo nuevo.",
  dimension: "Actividades",
  areaEffects: {
    A8: 1.0,
    A1: 0.7,
    A7: 0.7,
    A5: 0.4,
  },
},

{
  id: "researching",
  name: "Investigación",
  description: "Preferencia por investigar, analizar y descubrir información.",
  dimension: "Actividades",
  areaEffects: {
    A2: 1.0,
    A1: 0.7,
    A3: 0.7,
    A4: 0.7,
    A6: 0.4,
  },
},

// ============================================================
// ACTIVIDADES
// ============================================================

{
  id: "problem_solving",
  name: "Resolución de problemas",
  description: "Preferencia por actividades que implican encontrar soluciones.",
  dimension: "Actividades",
  areaEffects: {
    A1: 1.0,
    A2: 0.8,
    A3: 0.5,
    A6: 0.8,
    A11: 0.7,
  },
},

{
  id: "creating",
  name: "Creación",
  description: "Preferencia por actividades donde se produce algo nuevo.",
  dimension: "Actividades",
  areaEffects: {
    A8: 1.0,
    A1: 0.6,
    A7: 0.6,
    A5: 0.5,
  },
},

{
  id: "researching",
  name: "Investigación",
  description: "Preferencia por investigar, analizar y descubrir información.",
  dimension: "Actividades",
  areaEffects: {
    A2: 1.0,
    A3: 0.7,
    A4: 0.7,
    A6: 0.5,
    A12: 0.7,
  },
},

{
  id: "helping",
  name: "Ayuda a personas",
  description: "Preferencia por actividades orientadas a ayudar o acompañar.",
  dimension: "Actividades",
  areaEffects: {
    A3: 1.0,
    A4: 1.0,
    A9: 1.0,
    A10: 0.4,
  },
},

{
  id: "communicating",
  name: "Comunicación",
  description: "Preferencia por hablar, escribir, explicar o transmitir ideas.",
  dimension: "Actividades",
  areaEffects: {
    A7: 1.0,
    A9: 0.6,
    A10: 0.6,
    A4: 0.5,
  },
},

{
  id: "organizing",
  name: "Organización",
  description: "Preferencia por planificar y coordinar actividades.",
  dimension: "Actividades",
  areaEffects: {
    A5: 1.0,
    A6: 0.7,
    A9: 0.5,
    A10: 0.5,
    A11: 0.4,
  },
},

{
  id: "building",
  name: "Construcción",
  description: "Preferencia por construir, modificar o trabajar con objetos y sistemas.",
  dimension: "Actividades",
  areaEffects: {
    A11: 1.0,
    A1: 0.6,
    A8: 0.6,
    A12: 0.5,
  },
},

{
  id: "leading",
  name: "Liderazgo",
  description: "Preferencia por coordinar personas y dirigir actividades.",
  dimension: "Actividades",
  areaEffects: {
     A5: 1.0,
    A7: 0.6,
    A9: 0.5,
    A10: 0.5,
    A4: 0.4,
  },
},
  // ============================================================
// ENTORNO
// ============================================================

{
  id: "independence",
  name: "Autonomía",
  description: "Preferencia por tener libertad para decidir cómo realizar el trabajo.",
  dimension: "Entorno",
  areaEffects: {
    A5: 0.6,
    A8: 0.7,
    A1: 0.5,
    A7: 0.4,
  },
},

{
  id: "teamwork",
  name: "Trabajo en equipo",
  description: "Preferencia por colaborar e interactuar con otras personas.",
  dimension: "Entorno",
  areaEffects: {
    A5: 0.5,
    A7: 0.5,
    A9: 0.7,
    A11: 0.6,
    A3: 0.5,
    A4: 0.5,
  },
},

{
  id: "structured_environment",
  name: "Entorno estructurado",
  description: "Preferencia por procesos, reglas y objetivos claramente definidos.",
  dimension: "Entorno",
  areaEffects: {
    A6: 0.7,
    A3: 0.6,
    A10: 0.7,
    A11: 0.6,
    A2: 0.5,
  },
},

{
  id: "dynamic_environment",
  name: "Entorno dinámico",
  description: "Preferencia por variedad, cambios y situaciones diferentes.",
  dimension: "Entorno",
  areaEffects: {
    A5: 0.6,
    A7: 0.6,
    A8: 0.6,
    A1: 0.5,
    A10: 0.5,
  },
},

{
  id: "technical_environment",
  name: "Entorno tecnológico",
  description: "Preferencia por trabajar con herramientas y sistemas tecnológicos.",
  dimension: "Entorno",
  areaEffects: {
    A1: 0.8,
    A11: 0.7,
    A2: 0.6,
    A6: 0.5,
  },
},

{
  id: "people_environment",
  name: "Entorno interpersonal",
  description: "Preferencia por interactuar directamente con personas.",
  dimension: "Entorno",
  areaEffects: {
    A3: 0.7,
    A4: 0.8,
    A9: 0.8,
    A10: 0.6,
  },
},

{
  id: "environmental_environment",
  name: "Entorno natural",
  description: "Preferencia por trabajar en contacto con la naturaleza, el medio ambiente o espacios al aire libre.",
  dimension: "Entorno",
  areaEffects: {
    A12: 1.0,
    A2: 0.4,
    A11: 0.4,
  },
},


// ============================================================
// MOTIVACIONES
// ============================================================

{
  id: "achievement",
  name: "Logro",
  description: "Motivación por alcanzar objetivos y obtener resultados.",
  dimension: "Motivaciones",
  areaEffects: {
    A5: 0.5,    
    A6: 0.5,    
    A1: 0.4,
    A11: 0.5,
    A8: 0.3,    
  },
},

{
  id: "learning",
  name: "Aprendizaje",
  description: "Motivación por aprender y desarrollar nuevas capacidades.",
  dimension: "Motivaciones",
  areaEffects: {
    A2: 1.0,
    A1: 0.4,    
    A3: 0.8,
    A4: 0.8,
    A8: 0.5,    
    A11: 0.4,
    A9: 0.5,    
  },
},

{
  id: "impact",
  name: "Impacto",
  description: "Motivación por generar un efecto positivo mediante el trabajo.",
  dimension: "Motivaciones",
  areaEffects: {
    A3: 1.0,
    A4: 1.0,
    A9: 1.0,
    A10: 0.8,
    A12: 0.8,
  },
},

{
  id: "financial_success",
  name: "Éxito económico",
  description: "Motivación por alcanzar estabilidad o crecimiento económico.",
  dimension: "Motivaciones",
  areaEffects: {
    A5: 0.8,    
    A6: 0.9,    
    A7: 0.4,
  },
},

{
  id: "recognition",
  name: "Reconocimiento",
  description: "Motivación por destacar y obtener reconocimiento por los resultados.",
  dimension: "Motivaciones",
  areaEffects: {
    A5: 0.4,    
    A7: 0.7,
    A8: 0.6,    
    A1: 0.3,
  },
},

{
  id: "challenge",
  name: "Desafío",
  description: "Motivación por superar problemas y situaciones difíciles.",
  dimension: "Motivaciones",
  areaEffects: {
    A1: 0.7,    
    A2: 0.7,
    A6: 0.6,
    A11: 0.8,
    A12: 0.4,  
  },
},

{
  id: "independence_motivation",
  name: "Independencia",
  description: "Motivación por tener libertad y control sobre el propio camino.",
  dimension: "Motivaciones",
  areaEffects: {
    A5: 0.4,    
    A8: 0.7,    
    A1: 0.3,
    A7: 0.5,
    A10: 0.5,   
  },
},

{
  id: "service_motivation",
  name: "Servicio",
  description: "Motivación por ayudar a otras personas y contribuir directamente a su bienestar.",
  dimension: "Motivaciones",
  areaEffects: {
    A9: 0.7,
    A10: 0.5,
    A3: 0.3,
    A4: 0.3,
  },
},

{
  id: "social_impact",
  name: "Impacto social",
  description: "Motivación por contribuir a la sociedad, mejorar las condiciones de otras personas o generar cambios sociales positivos.",
  dimension: "Motivaciones",
  areaEffects: {
    A10: 1.0,
    A9: 0.7,
    A4: 0.3,
    A3: 0.2,
  },
},

{
  id: "environmental_impact",
  name: "Impacto ambiental",
  description: "Motivación por proteger la naturaleza, contribuir a la sostenibilidad y generar un impacto positivo en el medio ambiente.",
  dimension: "Motivaciones",
  areaEffects: {
    A12: 1.0,
    A2: 0.5,
    A11: 0.4,
  },
},

// ============================================================
// VALORES
// ============================================================

{
  id: "stability",
  name: "Estabilidad",
  description: "Valoración de seguridad y estabilidad profesional.",
  dimension: "Valores",
  areaEffects: {
    A6: 0.6,
    A3: 0.4,
    A9: 0.4,
    A10: 0.4, // ↓
    A11: 0.6,
    A1: 0.3,  // ↓
  },
},

{
  id: "freedom",
  name: "Libertad",
  description: "Valoración de autonomía y capacidad de decisión.",
  dimension: "Valores",
  areaEffects: {
    A5: 0.6,
    A8: 0.9, // ↑
    A1: 0.3, // ↓
    A7: 0.8, // ↑
  },
},

{
  id: "growth",
  name: "Crecimiento",
  description: "Valoración del aprendizaje y desarrollo profesional.",
  dimension: "Valores",
  areaEffects: {
    A1: 0.4, // ↓
    A2: 0.9, // ↑
    A5: 0.5,
    A3: 0.4,
    A4: 0.4,
    A11: 0.4,
  },
},

{
  id: "work_life_balance",
  name: "Equilibrio",
  description: "Valoración del equilibrio entre vida personal y profesional.",
  dimension: "Valores",
  areaEffects: {
    A9: 0.5,
    A3: 0.4,
    A4: 0.4,
    A6: 0.5,
    A10: 0.4, // ↓
  },
},

{
  id: "service",
  name: "Servicio",
  description: "Valoración de contribuir al bienestar de otras personas.",
  dimension: "Valores",
  areaEffects: {
    A3: 0.6,
    A4: 0.6,
    A9: 0.6,
    A10: 0.6,
    A12: 0.6, // ↑
  },
},

{
  id: "innovation",
  name: "Innovación",
  description: "Valoración de la creatividad, cambio y generación de nuevas soluciones.",
  dimension: "Valores",
  areaEffects: {
    A1: 0.5, // ↓
    A5: 0.5,
    A8: 0.8, // ↑
    A7: 0.8, // ↑
    A2: 0.4,
    A11: 0.4,
  },
},

{
  id: "excellence",
  name: "Excelencia",
  description: "Valoración de la calidad y alto nivel de desempeño.",
  dimension: "Valores",
  areaEffects: {
    A1: 0.4, // ↓
    A2: 0.4,
    A3: 0.3,
    A6: 0.5,
    A11: 0.5,
    A5: 0.4,
  },
},

{
  id: "integrity",
  name: "Integridad",
  description: "Valoración de honestidad, responsabilidad y coherencia profesional.",
  dimension: "Valores",
  areaEffects: {
    A10: 0.6, // ↓
    A3: 0.4,
    A4: 0.4,
    A9: 0.4,
    A5: 0.4,
    A6: 0.4,
  },
},

{
  id: "sustainability",
  name: "Sostenibilidad",
  description: "Valoración de la protección del medio ambiente y el uso responsable de los recursos.",
  dimension: "Valores",
  areaEffects: {
    A12: 1.0,
    A2: 0.4,
    A11: 0.4,
  },
},
];