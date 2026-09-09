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
      "Si pudieras dedicar varios meses a resolver una pregunta que realmente te intrigue, ¿qué tipo de reto preferirías investigar?",
    targetDimension: "Intereses",

    adaptive: true,

    options: [
      "Descubrir cómo podría funcionar una herramienta para resolver un problema concreto.",
      "Investigar qué explica un fenómeno que todavía no comprendemos completamente.",
      "Descubrir qué factores podrían cambiar la experiencia de una persona.",
      "Descifrar qué hay detrás de una conducta humana que parece difícil de explicar.",
      "Descubrir cómo una idea podría convertirse en algo que pueda llevarse a la práctica.",
      "Encontrar patrones en grandes cantidades de información para entender por qué ocurren ciertos resultados.",
      "Descubrir qué puede hacer que una idea influya en la forma en que otras personas la perciben.",
      "Explorar cómo convertir una idea abstracta en una experiencia visual, estética o creativa.",
      "Descubrir qué puede hacer que una persona comprenda algo que antes le resultaba difícil.",
      "Investigar cómo distintas decisiones pueden cambiar la forma en que funciona una comunidad.",
      "Descubrir cómo diseñar y hacer funcionar una solución para un problema concreto.",
      "Comprender cómo interactúan los seres vivos con las condiciones de su entorno.",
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
      "En un proyecto importante, tu equipo necesita que alguien se encargue de una de dos tareas. ¿Cuál preferirías asumir?",
    targetDimension: "Habilidades",

    adaptive: true,

    options: [
      "Encontrar una forma de hacer que los distintos elementos del proyecto funcionen correctamente.",
      "Investigar el problema hasta encontrar la evidencia que permita explicar qué está ocurriendo.",
      "Detectar qué necesita una persona y pensar qué podría mejorar su experiencia.",
      "Comprender las reacciones de las personas y decidir cómo responder ante ellas.",
      "Detectar posibilidades y encontrar una forma de llevar una idea adelante.",
      "Analizar cifras y resultados para determinar qué decisión sería la más conveniente.",
      "Buscar la mejor manera de presentar una idea para que otras personas la entiendan.",
      "Encontrar una forma de dar a una idea una apariencia propia.",
      "Explicar algo de forma clara hasta que otra persona pueda comprenderlo.",
      "Analizar distintas posiciones y construir argumentos para sostener una de ellas.",
      "Diseñar, construir o solucionar la parte técnica y física del proyecto.",
      "Observar las condiciones del entorno y buscar una forma adecuada de trabajar en ellas.",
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
      "Te enfrentas a un problema complejo y tienes dos caminos posibles para abordarlo. ¿Cuál forma de pensar te resultaría más natural?",

    targetDimension: "Pensamiento",

    adaptive: true,

    options: [
      "Descomponer el problema hasta encontrar la lógica que conecta cada parte.",
      "Buscar evidencias y comprobar qué explicación está mejor respaldada.",
      "Analizar qué factores podrían estar influyendo en la situación de las personas.",
      "Ponerte en el lugar de las personas involucradas para entender qué está provocando la situación.",
      "Buscar una posibilidad dentro del problema y pensar cómo llevarla a la práctica.",
      "Comparar datos, probabilidades y posibles consecuencias antes de decidir.",
      "Pensar cómo presentar el problema para que otras personas comprendan la situación.",
      "Cuestionar las soluciones habituales y generar posibilidades completamente diferentes.",
      "Organizar la información para que otras personas puedan comprender el problema.",
      "Examinar las reglas, argumentos y diferentes posiciones antes de tomar una decisión.",
      "Imaginar cómo podría diseñarse una solución concreta y comprobar si funcionaría en la práctica.",
      "Analizar cómo se relacionan los elementos del entorno y qué podría ocurrir al modificarlos.",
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
      "Te ofrecen participar en uno de dos proyectos completamente diferentes durante las próximas semanas. ¿Cuál preferirías realizar?",

    targetDimension: "Actividades",

    adaptive: true,

    options: [
      "Crear una herramienta y mejorarla a medida que la vas probando.",
      "Diseñar una investigación, recoger información y sacar conclusiones.",
      "Participar en un proyecto pensado para responder a necesidades de otras personas.",
      "Realizar entrevistas, observar comportamientos y buscar comprender a las personas.",
      "Desarrollar una idea, organizar lo necesario y probar cómo llevarla adelante.",
      "Analizar información financiera o numérica para decidir cómo utilizar mejor los recursos.",
      "Planear cómo presentar una idea para despertar el interés de otras personas.",
      "Crear una propuesta visual y probar diferentes formas de darle personalidad.",
      "Diseñar actividades y acompañar a otras personas mientras aprenden algo nuevo.",
      "Investigar una situación que afecta a varias personas, analizar distintas posiciones y proponer alternativas.",
      "Diseñar y construir una solución física, realizando pruebas hasta conseguir que funcione.",
      "Explorar un espacio natural, observar sus cambios y realizar una actividad relacionada con él.",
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
      "Puedes elegir entre dos lugares para desarrollar un proyecto durante varios meses. ¿En cuál de las dos experiencias te sentirías más cómodo trabajando?",

    targetDimension: "Entorno",

    adaptive: true,

    options: [
      "Un entorno donde puedas probar distintas herramientas y formas de trabajar.",
      "Un entorno tranquilo donde puedas concentrarte y analizar las cosas con tiempo.",
      "Un entorno donde las necesidades de las personas sean parte habitual del trabajo.",
      "Un entorno con interacción constante, donde comprender y relacionarte con diferentes personas sea parte del trabajo.",
      "Un entorno dinámico donde puedas tomar iniciativa y decidir cómo llevar adelante tu trabajo.",
      "Un entorno estructurado donde los datos y los resultados guíen las decisiones.",
      "Un entorno activo y conectado con personas, donde puedas compartir tus ideas con frecuencia.",
      "Un entorno flexible donde puedas probar distintas formas de hacer las cosas.",
      "Un entorno colaborativo donde compartir conocimientos con otras personas sea habitual.",
      "Un entorno donde debatir situaciones y considerar diferentes perspectivas sea habitual.",
      "Un entorno práctico donde puedas trabajar directamente con proyectos, materiales, herramientas y soluciones concretas.",
      "Un entorno donde puedas trabajar cerca de espacios naturales y observar directamente lo que ocurre en ellos.",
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
      "Después de invertir mucho esfuerzo en un proyecto, tienes que elegir qué resultado preferirías conseguir. ¿Cuál tendría más valor para ti?",

    targetDimension: "Motivaciones",

    adaptive: true,

    options: [
      "Haber creado una solución que antes parecía difícil de lograr.",
      "Haber descubierto algo que cambió por completo tu comprensión del problema.",
      "Saber que tu trabajo tuvo un efecto concreto en la experiencia de alguien.",
      "Haber conseguido comprender profundamente una situación o comportamiento humano.",
      "Haber convertido una idea en algo real con posibilidades de continuar.",
      "Haber conseguido un resultado medible que demuestre que tomaste una buena decisión.",
      "Haber conseguido que una idea llegara a otras personas y generara una respuesta.",
      "Haber creado algo que tuviera una forma propia y diferente.",
      "Haber visto que alguien avanzó gracias a lo que tú hiciste.",
      "Haber conseguido cambiar una situación que considerabas problemática.",
      "Haber terminado con una solución concreta que funcionara correctamente.",
      "Haber conseguido un efecto duradero sobre un entorno natural.",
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
      "Dos oportunidades ofrecen condiciones similares, pero representan prioridades diferentes. Si solo pudieras elegir una, ¿qué criterio tendría más peso para ti?",

    targetDimension: "Valores",

    adaptive: true,

    options: [
      "Elegir la oportunidad que me permita convertir ideas en soluciones diferentes.",
      "Elegir la que me permita profundizar, cuestionar y llegar a conclusiones bien fundamentadas.",
      "Elegir la que responda de forma directa a necesidades de las personas.",
      "Elegir la que me permita comprender y considerar profundamente a las personas afectadas.",
      "Elegir la que me dé margen para tomar iniciativa y construir algo por mi cuenta.",
      "Elegir la que permita tomar decisiones a partir de información verificable.",
      "Elegir la que permita que una idea llegue e influya en otras personas.",
      "Elegir la que me permita plantear las cosas desde una perspectiva propia.",
      "Elegir la que me permita contribuir al desarrollo de otras personas.",
      "Elegir la que me permita participar en asuntos que afectan a varias personas.",
      "Elegir la que me permita cuidar los detalles y hacer las cosas con precisión.",
      "Elegir la que tenga en cuenta sus efectos a largo plazo sobre el entorno.",
    ],
  },

];
