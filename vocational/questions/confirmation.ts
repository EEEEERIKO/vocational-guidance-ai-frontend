import { Question } from "../types";

export const CONFIRMATION_QUESTIONS: Question[] = [

  // ============================================================
  // 1. INTERESE
  // ============================================================

  {
    id: "confirmation_situation_01",
    phase: "Confirmación",
    type: "multiple-choice",

    question:
      "Tu profesor te propone convertir una idea que te llamó la atención en un proyecto personal. No hay una respuesta correcta y puedes llevarlo en la dirección que quieras. ¿Qué te gustaría conseguir al terminarlo?",

    targetDimension: "Pensamiento",

    dimension: "Pensamiento",

    adaptive: true,

    options: [
      "Conseguir que mi idea termine convertida en algo digital que pueda usar o mostrar.", // A1
      "Llegar a descubrir algo que nadie de mi equipo había pensado antes.", // A2
      "Conseguir que mi proyecto haga que alguien se sienta mejor o viva una situación de una forma más positiva.", // A3
      "Terminar entendiendo algo sobre las personas que al principio no podía explicar.", // A4
      "Demostrar que mi idea podría convertirse en algo que la gente quiera y que tenga futuro.", // A5
      "Encontrar datos que me permitan comprobar si mi idea realmente funciona o no.", // A6
      "Conseguir que otras personas conozcan mi idea, hablen de ella y quieran participar.", // A7
      "Crear algo que tenga un estilo propio y que se sienta realmente mío.", // A8
      "Conseguir que alguien aprenda, mejore o descubra algo gracias a mi proyecto.", // A9
      "Crear algo que pueda generar un cambio positivo en una situación que afecta a otras personas.", // A10
      "Terminar con algo real que pueda probar, utilizar y decir: 'esto lo construimos nosotros'.", // A11
      "Descubrir algo del mundo natural que normalmente pasa desapercibido y encontrar una forma de protegerlo.", // A12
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
      "Tu equipo recibe un reto difícil y te da libertad para encargarte de la parte que prefieras. Al terminar, ¿qué te gustaría poder decir que fuiste capaz de hacer?",

    targetDimension: "Habilidades",

    dimension: "Habilidades",

    adaptive: true,

    options: [
      "Hacer que una solución digital funcione y resolver los problemas técnicos que aparezcan.", // A1
      "Encontrar una explicación sólida después de investigar y comprobar diferentes evidencias.", // A2
      "Detectar qué podría mejorar el bienestar de una persona y proponer una solución útil.", // A3
      "Entender qué necesitan las personas y adaptar la solución a cómo piensan o se sienten.", // A4
      "Convertir una idea en un proyecto viable y conseguir que avance.", // A5
      "Analizar los datos y conseguir información clara para tomar una buena decisión.", // A6
      "Conseguir que una idea sea entendida, genere interés y motive a otras personas.", // A7
      "Crear una propuesta original que destaque por su estilo y creatividad.", // A8
      "Explicar algo de manera tan clara que otra persona consiga aprenderlo.", // A9
      "Construir una solución bien argumentada para un problema que afecta a otras personas.", // A10
      "Diseñar o construir algo que funcione realmente en el mundo físico.", // A11
      "Encontrar una forma de mejorar una situación sin perjudicar el entorno natural.", // A12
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
      "Aparece un problema que nadie de tu equipo sabe resolver todavía. Tienes libertad para decidir cómo enfrentarlo. ¿Qué te gustaría haber descubierto al final del proceso?",

    targetDimension: "Actividades",

    dimension: "Actividades",

    adaptive: true,

    options: [
      "Descubrir cómo dividir el problema hasta encontrar una solución que tenga sentido.", // A1
      "Descubrir qué explicación está respaldada por los datos y las evidencias.", // A2
      "Descubrir qué está afectando al bienestar de las personas y cómo podría mejorarse.", // A3
      "Descubrir qué piensan, sienten o necesitan las personas involucradas.", // A4
      "Descubrir una oportunidad que nadie había visto y que podría convertirse en algo útil.", // A5
      "Descubrir qué dicen los números sobre lo que está pasando y qué decisión tendría mejores resultados.", // A6
      "Descubrir qué idea podría hacer que otras personas se interesen y quieran participar.", // A7
      "Descubrir una manera completamente diferente de interpretar o plantear el problema.", // A8
      "Descubrir cómo explicar lo aprendido para que otras personas puedan entenderlo y utilizarlo.", // A9
      "Descubrir qué principios, reglas o puntos de vista están realmente detrás del problema.", // A10
      "Descubrir cómo convertir la solución en algo concreto que pueda funcionar en la realidad.", // A11
      "Descubrir qué relaciones existen entre el problema y los elementos del entorno natural.", // A12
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
      "Tienes varias semanas para convertir una idea en algo real y puedes encargarte de la parte que más te interese. ¿Qué te gustaría estar haciendo la mayor parte del tiempo?",

    targetDimension: "Motivaciones",

    dimension: "Motivaciones",

    adaptive: true,

    options: [
      "Desarrollar y mejorar una solución digital hasta conseguir que funcione como quiero.", // A1
      "Investigar, hacer pruebas y recopilar información para descubrir algo nuevo.", // A2
      "Trabajar directamente en algo que pueda mejorar el bienestar o la calidad de vida de alguien.", // A3
      "Hablar con personas, observarlas y entender mejor sus necesidades o comportamientos.", // A4
      "Organizar recursos, tomar iniciativa y convertir una idea en un proyecto que pueda crecer.", // A5
      "Trabajar con datos, números y resultados para encontrar la mejor manera de avanzar.", // A6
      "Crear contenido o estrategias para conseguir que una idea llegue a más personas.", // A7
      "Diseñar, experimentar y darle una identidad propia a todo lo que se está creando.", // A8
      "Crear actividades, explicar cosas y acompañar a otras personas mientras aprenden.", // A9
      "Investigar diferentes puntos de vista y construir una propuesta para afrontar un problema social.", // A10
      "Diseñar, construir, probar y mejorar algo físico hasta conseguir que funcione.", // A11
      "Explorar el entorno, observar seres vivos y buscar formas de cuidar o mejorar ese espacio.", // A12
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
      "Te dan libertad para elegir cómo será la experiencia de trabajar durante varios meses en un proyecto importante. ¿Qué tendría que estar presente para que realmente disfrutaras el proceso?",

    targetDimension: "Pensamiento",

    dimension: "Pensamiento",

    adaptive: true,

    options: [
      "Tener libertad para experimentar con herramientas y encontrar mi propia forma de resolver las cosas.", // A1
      "Tener tiempo y tranquilidad para investigar antes de tomar decisiones.", // A2
      "Sentir que lo que hago tiene un efecto directo sobre el bienestar de otras personas.", // A3
      "Estar rodeado de personas con las que pueda interactuar, comprender y colaborar constantemente.", // A4
      "Tener autonomía para tomar iniciativas y ver cómo mis ideas se convierten en proyectos reales.", // A5
      "Contar con información clara y resultados medibles para saber si estoy avanzando correctamente.", // A6
      "Estar en un entorno activo donde pueda compartir ideas y conseguir que otras personas se involucren.", // A7
      "Tener libertad para experimentar, cambiar cosas y expresar mi propia manera de hacerlas.", // A8
      "Estar en un ambiente donde pueda compartir lo que sé y ayudar a que otros también progresen.", // A9
      "Poder expresar diferentes puntos de vista y participar en conversaciones sobre problemas importantes.", // A10
      "Tener acceso a herramientas y recursos para construir, probar y mejorar soluciones concretas.", // A11
      "Poder trabajar cerca de espacios naturales y sentir que mi actividad respeta el entorno.", // A12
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
      "Después de dedicar mucho tiempo y esfuerzo a un proyecto, llega el momento de evaluar el resultado. ¿Qué tendría que haber ocurrido para que sintieras que todo ese esfuerzo valió la pena?",

    targetDimension: "Entorno",

    dimension: "Entorno",

    adaptive: true,

    options: [
      "Haber conseguido que algo difícil terminara funcionando gracias a mi esfuerzo.", // A1
      "Haber llegado a una conclusión que antes nadie tenía clara.", // A2
      "Saber que mi trabajo consiguió mejorar de verdad la vida de alguien.", // A3
      "Haber conseguido comprender una situación humana que al principio parecía imposible de entender.", // A4
      "Haber convertido una idea en algo que puede crecer y generar nuevas oportunidades.", // A5
      "Tener pruebas concretas de que las decisiones que tomé produjeron buenos resultados.", // A6
      "Ver que mi trabajo consiguió llamar la atención, generar conversación o movilizar a otras personas.", // A7
      "Mirar lo que hice y sentir que conseguí crear algo único que refleja mi propia visión.", // A8
      "Ver que alguien consiguió aprender, mejorar o avanzar gracias a lo que hice.", // A9
      "Saber que mi trabajo ayudó a cambiar una situación que consideraba importante o injusta.", // A10
      "Poder mostrar un resultado tangible y decir: “esto funciona porque lo construí y lo hice bien”.", // A11
      "Comprobar que mi trabajo produjo un cambio positivo que seguirá beneficiando al entorno.", // A12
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
      "Tu proyecto tiene éxito, pero para conseguirlo tienes que decidir qué principio no estás dispuesto a sacrificar. ¿Qué te gustaría haber mantenido intacto al terminar?",

    targetDimension: "Motivaciones",

    dimension: "Motivaciones",

    adaptive: true,

    options: [
      "Elegir la oportunidad que me permita transformar ideas en soluciones nuevas.",
      "Elegir la que me permita profundizar, cuestionar y llegar a conclusiones bien fundamentadas.",
      "Elegir la que genere un beneficio real para la salud y el bienestar de las personas.",
      "Elegir la que me permita comprender y considerar profundamente a las personas afectadas.",
      "Elegir la que me dé margen para tomar iniciativa y construir algo por mi cuenta.",
      "Elegir la que permita tomar decisiones basadas en resultados, datos y evidencia.",
      "Elegir la que tenga capacidad para influir en otras personas y generar un cambio visible.",
      "Elegir la que me permita aportar una visión propia y hacer las cosas de una manera diferente.",
      "Elegir la que permita que otras personas crezcan gracias a mi participación.",
      "Elegir la que respete principios de justicia y contribuya a resolver problemas colectivos.",
      "Elegir la que exija altos estándares y permita hacer las cosas correctamente, incluso cuando sea más difícil.",
      "Elegir la que proteja el equilibrio del entorno y tenga consecuencias sostenibles a largo plazo.",
    ],
  },
];