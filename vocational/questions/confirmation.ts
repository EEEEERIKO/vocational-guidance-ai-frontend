import { Question } from "../types";

export const CONFIRMATION_QUESTIONS: Question[] = [

  // ============================================================
  // 1. SITUACIÓN
  // ============================================================

  {
    id: "confirmation_situation_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "Te asignan una tarea nueva y nadie te dice exactamente cómo hacerlo. ¿Qué harías primero?",

    targetDimension: "Pensamiento",

    dimension: "Pensamiento",

    adaptive: true,

    options: [
      "Descomponer el problema y buscar una forma lógica de resolverlo.",
      "Investigar información antes de decidir cómo abordarlo.",
      "Pensar en varias alternativas y elegir una diferente a las habituales.",
      "Preguntar a las personas involucradas qué necesitan antes de actuar.",
      "Probar directamente una solución y ajustarla según el resultado.",
      "Buscar una forma de organizar el trabajo antes de comenzar.",
    ],
  },


  // ============================================================
  // 2. PROBLEMA
  // ============================================================

  {
    id: "confirmation_problem_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "Después de intentarlo varias veces, descubres que lo que haces no está funcionando. ¿Qué harías?",

    targetDimension: "Habilidades",

    dimension: "Habilidades",

    adaptive: true,

    options: [
      "Analizar qué está fallando y buscar la causa del problema.",
      "Buscar nueva información para entender mejor la situación.",
      "Cambiar completamente el enfoque y probar otra idea.",
      "Pedir opinión a alguien para encontrar una perspectiva diferente.",
      "Seguir probando hasta encontrar una solución que funcione.",
      "Reorganizar el proceso para detectar dónde se está produciendo el error.",
    ],
  },


  // ============================================================
  // 3. PROCESO
  // ============================================================

  {
    id: "confirmation_process_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "Cuando realizas una actividad con otras personas, ¿qué parte preferirías asumir?",

    targetDimension: "Actividades",

    dimension: "Actividades",

    adaptive: true,

    options: [
      "Resolver la parte más compleja del problema.",
      "Investigar y aportar información útil.",
      "Crear o diseñar una solución.",
      "Explicar ideas y mantener la comunicación del equipo.",
      "Ayudar directamente a las personas involucradas.",
      "Organizar las tareas y coordinar el trabajo.",
    ],
  },


  // ============================================================
  // 4. RESULTADO
  // ============================================================

  {
    id: "confirmation_result_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "Después de realizar una tarea, ¿qué resultado te haría sentir que realmente valió la pena?",

    targetDimension: "Motivaciones",

    dimension: "Motivaciones",

    adaptive: true,

    options: [
      "Haber conseguido un resultado difícil y exigente.",
      "Haber aprendido algo que antes no sabía hacer.",
      "Haber generado una mejora importante para otras personas.",
      "Haber obtenido un resultado económico favorable.",
      "Haber creado algo que destaque por su calidad.",
      "Haber superado un problema especialmente complicado.",
    ],
  },


  // ============================================================
  // 5. DECISIÓN
  // ============================================================

  {
    id: "confirmation_decision_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "Tienes dos formas de resolver una situación. ¿Cuál elegirías?",

    targetDimension: "Pensamiento",

    dimension: "Pensamiento",

    adaptive: true,

    options: [
      "La que siga una estructura lógica y permita justificar cada paso.",
      "La que esté respaldada por más información y evidencia.",
      "La que permita encontrar una solución original.",
      "La que responda mejor a las necesidades de las personas.",
      "La que pueda probarse rápidamente y mejorarse sobre la marcha.",
      "La que permita comprender mejor cómo funciona todo el sistema.",
    ],
  },


  // ============================================================
  // 6. CONTEXTO
  // ============================================================

  {
    id: "confirmation_context_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "En tu trabajo puedes asumir una nueva responsabilidad. ¿Cuál preferirías?",

    targetDimension: "Entorno",

    dimension: "Entorno",

    adaptive: true,

    options: [
      "Trabajar con libertad y decidir cómo alcanzar el objetivo.",
      "Colaborar estrechamente con otras personas.",
      "Trabajar con procedimientos y objetivos claramente definidos.",
      "Asumir una responsabilidad que implique cambios y nuevos retos.",
      "Trabajar principalmente con herramientas o sistemas técnicos.",
      "Asumir una responsabilidad que implique contacto directo con personas.",
    ],
  },


  // ============================================================
  // 7. DIFICULTAD
  // ============================================================

  {
    id: "confirmation_difficulty_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "Una tarea se vuelve más difícil de lo esperado. ¿Qué te impulsaría principalmente a continuar?",

    targetDimension: "Motivaciones",

    dimension: "Motivaciones",

    adaptive: true,

    options: [
      "La satisfacción de conseguir finalmente el resultado.",
      "La oportunidad de aprender algo nuevo durante el proceso.",
      "Saber que lo que hago puede beneficiar a otras personas.",
      "La posibilidad de conseguir mejores oportunidades económicas.",
      "Demostrar que puedo alcanzar un nivel alto de desempeño.",
      "El reto de superar una dificultad que parecía complicada.",
    ],
  },


  // ============================================================
  // 8. ROL
  // ============================================================

  {
    id: "confirmation_role_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "Cuando trabajas con otras personas, ¿qué papel sueles asumir naturalmente?",

    targetDimension: "Actividades",

    dimension: "Actividades",

    adaptive: true,

    options: [
      "Resolver los problemas que aparecen.",
      "Buscar y analizar información.",
      "Crear nuevas ideas o soluciones.",
      "Comunicar las ideas y facilitar que todos entiendan.",
      "Ayudar a que las personas puedan avanzar.",
      "Organizar el trabajo y coordinar las tareas.",
    ],
  },


  // ============================================================
  // 9. CRITERIO
  // ============================================================

  {
    id: "confirmation_criterion_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "Tienes que elegir entre hacer algo rápidamente o hacerlo de manera más completa. ¿Qué priorizarías?",

    targetDimension: "Valores",

    dimension: "Valores",

    adaptive: true,

    options: [
      "La opción que garantice mayor calidad y precisión.",
      "La opción que permita aprender y mejorar el resultado.",
      "La opción que produzca el mayor beneficio para las personas.",
      "La opción que permita encontrar una solución nueva o diferente.",
      "La opción que sea más eficiente y permita alcanzar el objetivo.",
      "La opción que considere las consecuencias y se mantenga coherente con mis principios.",
    ],
  },


  // ============================================================
  // 10. SATISFACCIÓN
  // ============================================================

  {
    id: "confirmation_satisfaction_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "¿Qué situación te haría sentir que realmente aportaste algo importante?",

    targetDimension: "Valores",

    dimension: "Valores",

    adaptive: true,

    options: [
      "Haber solucionado un problema que parecía difícil.",
      "Haber ayudado a una persona a mejorar su situación.",
      "Haber creado algo nuevo y útil.",
      "Haber conseguido que otras personas comprendieran una idea.",
      "Haber contribuido a que un proyecto alcanzara sus objetivos.",
      "Haber generado un cambio positivo en una comunidad o entorno.",
    ],
  },
];