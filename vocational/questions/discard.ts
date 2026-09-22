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
      "Si durante varios meses tuvieras que seguir profundizando en un mismo tema, ¿cuál te costaría más mantener como algo que realmente quieres seguir descubriendo?",
    targetDimension: "Intereses",

    dimension: "Intereses",

    adaptive: true,

    options: [
      "Seguir intentando comprender cómo funciona algo digital hasta conocerlo a fondo.", // A1
      "Seguir investigando una pregunta sin tener claro desde el principio cuál será la respuesta.", // A2
      "Seguir profundizando en temas relacionados con el cuerpo, la salud y el bienestar.", // A3
      "Seguir intentando comprender por qué las personas piensan, sienten o actúan de determinada manera.", // A4
      "Seguir explorando cómo una idea podría convertirse en algo que otras personas utilicen.", // A5
      "Seguir buscando qué información puede explicar los resultados de una situación.", // A6
      "Seguir intentando comprender qué hace que una idea consiga llamar la atención de otras personas.", // A7
      "Seguir explorando diferentes formas de expresar una idea y darle una identidad propia.", // A8
      "Seguir buscando formas de ayudar a alguien a comprender o desarrollar algo.", // A9
      "Seguir intentando comprender por qué determinados problemas aparecen dentro de una sociedad.", // A10
      "Seguir comprendiendo cómo funcionan objetos, estructuras o máquinas y cómo podrían mejorarse.", // A11
      "Seguir observando cómo cambian los seres vivos y los lugares donde se encuentran.", // A12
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
      "En un proyecto donde todas las tareas son importantes, ¿qué tipo de tarea te resultaría más difícil asumir personalmente?",
    targetDimension: "Habilidades",

    dimension: "Habilidades",

    adaptive: true,

    options: [
      "Detectar qué está fallando y encontrar una forma de hacer que vuelva a funcionar.", // A1
      "Buscar información, comparar evidencias y decidir qué explicación tiene más sentido.", // A2
      "Identificar qué necesita una persona y encontrar una forma adecuada de responder.", // A3
      "Comprender cómo están reaccionando las personas y decidir cómo responder ante ello.", // A4
      "Tomar la iniciativa cuando todavía no está claro si una idea puede funcionar.", // A5
      "Analizar información y resultados para decidir qué alternativa conviene seguir.", // A6
      "Encontrar la manera de presentar una idea para que otras personas la comprendan o le presten atención.", // A7
      "Transformar una idea en algo original y encontrar una forma propia de expresarla.", // A8
      "Explicar algo de manera que otra persona pueda comprenderlo y avanzar por sí misma.", // A9
      "Analizar distintas posiciones y construir una explicación que permita sostener una decisión.", // A10
      "Diseñar, construir o ajustar algo hasta conseguir que funcione correctamente en la práctica.", // A11
      "Observar lo que ocurre en un lugar y encontrar una forma adecuada de actuar en esas condiciones.", // A12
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
      "Si durante un proyecto tuvieras que resolver los problemas usando siempre la misma forma de pensar, ¿cuál te resultaría más difícil de mantener?",
    targetDimension: "Pensamiento",

    dimension: "Pensamiento",

    adaptive: true,

    options: [
      "Dividir un problema en partes pequeñas y seguir un orden hasta encontrar una solución.", // A1
      "Esperar a tener suficiente información antes de aceptar una explicación.", // A2
      "Pensar primero en cómo una decisión puede afectar al bienestar de alguien.", // A3
      "Interpretar constantemente lo que otras personas piensan, sienten o necesitan.", // A4
      "Buscar posibilidades futuras y decidir cuál merece la pena intentar.", // A5
      "Comparar opciones utilizando datos, probabilidades y posibles resultados.", // A6
      "Pensar primero en cómo presentar una idea para que otras personas la comprendan o la apoyen.", // A7
      "Dejar de lado una solución conocida para buscar una posibilidad completamente diferente.", // A8
      "Convertir información compleja en explicaciones sencillas para otras personas.", // A9
      "Considerar argumentos y posiciones diferentes antes de decidir.", // A10
      "Imaginar cómo funcionaría una solución en la práctica antes de llevarla a cabo.", // A11
      "Pensar en cómo una decisión puede modificar las relaciones entre distintos elementos del entorno.", // A12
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
      "Imagina que una parte del proyecto se convierte en una tarea habitual durante varias semanas. ¿Cuál te costaría más mantener?",
    targetDimension: "Actividades",

    dimension: "Actividades",

    adaptive: true,

    options: [
      "Pasar buena parte del tiempo creando, probando y mejorando una solución digital.", // A1
      "Pasar buena parte del tiempo investigando, haciendo pruebas y buscando explicaciones.", // A2
      "Pasar buena parte del tiempo trabajando sobre necesidades relacionadas con el bienestar de otras personas.", // A3
      "Pasar buena parte del tiempo interactuando con personas para comprender sus situaciones.", // A4
      "Pasar buena parte del tiempo organizando recursos, tomando decisiones y haciendo avanzar una idea.", // A5
      "Pasar buena parte del tiempo revisando datos y resultados para decidir qué hacer.", // A6
      "Pasar buena parte del tiempo buscando formas de comunicar una idea y conseguir que llegue a otras personas.", // A7
      "Pasar buena parte del tiempo creando, diseñando y probando distintas posibilidades.", // A8
      "Pasar buena parte del tiempo explicando cosas y acompañando a otras personas mientras aprenden.", // A9
      "Pasar buena parte del tiempo analizando situaciones que afectan a varias personas y buscando distintas formas de abordarlas.", // A10
      "Pasar buena parte del tiempo construyendo, ajustando o mejorando soluciones concretas.", // A11
      "Pasar buena parte del tiempo observando o trabajando directamente en espacios naturales.", // A12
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
      "Tienes que trabajar durante varias semanas en uno de varios entornos diferentes. ¿En cuál crees que te costaría más sentirte cómodo de forma habitual?",
    targetDimension: "Entorno",

    dimension: "Entorno",

    adaptive: true,

    options: [
      "Un entorno donde pasarías gran parte del día trabajando con pantallas y herramientas digitales.", // A1
      "Un entorno tranquilo donde necesitarías concentrarte durante bastante tiempo.", // A2
      "Un entorno donde tus decisiones tendrían relación directa con el bienestar de otras personas.", // A3
      "Un entorno con interacción frecuente y cercana con diferentes personas.", // A4
      "Un entorno donde tendrías que adaptarte con frecuencia a cambios y nuevas posibilidades.", // A5
      "Un entorno donde las decisiones estuvieran guiadas habitualmente por datos y resultados.", // A6
      "Un entorno con contacto frecuente con otras personas para compartir ideas y recibir respuestas.", // A7
      "Un entorno donde recibirías opiniones y comentarios frecuentes sobre lo que haces.", // A8
      "Un entorno donde fuera habitual orientar, explicar o acompañar a otras personas.", // A9
      "Un entorno donde fueran frecuentes las conversaciones sobre distintas posiciones y situaciones sociales.", // A10
      "Un entorno práctico donde trabajarías directamente con objetos, herramientas o espacios físicos.", // A11
      "Un entorno donde buena parte del trabajo dependiera de espacios abiertos y condiciones naturales.", // A12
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
      "Terminas un proyecto con buenos resultados, pero solo uno de estos aspectos podría ser el principal motivo para sentir que valió la pena. ¿Cuál tendría menos importancia para ti?",
    targetDimension: "Motivaciones",

    dimension: "Motivaciones",

    adaptive: true,

    options: [
      "Haber conseguido que algo difícil terminara funcionando.", // A1
      "Haber descubierto algo que antes no comprendía.", // A2
      "Haber producido una mejora concreta en la experiencia de alguien.", // A3
      "Haber comprendido mejor a una persona o una situación.", // A4
      "Haber convertido una idea en algo con posibilidades de continuar.", // A5
      "Haber obtenido resultados claros que permitieran evaluar las decisiones tomadas.", // A6
      "Haber conseguido que una idea llegara a otras personas y generara interés.", // A7
      "Haber desarrollado algo con una forma y una identidad propias.", // A8
      "Haber contribuido a que otra persona aprendiera o avanzara.", // A9
      "Haber contribuido a resolver una situación que afecta a varias personas.", // A10
      "Haber terminado con una solución concreta que funcionara correctamente.", // A11
      "Haber contribuido a conservar o mejorar un espacio natural.", // A12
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
      "En un proyecto importante, tienes que priorizar una forma de trabajar y dejar otra en segundo plano. ¿Cuál de estas prioridades te costaría más mantener durante todo el proyecto?",
    
    targetDimension: "Valores",

    dimension: "Valores",

    adaptive: true,

    options: [
      "Buscar nuevas formas de hacer las cosas aunque todavía no estén probadas.", // A1
      "Tener tiempo para comprender bien una situación antes de llegar a una conclusión.", // A2
      "Priorizar que el resultado responda a una necesidad concreta de alguien.", // A3
      "Tener en cuenta cómo una decisión afecta a las personas involucradas.", // A4
      "Tener libertad para tomar mis propias decisiones y asumir sus consecuencias.", // A5
      "Basar las decisiones principalmente en información comprobable y resultados.", // A6
      "Dar importancia a que una idea pueda llegar a otras personas y generar una respuesta.", // A7
      "Mantener la posibilidad de expresar una perspectiva propia.", // A8
      "Dar prioridad a que otras personas puedan aprender o desarrollarse.", // A9
      "Considerar diferentes posiciones antes de decidir sobre una situación colectiva.", // A10
      "Mantener un nivel alto de precisión y calidad aunque requiera más tiempo.", // A11
      "Considerar las consecuencias que una decisión puede tener sobre el entorno a largo plazo.", // A12
    ],
  },
];