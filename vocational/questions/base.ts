// src/vocational/questions/base.ts

import { Question } from "../types";

export const BASE_QUESTIONS: Question[] = [

  // ============================================================
  // 1. CONTEXTO PERSONAL
  // ============================================================

  {
    id: "base_01",
    phase: "Perfil inicial",
    type: "slider",
    question: "¿Qué edad tienes?",
    sliderMin: 15,
    sliderMax: 30,
  },

  {
    id: "base_02",
    phase: "Perfil inicial",
    type: "multiple-choice",
    question: "¿En qué etapa estás actualmente?",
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
        "¿Cuál de estos temas te gustaría conocer o explorar más?",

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
    maxSelections: 3,
    ordered: true,
},

    // ============================================================
    // 4. HABILIDADES
    // ============================================================

{
  id: "base_04",
  phase: "Perfil inicial",
  type: "multi-select",

  question:
    "¿En cuál de estas cosas sientes que tienes mayor facilidad?",

  options: [
    "Entender cómo funcionan los sistemas",
    "Analizar información y encontrar patrones",
    "Comprender necesidades relacionadas con la salud",
    "Comprender a las personas y sus emociones",
    "Organizar proyectos y tomar decisiones",
    "Trabajar con números y datos",
    "Explicar ideas y comunicarme",
    "Crear ideas, diseños o soluciones originales",
    "Explicar, enseñar o ayudar a otros a aprender",
    "Argumentar y analizar situaciones sociales",
    "Construir, manipular o resolver problemas técnicos",
    "Comprender fenómenos de la naturaleza",
  ],

  adaptive: false,

  // El usuario puede seleccionar hasta 3 capacidades
  maxSelections: 3,

  // El orden representa el nivel de importancia/facilidad percibida
  ordered: true,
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
      "Ordenar el problema y encontrar una lógica",
      "Investigar datos y buscar evidencias",
      "Analizar síntomas y encontrar posibles causas",
      "Comprender las causas y perspectivas de las personas",
      "Buscar estrategias y oportunidades",
      "Comparar números, costos y resultados",
      "Buscar la mejor forma de comunicar o persuadir",
      "Imaginar alternativas diferentes",
      "Pensar cómo ayudar a alguien a desarrollarse",
      "Cuestionar argumentos y evaluar distintas posiciones",
      "Pensar cómo convertir una idea en algo funcional",
      "Comprender cómo interactúan los elementos de un sistema natural",
    ],

    adaptive: false,

    // El usuario puede seleccionar hasta 3 enfoques
    maxSelections: 3,

    // El orden representa qué enfoque le resulta más natural
    ordered: true,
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
      "Comprender y acompañar personas",
      "Crear y gestionar proyectos",
      "Analizar recursos y tomar decisiones",
      "Comunicar ideas e influir",
      "Diseñar y crear",
      "Enseñar y desarrollar personas",
      "Argumentar y analizar problemas sociales",
      "Construir y transformar",
      "Explorar y trabajar con la naturaleza",
    ],

    adaptive: false,

    // El usuario puede seleccionar hasta 3 actividades
    maxSelections: 3,

    // El orden representa qué actividad prefiere realizar con mayor frecuencia
    ordered: true,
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
      "En un entorno orientado al bienestar",
      "Con contacto cercano con personas",
      "En empresas y proyectos de negocio",
      "En entornos financieros y analíticos",
      "En comunicación, medios o marketing",
      "En espacios creativos y de diseño",
      "En educación y desarrollo de personas",
      "En instituciones, sociedad o ámbito jurídico",
      "En entornos técnicos, constructivos o de ingeniería",
      "En contacto con naturaleza y espacios al aire libre",
    ],

    adaptive: false,

    // El usuario puede seleccionar hasta 3 entornos
    maxSelections: 3,

    // El orden representa qué entorno prefiere
    ordered: true,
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
      "Comprender y transformar positivamente a las personas",
      "Crear oportunidades y hacer crecer proyectos",
      "Alcanzar seguridad y éxito económico",
      "Influir y generar impacto",
      "Expresar ideas y crear algo propio",
      "Ayudar y desarrollar personas",
      "Generar cambios en la sociedad",
      "Construir y dejar resultados concretos",
      "Proteger y preservar la naturaleza",
    ],

    adaptive: false,

    // El usuario puede seleccionar hasta 3 motivaciones
    maxSelections: 3,

    // El orden representa qué motivación considera más importante
    ordered: true,
  },

    // ============================================================
    // 9. VALORES
    // ============================================================

  {
    id: "base_09",
    phase: "Perfil inicial",
    type: "multi-select",

    question:
      "¿Qué aspecto valorarías más en tu vida profesional?",

    options: [
      "Innovación y nuevas soluciones",
      "Rigor y conocimiento",
      "Bienestar humano",
      "Comprensión de las personas",
      "Autonomía y emprendimiento",
      "Seguridad y estabilidad",
      "Expresión e influencia",
      "Creatividad y expresión",
      "Desarrollo de las personas",
      "Justicia y responsabilidad social",
      "Precisión y excelencia técnica",
      "Sostenibilidad",
    ],

    adaptive: false,

    // El usuario puede seleccionar hasta 3 valores
    maxSelections: 3,

    // El orden representa qué valor considera más importante
    ordered: true,
  },
];