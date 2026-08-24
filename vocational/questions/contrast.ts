import { Question } from "../types";

export const CONTRAST_QUESTIONS: Question[] = [

  // ============================================================
  // INTERESES
  // ============================================================

  {
    id: "contrast_interests_01",
    phase: "Contraste",
    type: "multiple-choice",

    question:
      "Si tuvieras que elegir un proyecto para dedicarle bastante tiempo, ¿cuál te llamaría más la atención?",

    targetDimension: "Intereses",

    adaptive: true,

    options: [
      "Desarrollar una solución tecnológica para resolver un problema.",
      "Investigar y comprender a fondo cómo funciona algo.",
      "Diseñar una experiencia o producto creativo.",
      "Crear una estrategia para una organización o proyecto.",
      "Analizar información para encontrar una oportunidad.",
      "Desarrollar una iniciativa para ayudar a otras personas.",
    ],
  },


  // ============================================================
  // HABILIDADES
  // ============================================================

  {
    id: "contrast_skills_01",
    phase: "Contraste",
    type: "multiple-choice",

    question:
      "Si tuvieras que asumir una parte importante de un proyecto, ¿en cuál confiarías más en tu capacidad para obtener un buen resultado?",

    targetDimension: "Habilidades",

    adaptive: true,

    options: [
      "Resolver la parte técnica y hacer que el sistema funcione.",
      "Analizar información y encontrar qué está causando el problema.",
      "Diseñar una solución original y darle forma.",
      "Organizar el trabajo y asegurar que todo avance.",
      "Explicar las ideas y conseguir que otras personas las comprendan.",
      "Comprender a las personas y responder a sus necesidades.",
    ],
  },


  // ============================================================
  // PENSAMIENTO
  // ============================================================

  {
    id: "contrast_thinking_01",
    phase: "Contraste",
    type: "multiple-choice",

    question:
      "Si tuvieras que resolver uno de estos problemas, ¿cuál elegirías?",

    targetDimension: "Pensamiento",

    adaptive: true,

    options: [
      "Encontrar la causa de un problema dentro de un sistema.",
      "Analizar información contradictoria y determinar qué explicación es más sólida.",
      "Diseñar una solución diferente a las existentes.",
      "Encontrar una forma práctica de resolver una situación concreta.",
      "Comprender cómo se relacionan diferentes elementos dentro de un modelo.",
      "Resolver una situación teniendo en cuenta las necesidades de las personas.",
    ],
  },


  // ============================================================
  // ACTIVIDADES
  // ============================================================

  {
    id: "contrast_activities_01",
    phase: "Contraste",
    type: "multiple-choice",

    question:
      "Si tuvieras que participar durante varias semanas en un mismo proyecto, ¿qué parte del trabajo preferirías realizar?",

    targetDimension: "Actividades",

    adaptive: true,

    options: [
      "Construir y hacer funcionar una solución.",
      "Investigar información antes de tomar decisiones.",
      "Diseñar y crear algo nuevo.",
      "Analizar problemas y encontrar soluciones.",
      "Organizar y coordinar el trabajo.",
      "Comunicar ideas o presentar resultados.",
      "Ayudar directamente a las personas involucradas.",
    ],
  },


  // ============================================================
  // ENTORNO
  // ============================================================

  {
    id: "contrast_environment_01",
    phase: "Contraste",
    type: "multiple-choice",

    question:
      "Si tuvieras que trabajar durante varios meses en uno de estos contextos, ¿cuál elegirías?",

    targetDimension: "Entorno",

    adaptive: true,

    options: [
      "Un entorno donde puedas decidir cómo realizar tu trabajo.",
      "Un equipo donde la colaboración sea constante.",
      "Un entorno con procesos y objetivos claramente definidos.",
      "Un entorno con cambios frecuentes y problemas diferentes.",
      "Un entorno centrado en herramientas y sistemas tecnológicos.",
      "Un entorno con contacto directo y frecuente con personas.",
    ],
  },


  // ============================================================
  // MOTIVACIONES
  // ============================================================

  {
    id: "contrast_motivation_01",
    phase: "Contraste",
    type: "multiple-choice",

    question:
      "Si tuvieras que elegir qué resultado debería producir tu trabajo, ¿cuál tendría más valor para ti?",

    targetDimension: "Motivaciones",

    adaptive: true,

    options: [
      "Conseguir un resultado difícil y demostrar de lo que soy capaz.",
      "Aprender algo que aumente mis capacidades.",
      "Generar una mejora significativa para otras personas.",
      "Obtener una buena recompensa o crecimiento económico.",
      "Conseguir reconocimiento por la calidad de mi trabajo.",
      "Superar un desafío que inicialmente parecía complicado.",
      "Tener libertad para decidir el rumbo del proyecto.",
    ],
  },


  // ============================================================
  // VALORES
  // ============================================================

  {
    id: "contrast_values_01",
    phase: "Contraste",
    type: "multiple-choice",

    question:
      "Si tuvieras que priorizar uno de estos aspectos al elegir entre dos oportunidades profesionales, ¿cuál te costaría más renunciar?",

    targetDimension: "Valores",

    adaptive: true,

    options: [
      "Tener estabilidad y seguridad a largo plazo.",
      "Tener libertad para tomar mis propias decisiones.",
      "Tener oportunidades constantes de crecimiento.",
      "Mantener un buen equilibrio entre trabajo y vida personal.",
      "Contribuir directamente al bienestar de otras personas.",
      "Poder innovar y proponer nuevas soluciones.",
      "Alcanzar un alto nivel de calidad y desempeño.",
      "Trabajar de acuerdo con mis principios.",
    ],
  },

];