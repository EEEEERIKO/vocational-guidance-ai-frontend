// src/vocational/questions/discard.ts

import { Question } from "../types";

export const DISCARD_QUESTIONS: Question[] = [

  // ============================================================
  // INTERESES
  // ============================================================

  {
    id: "discard_interests_01",
    phase: "Descarte",
    type: "multiple-choice",

    question:
      "¿Cuál de estas áreas te generaría menos curiosidad por conocer?",

    targetDimension: "Intereses",

    dimension: "Intereses",

    adaptive: true,

    options: [
      "Tecnología y computación.",
      "Ciencia e investigación.",
      "Salud y bienestar.",
      "Personas y comportamiento.",
      "Negocios y emprendimiento.",
      "Economía y finanzas.",
      "Comunicación y medios.",
      "Arte y diseño.",
      "Educación y desarrollo humano.",
      "Derecho y sociedad.",
      "Ingeniería y construcción.",
      "Naturaleza y medio ambiente.",
    ],
  },


  // ============================================================
  // HABILIDADES
  // ============================================================

  {
    id: "discard_skills_01",
    phase: "Descarte",
    type: "multiple-choice",

    question:
      "¿En cuál de estas tareas sentirías que tienes menos confianza para desempeñarte?",

    targetDimension: "Habilidades",

    dimension: "Habilidades",

    adaptive: true,

    options: [
      "Resolver problemas complejos.",
      "Analizar información y encontrar patrones.",
      "Crear ideas y soluciones originales.",
      "Explicar y comunicar ideas.",
      "Comprender e interactuar con otras personas.",
      "Organizar tareas y recursos.",
      "Coordinar o dirigir personas.",
      "Construir o trabajar con sistemas técnicos.",
    ],
  },


  // ============================================================
  // PENSAMIENTO
  // ============================================================

  {
    id: "discard_thinking_01",
    phase: "Descarte",
    type: "multiple-choice",

    question:
      "¿Cuál de estas situaciones te resultaría menos natural resolver?",

    targetDimension: "Pensamiento",

    dimension: "Pensamiento",

    adaptive: true,

    options: [
      "Resolver un problema siguiendo reglas y relaciones claras.",
      "Analizar información para descubrir qué está ocurriendo.",
      "Cuestionar explicaciones y comprobar cuál tiene más fundamento.",
      "Imaginar posibilidades que otras personas no han considerado.",
      "Encontrar una solución práctica y comprobar si funciona.",
      "Comprender cómo se relacionan diferentes elementos de un sistema.",
      "Resolver una situación teniendo en cuenta las necesidades de las personas.",
    ],
  },


  // ============================================================
  // ACTIVIDADES
  // ============================================================

  {
    id: "discard_activities_01",
    phase: "Descarte",
    type: "multiple-choice",

    question:
      "Si tuvieras que dedicar varias semanas a una de estas actividades, ¿cuál preferirías evitar?",

    targetDimension: "Actividades",

    dimension: "Actividades",

    adaptive: true,

    options: [
      "Resolver problemas y encontrar soluciones.",
      "Investigar y descubrir información.",
      "Ayudar o acompañar directamente a otras personas.",
      "Comunicar ideas, explicar o transmitir información.",
      "Organizar y coordinar actividades.",
      "Construir o modificar objetos, sistemas o soluciones.",
      "Coordinar personas y dirigir actividades.",
      "Crear algo nuevo a partir de una idea.",
    ],
  },


  // ============================================================
  // ENTORNO
  // ============================================================

  {
    id: "discard_environment_01",
    phase: "Descarte",
    type: "multiple-choice",

    question:
      "¿En cuál de estos entornos te sentirías menos cómodo trabajando?",

    targetDimension: "Entorno",

    dimension: "Entorno",

    adaptive: true,

    options: [
      "Un entorno donde tengas mucha autonomía para decidir cómo trabajar.",
      "Un entorno donde tengas que colaborar constantemente con otras personas.",
      "Un entorno con procedimientos, reglas y objetivos claramente definidos.",
      "Un entorno con cambios frecuentes y situaciones diferentes.",
      "Un entorno donde utilices principalmente herramientas y sistemas tecnológicos.",
      "Un entorno con contacto directo y frecuente con personas.",
    ],
  },


  // ============================================================
  // MOTIVACIONES
  // ============================================================

  {
    id: "discard_motivation_01",
    phase: "Descarte",
    type: "multiple-choice",

    question:
      "Si una actividad fuera importante para tu futuro profesional, ¿cuál de estos resultados te motivaría menos a continuar?",

    targetDimension: "Motivaciones",

    dimension: "Motivaciones",

    adaptive: true,

    options: [
      "Alcanzar objetivos exigentes y conseguir resultados.",
      "Aprender y desarrollar nuevas capacidades.",
      "Generar un impacto positivo en otras personas.",
      "Alcanzar estabilidad y crecimiento económico.",
      "Obtener reconocimiento por la calidad de mi trabajo.",
      "Superar problemas y situaciones difíciles.",
      "Tener libertad para decidir mi propio camino.",
    ],
  },


  // ============================================================
  // VALORES
  // ============================================================

  {
    id: "discard_values_01",
    phase: "Descarte",
    type: "multiple-choice",

    question:
      "Si tuvieras que renunciar parcialmente a uno de estos aspectos en tu trabajo, ¿cuál te resultaría más fácil sacrificar?",

    targetDimension: "Valores",

    dimension: "Valores",

    adaptive: true,

    options: [
      "Tener estabilidad y seguridad profesional.",
      "Tener libertad para tomar decisiones.",
      "Tener oportunidades de aprendizaje y crecimiento.",
      "Mantener un buen equilibrio entre trabajo y vida personal.",
      "Contribuir al bienestar de otras personas.",
      "Poder innovar y proponer nuevas soluciones.",
      "Alcanzar un alto nivel de calidad y desempeño.",
      "Trabajar de acuerdo con mis principios.",
    ],
  },

];