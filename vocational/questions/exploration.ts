// src/vocational/questions/exploration.ts

import { Question } from "../types";

export const EXPLORATION_QUESTIONS: Question[] = [

  // ============================================================
  // INTERESES
  // ============================================================

  {
    id: "exploration_interests_01",
    phase: "Exploración",
    type: "multi-select",
    question:
      "Si tuvieras una semana para aprender algo por pura curiosidad, ¿qué te gustaría explorar?",
    dimension: "Intereses",
    targetDimension: "Intereses",
    adaptive: true,
    ordered: true,
    maxSelections: 3,
    options: [
      "Descubrir cómo se crean y funcionan las cosas digitales.", // A1
      "Investigar una pregunta para la que todavía no existe una respuesta clara.", // A2
      "Entender qué puede hacer que una persona se sienta mejor.", // A3
      "Descubrir qué hay detrás de la forma en que las personas piensan y actúan.", // A4
      "Imaginar una idea y descubrir si podría convertirse en algo que funcione.", // A5
      "Entender cómo cambian los resultados cuando cambian los números o las decisiones.", // A6
      "Descubrir cómo una idea puede captar la atención de muchas personas.", // A7
      "Experimentar con formas, imágenes, sonidos o estilos para expresar una idea.", // A8
      "Descubrir cómo ayudar a alguien a aprender algo que antes no podía hacer.", // A9
      "Investigar por qué funcionan las reglas y cómo podrían cambiar las cosas en una sociedad.", // A10
      "Descubrir cómo transformar una idea en una estructura, máquina o solución que funcione.", // A11
      "Explorar cómo funcionan los seres vivos y qué ocurre en los lugares donde habitan.", // A12
    ],
  },


  // ============================================================
  // HABILIDADES
  // ============================================================

  {
    id: "exploration_skills_01",
    phase: "Exploración",
    type: "multi-select",
    question:
      "Te invitan a formar parte de un equipo para crear algo desde cero. ¿En qué parte te gustaría aportar?",
    dimension: "Habilidades",
    targetDimension: "Habilidades",
    adaptive: true,
    ordered: true,
    maxSelections: 3,
    options: [
      "Resolver la parte digital y hacer que todo funcione correctamente.", // A1
      "Investigar, comprobar información y encontrar una explicación sólida.", // A2
      "Detectar qué podría mejorar el bienestar o la calidad de vida de alguien.", // A3
      "Entender a las personas del equipo y cómo piensan o reaccionan.", // A4
      "Convertir una idea en un proyecto y encontrar la forma de hacerlo crecer.", // A5
      "Analizar números, recursos y resultados para tomar mejores decisiones.", // A6
      "Conseguir que una idea resulte atractiva y llegue a las personas adecuadas.", // A7
      "Dar forma a la idea y convertirla en algo visual, original o llamativo.", // A8
      "Explicar las cosas de manera que otras personas puedan entenderlas y mejorar.", // A9
      "Analizar diferentes puntos de vista y construir argumentos para defender una posición.", // A10
      "Diseñar, construir o resolver la parte física y técnica del proyecto.", // A11
      "Observar el entorno y encontrar formas de trabajar respetando la naturaleza.", // A12
    ]

  },


  // ============================================================
  // PENSAMIENTO
  // ============================================================

  {
    id: "exploration_thinking_01",
    phase: "Exploración",
    type: "multi-select",
    question:
      "Te encuentras con un problema que nadie ha resuelto todavía. ¿Qué sería lo primero que te gustaría intentar?",
    dimension: "Pensamiento",
    targetDimension: "Pensamiento",
    adaptive: true,
    ordered: true,
    maxSelections: 3,
    options: [
      "Descomponerlo en partes pequeñas hasta descubrir cómo podría resolverse.", // A1
      "Buscar información, evidencias y explicaciones que ayuden a entenderlo.", // A2
      "Investigar qué factores podrían estar afectando al bienestar de las personas.", // A3
      "Observar cómo piensan, sienten o reaccionan las personas involucradas.", // A4
      "Buscar una oportunidad o una forma diferente de convertir el problema en un proyecto.", // A5
      "Comparar datos, costos y posibles resultados antes de decidir.", // A6
      "Pensar cómo presentar la situación para conseguir apoyo o convencer a otros.", // A7
      "Generar ideas poco convencionales y explorar posibilidades nuevas.", // A8
      "Pensar en cómo explicar el problema para que otras personas puedan comprenderlo y aportar.", // A9
      "Analizar las reglas, argumentos y diferentes posiciones relacionadas con el problema.", // A10
      "Imaginar cómo podría diseñarse o construirse una solución que funcione en la práctica.", // A11
      "Observar el entorno y analizar cómo interactúan sus elementos.", // A12
    ]


  },


  // ============================================================
  // ACTIVIDADES
  // ============================================================

  {
    id: "exploration_activities_01",
    phase: "Exploración",
    type: "multi-select",
    question:
      "Tienes una tarde libre y puedes participar en un proyecto que nunca has hecho. ¿Qué te gustaría hacer?",
    dimension: "Actividades",
    targetDimension: "Actividades",
    adaptive: true,
    ordered: true,
    maxSelections: 3,
    options: [
      "Crear y poner a prueba una herramienta digital.", // A1
      "Hacer experimentos para descubrir qué sucede.", // A2
      "Participar en algo que ayude directamente a mejorar la vida de alguien.", // A3
      "Observar, entrevistar o comprender cómo viven y actúan las personas.", // A4
      "Convertir una idea en un proyecto y buscar cómo llevarlo adelante.", // A5
      "Trabajar con datos para descubrir qué decisión tendría mejores resultados.", // A6
      "Crear una estrategia para conseguir que una idea llegue y conecte con otras personas.", // A7
      "Crear la parte visual o darle una identidad original al proyecto.", // A8
      "Diseñar una actividad para enseñar algo de una manera que resulte interesante.", // A9
      "Investigar un problema de la sociedad y proponer una forma de abordarlo.", // A10
      "Diseñar y construir un objeto, estructura o solución física.", // A11
      "Salir al entorno para observar, explorar o trabajar con seres vivos y naturaleza.", // A12
    ]


  },


  // ============================================================
  // ENTORNO
  // ============================================================

  {
    id: "exploration_environment_01",
    phase: "Exploración",
    type: "multi-select",
    question:
      "Imagina que puedes diseñar tu lugar ideal para estudiar o trabajar. ¿Qué tipo de experiencia te gustaría tener allí?",
    dimension: "Entorno",
    targetDimension: "Entorno",
    adaptive: true,
    ordered: true,
    maxSelections: 3,
    options: [
      "Tener libertad para experimentar con herramientas y soluciones digitales.", // A1
      "Disponer de tiempo y recursos para investigar y descubrir cosas nuevas.", // A2
      "Sentir que el entorno está orientado a mejorar el bienestar de las personas.", // A3
      "Estar en un espacio donde comprender y relacionarse con otras personas sea importante.", // A4
      "Tener autonomía para impulsar ideas y convertirlas en proyectos.", // A5
      "Trabajar en un entorno donde analizar información ayude a tomar decisiones.", // A6
      "Estar rodeado de personas, ideas y oportunidades para comunicar e influir.", // A7
      "Tener libertad para crear, experimentar y expresar ideas de diferentes formas.", // A8
      "Estar en un entorno donde compartir conocimientos y ayudar a otros sea parte del día a día.", // A9
      "Participar en espacios donde debatir ideas, resolver conflictos y comprender la sociedad sea importante.", // A10
      "Trabajar con proyectos concretos donde diseñar, construir y resolver problemas sea parte de la experiencia.", // A11
      "Pasar tiempo en espacios donde pueda observar, explorar y relacionarme con la naturaleza.", // A12
    ]



  },


  // ============================================================
  // MOTIVACIONES
  // ============================================================

  {
    id: "exploration_motivation_01",
    phase: "Exploración",
    type: "multi-select",
    question:
      "Imagina que puedes diseñar tu lugar ideal para estudiar o trabajar. ¿Qué tipo de experiencia te gustaría tener allí?",
    dimension: "Motivaciones",
    targetDimension: "Motivaciones",
    adaptive: true,
    ordered: true,
    maxSelections: 3,
    options: [
      "Tener libertad para experimentar con herramientas y soluciones digitales.", // A1
      "Disponer de tiempo y recursos para investigar y descubrir cosas nuevas.", // A2
      "Sentir que el entorno está orientado a mejorar el bienestar de las personas.", // A3
      "Estar en un espacio donde comprender y relacionarse con otras personas sea importante.", // A4
      "Tener autonomía para impulsar ideas y convertirlas en proyectos.", // A5
      "Trabajar en un entorno donde analizar información ayude a tomar decisiones.", // A6
      "Estar rodeado de personas, ideas y oportunidades para comunicar e influir.", // A7
      "Tener libertad para crear, experimentar y expresar ideas de diferentes formas.", // A8
      "Estar en un entorno donde compartir conocimientos y ayudar a otros sea parte del día a día.", // A9
      "Participar en espacios donde debatir ideas, resolver conflictos y comprender la sociedad sea importante.", // A10
      "Trabajar con proyectos concretos donde diseñar, construir y resolver problemas sea parte de la experiencia.", // A11
      "Pasar tiempo en espacios donde pueda observar, explorar y relacionarme con la naturaleza.", // A12
    ]

  },


  // ============================================================
  // VALORES
  // ============================================================

  {
    id: "exploration_values_01",
    phase: "Exploración",
    type: "multi-select",
    question:
      "Tienes dos oportunidades igual de buenas, pero cada una te ofrece algo diferente. ¿Qué tendría más peso para decidir?",
    dimension: "Valores",
    targetDimension: "Valores",
    adaptive: true,
    ordered: true,
    maxSelections: 3,
    options: [
      "Elegir la opción que me permita crear soluciones nuevas y experimentar.", // A1
      "Elegir la que me permita aprender y comprender cosas que todavía desconozco.", // A2
      "Elegir la que tenga un impacto más positivo en el bienestar de las personas.", // A3
      "Elegir la que me permita comprender mejor a las personas y sus necesidades.", // A4
      "Elegir la que me dé mayor libertad para tomar decisiones y construir algo propio.", // A5
      "Elegir la que ofrezca mejores resultados medibles y posibilidades de crecimiento.", // A6
      "Elegir la que me permita conectar con más personas y hacer que una idea tenga impacto.", // A7
      "Elegir la que me dé mayor libertad para expresar mi creatividad.", // A8
      "Elegir la que me permita ayudar a otras personas a crecer y desarrollarse.", // A9
      "Elegir la que contribuya a mejorar la sociedad o defender aquello que considero justo.", // A10
      "Elegir la que me permita alcanzar un alto nivel de precisión, calidad y dominio técnico.", // A11
      "Elegir la que tenga un impacto positivo y sostenible sobre la naturaleza.", // A12
    ]

  },
];