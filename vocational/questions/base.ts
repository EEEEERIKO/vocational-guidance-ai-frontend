// src/vocational/questions/base.ts

import { Question } from "../types";

export const BASE_QUESTIONS: Question[] = [

  // ============================================================
  // 1 y 2. CONTEXTO PERSONAL
  // ============================================================

  {
    id: "base_01",
    phase: "Perfil inicial",
    type: "slider",
    question: "¿Qué edad tienes?",
    // Se mantiene como valor numérico para el motor, pero la interfaz lo captura
    // con un campo de edad en lugar de obligar a usar un control deslizante.
    sliderMin: 12,
    sliderMax: 120,
  },

  {
    id: "base_02",
    phase: "Perfil inicial",
    type: "multiple-choice",
    question: "¿En qué etapa de tus estudios te encuentras actualmente?",
    options: [
      "Secundaria",
      "Bachillerato",
      "Técnico o tecnólogo",
      "Universidad",
      "Ya terminé mis estudios",
      "Otra",
    ],
  },

  // ============================================================
  // 3. INTERESES
  // ============================================================

  {
    id: "base_03",
    phase: "Perfil inicial",
    type: "multi-select",

    question:
        "¿Cuál de estos temas te gustaría explorar más?",

    options: [
        "Tecnología, programación y sistemas",
        "Ciencia, investigación y descubrimientos",
        "Salud, cuerpo y bienestar",
        "Mente, emociones y comportamiento",
        "Empresas, negocios y emprendimiento",
        "Dinero, economía y mercados",
        "Comunicación, medios y marketing",
        "Arte, diseño y creatividad",
        "Educación, aprendizaje y desarrollo personal",
        "Sociedad, leyes e instituciones",
        "Ingeniería, construcción y espacios",
        "Naturaleza, animales y medio ambiente",
    ],

    adaptive: false,

    
},

    // ============================================================
    // 4. HABILIDADES
    // ============================================================

{
  id: "base_04",
  phase: "Perfil inicial",
  type: "multi-select",

  question:
    "¿En cuáles de estas actividades sientes que tienes mayor facilidad?",
  options: [
    "Entender cómo funcionan los sistemas",
    "Analizar información y encontrar patrones",
    "Comprender necesidades relacionadas con la salud",
    "Comprender a las personas y sus emociones",
    "Organizar proyectos y tomar decisiones",
    "Trabajar con números y datos",
    "Comunicar ideas y captar la atención",
    "Crear diseños y propuestas visuales originales",
    "Explicar, enseñar o ayudar a otros a aprender",
    "Argumentar y analizar situaciones sociales",
    "Construir, ajustar o resolver problemas técnicos",
    "Comprender fenómenos de la naturaleza",
  ],

  adaptive: false,
  
},

  // ============================================================
  // 5. PENSAMIENTO
  // ============================================================

  {
    id: "base_05",
    phase: "Perfil inicial",
    type: "multi-select",

    question:
      "Cuando tienes que resolver algo difícil, ¿qué tipo de enfoque te resulta más natural?",

    options: [
      "Dividir el problema en partes y seguir un orden para resolverlo",
      "Investigar datos y buscar evidencias",
      "Analizar síntomas y encontrar posibles causas",
      "Comprender cómo piensan y reaccionan las personas",
      "Buscar oportunidades y pensar cómo aprovecharlas",
      "Comparar números, costos y resultados",
      "Pensar cómo presentar una idea para que genere interés",
      "Imaginar alternativas diferentes",
      "Pensar cómo ayudar a alguien a aprender una habilidad",
      "Cuestionar argumentos y evaluar distintas posiciones",
      "Pensar cómo construir una solución que funcione en la práctica",
      "Comprender cómo interactúan los elementos de un sistema natural",
    ],

    adaptive: false,

    
  },

    // ============================================================
    // 6. ACTIVIDADES
    // ============================================================

  {
    id: "base_06",
    phase: "Perfil inicial",
    type: "multi-select",

    question:
      "¿Qué actividad te gustaría realizar con mayor frecuencia?",

    options: [
      "Resolver problemas tecnológicos",
      "Investigar y descubrir información",
      "Cuidar y mejorar el bienestar",
      "Comprender y acompañar a las personas",
      "Crear y gestionar proyectos",
      "Analizar datos económicos y tomar decisiones",
      "Comunicar ideas e influir en decisiones",
      "Diseñar y crear propuestas visuales",
      "Enseñar y desarrollar personas",
      "Argumentar y analizar problemas sociales",
      "Diseñar y construir soluciones físicas",
      "Explorar y trabajar con la naturaleza",
    ],

    adaptive: false,
  },

    // ============================================================
    // 7. ENTORNO
    // ============================================================

  {
    id: "base_07",
    phase: "Perfil inicial",
    type: "multi-select",

    question:
      "¿En qué tipo de entorno te gustaría trabajar?",

    options: [
      "Con tecnología, sistemas y herramientas digitales",
      "En investigación, análisis o experimentación",
      "En un entorno orientado al bienestar y salud",
      "Con contacto cercano con personas",
      "En empresas y proyectos de negocio",
      "En entornos financieros y analíticos",
      "En comunicación, medios o marketing",
      "En espacios creativos y de diseño",
      "En un entorno de educación y aprendizaje",
      "En instituciones y ámbitos relacionados con leyes y sociedad",
      "En entornos técnicos, constructivos o de ingeniería",
      "En contacto con naturaleza y espacios al aire libre",
    ],

    adaptive: false,

    
  },

    // ============================================================
    // 8. MOTIVACIONES
    // ============================================================

  {
    id: "base_08",
    phase: "Perfil inicial",
    type: "multi-select",

    question:
      "¿Qué te motivaría más en tu trabajo?",

    options: [
      "Superar desafíos tecnológicos",
      "Descubrir y comprender cosas nuevas",
      "Mejorar el bienestar de las personas",
      "Comprender cómo piensan y actúan las personas",
      "Crear oportunidades y hacer crecer proyectos",
      "Lograr resultados económicos medibles",
      "Conseguir que mi idea llegue a otras personas y genere interés",
      "Expresar ideas y crear algo propio",
      "Ayudar y desarrollar personas",
      "Contribuir a resolver problemas de la sociedad",
      "Construir soluciones y ver resultados concretos",
      "Proteger y preservar la naturaleza",
    ],

    adaptive: false,

  
  },

    // ============================================================
    // 9. VALORES
    // ============================================================

  {
    id: "base_09",
    phase: "Perfil inicial",
    type: "multi-select",

    question:
      "¿Qué valorarías más en tu futuro profesional?",

    options: [
      "Innovación y nuevas soluciones",
      "Rigor y conocimiento",
      "Bienestar humano",
      "Comprensión de las personas",
      "Autonomía y emprendimiento",
      "Seguridad y estabilidad",
      "Comunicación e influencia",
      "Creatividad y expresión",
      "Desarrollo de las personas",
      "Justicia y compromiso social",
      "Precisión y calidad técnica",
      "Sostenibilidad",
    ],

    adaptive: false,
  },
];
