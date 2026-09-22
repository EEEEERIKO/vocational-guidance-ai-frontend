import { Question } from "../types";

export const CONFIRMATION_QUESTIONS: Question[] = [

  // ============================================================
  // 1. INTERESES
  // ============================================================

  {
    id: "confirmation_situation_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "Imagina que terminas una actividad y te das cuenta de que podrías seguir con ella durante mucho tiempo. ¿Qué parte de la experiencia habría hecho que quisieras continuar?",
    targetDimension: "Intereses",

    dimension: "Intereses",

    adaptive: true,

    options: [
      "Seguir probando distintas formas de hacer que algo funcione.",
      "Seguir encontrando preguntas que todavía no tienen una respuesta clara.",
      "Seguir buscando formas de mejorar la experiencia de una persona.",
      "Seguir descubriendo por qué las personas piensan o actúan de determinada manera.",
      "Seguir desarrollando una idea para ver hasta dónde podría llegar.",
      "Seguir analizando información para entender qué está dando mejores resultados.",
      "Seguir buscando nuevas formas de hacer que una idea llegue a otras personas.",
      "Seguir probando distintas maneras de expresar y dar forma a una idea.",
      "Seguir encontrando maneras de facilitar que otras personas aprendan.",
      "Seguir comprendiendo cómo funcionan las decisiones y situaciones que afectan a otras personas.",
      "Seguir perfeccionando una solución hasta conseguir que funcione como esperas.",
      "Seguir observando cómo cambian los seres vivos según las condiciones de su entorno.",
    ],
  },


  // ============================================================
  // 2. HABILIDADES
  // ============================================================

  {
    id: "confirmation_problem_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "En medio de un proyecto aparece un problema inesperado y tienes que hacerte cargo de una parte. ¿Qué tipo de situación preferirías resolver?",
    targetDimension: "Habilidades",

    dimension: "Habilidades",

    adaptive: true,

    options: [
      "Encontrar qué está fallando y hacer que la solución vuelva a funcionar.",
      "Investigar lo ocurrido hasta encontrar una explicación respaldada por evidencias.",
      "Detectar qué necesita una persona y buscar una forma de responder a esa necesidad.",
      "Comprender cómo están reaccionando las personas y decidir cómo actuar ante ello.",
      "Encontrar una forma de convertir el problema en una posibilidad para el proyecto.",
      "Analizar la información disponible para decidir qué alternativa conviene seguir.",
      "Encontrar una forma de presentar la situación para conseguir la respuesta necesaria de otras personas.",
      "Buscar una manera diferente de plantear o representar lo que se está haciendo.",
      "Encontrar una forma clara de explicar la situación para que otra persona pueda avanzar.",
      "Analizar las distintas posiciones y construir una respuesta bien fundamentada.",
      "Encontrar cómo ajustar o reconstruir una solución para que funcione correctamente.",
      "Entender qué está ocurriendo en el entorno y cómo actuar sin alterarlo innecesariamente.",
    ],
  },


  // ============================================================
  // 3. PENSAMIENTO
  // ============================================================

  {
    id: "confirmation_process_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "Tienes que tomar una decisión importante, pero la información que tienes es incompleta. ¿Qué te parecería más natural hacer antes de decidir?",
    
    targetDimension: "Pensamiento",

    dimension: "Pensamiento",

    adaptive: true,

    options: [
      "Separar la situación en partes hasta entender qué está causando cada cosa.",
      "Buscar información adicional para comprobar qué explicación tiene más respaldo.",
      "Identificar qué factores pueden estar afectando directamente a las personas involucradas.",
      "Intentar comprender cómo están interpretando la situación las personas implicadas.",
      "Buscar qué posibilidad podría surgir de la situación antes de descartarla.",
      "Comparar las alternativas y estimar qué consecuencias podría tener cada una.",
      "Pensar cómo comunicar la decisión para que otras personas puedan entenderla y reaccionar.",
      "Considerar otras formas de plantear la situación que quizá no se hayan tenido en cuenta.",
      "Organizar la información para que resulte más fácil comprender y explicar la situación.",
      "Revisar las reglas, argumentos y diferentes posiciones relacionadas con la decisión.",
      "Pensar cómo podría comprobarse en la práctica si una posible solución funciona.",
      "Considerar cómo podría afectar la decisión a los elementos del entorno.",
    ],
  },


  // ============================================================
  // 4. ACTIVIDADES
  // ============================================================

  {
    id: "confirmation_result_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "Después de varias semanas trabajando en un proyecto, parte del trabajo empieza a volverse rutinario. ¿Qué tipo de tarea seguirías disfrutando realizar?",
    
    targetDimension: "Actividades",

    dimension: "Actividades",

    adaptive: true,

    options: [
      "Ajustar y mejorar una solución hasta conseguir que funcione mejor.",
      "Seguir investigando para encontrar información que todavía falta.",
      "Trabajar directamente en algo que responda a una necesidad concreta de alguien.",
      "Observar y comprender cómo las personas están reaccionando ante la situación.",
      "Buscar nuevas posibilidades para que el proyecto pueda avanzar.",
      "Revisar información y resultados para decidir qué conviene hacer después.",
      "Buscar nuevas formas de presentar una idea para mantener el interés de otras personas.",
      "Probar diferentes formas de dar forma y expresión a lo que se está creando.",
      "Acompañar a otras personas mientras desarrollan una nueva habilidad.",
      "Analizar una situación desde diferentes posiciones para encontrar una forma de abordarla.",
      "Probar, ajustar y perfeccionar una solución concreta hasta que funcione.",
      "Observar cambios en el entorno y registrar lo que ocurre en él.",
    ],
  },


  // ============================================================
  // 5. ENTORNO
  // ============================================================

  {
    id: "confirmation_decision_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "Imagina que debes trabajar en este proyecto durante varios meses. ¿Qué situación del día a día te resultaría más cómoda?",
    
      targetDimension: "Entorno",

    dimension: "Entorno",

    adaptive: true,

    options: [
      "Tener un espacio donde pueda probar herramientas y trabajar de distintas maneras.",
      "Tener un espacio tranquilo donde pueda concentrarme durante bastante tiempo.",
      "Estar en un lugar donde pueda atender necesidades concretas de las personas.",
      "Estar en un lugar con interacción frecuente con diferentes personas.",
      "Estar en un entorno donde pueda organizar mi trabajo y tomar iniciativas.",
      "Estar en un lugar donde la información ayude a orientar las decisiones.",
      "Estar en un entorno con contacto frecuente con otras personas y sus ideas.",
      "Estar en un espacio flexible donde pueda cambiar la forma de hacer las cosas.",
      "Estar en un entorno donde sea habitual compartir conocimientos con otros.",
      "Estar en un lugar donde pueda escuchar y analizar diferentes puntos de vista.",
      "Estar en un espacio donde pueda trabajar directamente con herramientas y materiales.",
      "Estar en un lugar donde pueda observar directamente lo que ocurre en el entorno natural.",
    ],
  },


  // ============================================================
  // 6. MOTIVACIONES
  // ============================================================

  {
    id: "confirmation_context_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "Un proyecto se complica y tarda mucho más de lo esperado. Aun así, decides continuar. ¿Qué tendría que seguir teniendo el proyecto para que quisieras terminarlo?",
    
      targetDimension: "Motivaciones",

    dimension: "Motivaciones",

    adaptive: true,

    options: [
      "Que todavía pueda encontrar una forma de hacer que funcione.",
      "Que todavía queden cosas que no comprendo y pueda descubrir.",
      "Que todavía pueda producir una mejora concreta para alguien.",
      "Que todavía pueda comprender mejor a las personas involucradas.",
      "Que todavía exista una posibilidad de convertir la idea en algo viable.",
      "Que todavía pueda encontrar una forma de mejorar los resultados.",
      "Que todavía pueda conseguir que la idea llegue a las personas adecuadas.",
      "Que todavía pueda encontrar una forma propia de desarrollar la idea.",
      "Que todavía pueda ayudar a alguien a avanzar o aprender.",
      "Que todavía pueda aportar algo a una situación que considero importante.",
      "Que todavía pueda perfeccionar la solución hasta que funcione correctamente.",
      "Que todavía pueda comprender mejor lo que ocurre en el entorno.",
    ],
  },


  // ============================================================
  // 7. VALORES
  // ============================================================

  {
    id: "confirmation_difficulty_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "En un proyecto importante, dos cosas que valoras entran en conflicto y no puedes mantener ambas. ¿Qué preferirías conservar?",
    targetDimension: "Valores",

    dimension: "Valores",

    adaptive: true,

    options: [
      "La posibilidad de encontrar una solución diferente.",
      "La posibilidad de comprender bien antes de llegar a una conclusión.",
      "La posibilidad de que el resultado responda a una necesidad de alguien.",
      "La posibilidad de tener en cuenta cómo afecta la situación a las personas.",
      "La posibilidad de decidir cómo llevar adelante mis propias ideas.",
      "La posibilidad de comprobar con claridad si el resultado funciona.",
      "La posibilidad de compartir la idea y conseguir que llegue a otras personas.",
      "La posibilidad de desarrollar la idea de una manera propia.",
      "La posibilidad de contribuir al aprendizaje o desarrollo de otras personas.",
      "La posibilidad de tener en cuenta distintas posiciones antes de actuar.",
      "La posibilidad de mantener un buen nivel de precisión y funcionamiento.",
      "La posibilidad de tener en cuenta las consecuencias sobre el entorno.",
    ],
  },
];