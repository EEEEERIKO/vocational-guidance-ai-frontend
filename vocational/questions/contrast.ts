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
      "Descubrir cómo podría crearse una solución digital capaz de hacer algo que hoy parece difícil o imposible.",
      "Investigar qué explica un fenómeno que todavía no comprendemos completamente.",
      "Encontrar qué podría cambiar para mejorar significativamente la salud o bienestar de una persona.",
      "Descifrar qué hay detrás de una conducta humana que parece difícil de explicar.",
      "Descubrir cómo una idea podría convertirse en una oportunidad que otras personas quieran aprovechar.",
      "Encontrar patrones en grandes cantidades de información para entender por qué ocurren ciertos resultados.",
      "Descubrir cómo conseguir que una idea transforme la manera en que las personas piensan, sienten o actúan.",
      "Explorar cómo convertir una idea abstracta en una experiencia visual, estética o creativa.",
      "Descubrir qué hace que una persona consiga aprender algo que antes parecía imposible para ella.",
      "Investigar cómo una decisión, norma o conflicto puede cambiar la forma en que funciona una sociedad.",
      "Descubrir cómo diseñar o construir algo que resuelva un problema real en el mundo físico.",
      "Comprender cómo interactúan los seres vivos y qué podemos hacer para proteger el equilibrio de su entorno.",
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
      "En un proyecto importante, descubres que tu equipo necesita una persona especialmente buena en una de dos tareas. ¿Cuál preferirías asumir?",

    targetDimension: "Habilidades",

    adaptive: true,

    options: [
      "Encontrar una solución cuando la parte digital del proyecto no funciona como debería.",
      "Investigar el problema hasta encontrar la evidencia que permita explicar qué está ocurriendo.",
      "Detectar qué necesita una persona y pensar cómo mejorar su bienestar.",
      "Comprender las reacciones de las personas y encontrar la mejor manera de relacionarse con ellas.",
      "Detectar oportunidades y convertir una idea del equipo en un proyecto viable.",
      "Analizar cifras y resultados para determinar qué decisión sería la más conveniente.",
      "Conseguir que una idea sea entendida, atractiva y convincente para otras personas.",
      "Transformar una idea en una propuesta visual, original y con personalidad.",
      "Explicar algo de forma clara y conseguir que otra persona realmente lo comprenda.",
      "Construir argumentos sólidos para analizar un conflicto o defender una posición.",
      "Diseñar, construir o solucionar la parte técnica y física del proyecto.",
      "Observar el entorno y encontrar una manera de trabajar con él sin dañarlo.",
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
      "Analizar qué factores podrían estar afectando directamente al bienestar de las personas.",
      "Ponerte en el lugar de las personas involucradas para entender qué está provocando la situación.",
      "Buscar una oportunidad dentro del problema y pensar cómo convertirla en algo viable.",
      "Comparar datos, probabilidades y posibles consecuencias antes de decidir.",
      "Pensar cómo presentar el problema para conseguir que otras personas comprendan y apoyen una solución.",
      "Cuestionar las soluciones habituales y generar posibilidades completamente diferentes.",
      "Buscar la mejor manera de explicar el problema para que otros puedan comprenderlo y actuar.",
      "Examinar las reglas, argumentos y diferentes posiciones antes de decidir qué sería justo.",
      "Imaginar cómo podría diseñarse una solución concreta y comprobar si funcionaría en la práctica.",
      "Analizar cómo interactúan los elementos del entorno y qué consecuencias tendría intervenir en ellos.",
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
      "Crear una herramienta digital y mejorarla continuamente a partir de lo que vaya ocurriendo.",
      "Diseñar una investigación, recoger información y sacar conclusiones.",
      "Participar en un proyecto orientado a mejorar directamente la vida de otras personas.",
      "Realizar entrevistas, observar comportamientos y buscar comprender a las personas.",
      "Desarrollar una idea, organizar recursos y probar si puede convertirse en un proyecto viable.",
      "Analizar información financiera o numérica para decidir cómo utilizar mejor los recursos.",
      "Crear una estrategia para presentar una idea y conseguir que otras personas se interesen por ella.",
      "Crear una propuesta visual, experimentar con diferentes estilos y construir una identidad propia.",
      "Diseñar actividades y acompañar a otras personas mientras desarrollan nuevas habilidades.",
      "Investigar un problema social, analizar diferentes posiciones y proponer posibles soluciones.",
      "Diseñar y construir una solución física, realizando pruebas hasta conseguir que funcione.",
      "Explorar un espacio natural, observar sus cambios y desarrollar una actividad relacionada con su conservación.",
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
      "Un entorno donde tengas libertad para experimentar, probar herramientas y buscar nuevas soluciones.",
      "Un entorno tranquilo donde puedas investigar a fondo antes de sacar conclusiones.",
      "Un entorno centrado en atender necesidades concretas y mejorar el bienestar de las personas.",
      "Un entorno con interacción constante, donde comprender y relacionarte con diferentes personas sea parte del trabajo.",
      "Un entorno dinámico donde puedas tomar iniciativa, asumir retos y convertir ideas en proyectos.",
      "Un entorno estructurado donde los datos y los resultados guíen las decisiones.",
      "Un entorno activo y conectado con personas, donde tus ideas puedan tener visibilidad e influencia.",
      "Un entorno flexible donde puedas experimentar, crear y expresar diferentes ideas.",
      "Un entorno colaborativo donde compartir conocimientos y ayudar a otros sea parte del día a día.",
      "Un entorno donde debatir, analizar situaciones complejas y defender diferentes perspectivas sea habitual.",
      "Un entorno práctico donde puedas trabajar directamente con proyectos, materiales, herramientas y soluciones concretas.",
      "Un entorno donde puedas estar en contacto con espacios naturales y observar directamente lo que ocurre en ellos.",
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
      "Haber creado una solución que antes parecía difícil de conseguir.",
      "Haber descubierto algo que cambió por completo tu comprensión del problema.",
      "Saber que tu trabajo consiguió mejorar de forma concreta la vida de alguien.",
      "Haber conseguido comprender profundamente una situación o comportamiento humano.",
      "Haber convertido una idea en una oportunidad real con posibilidades de crecer.",
      "Haber conseguido un resultado medible que demuestre que tomaste una buena decisión.",
      "Haber conseguido que una idea llegara a muchas personas y generara una reacción.",
      "Haber creado algo original que otras personas reconocieran por su creatividad.",
      "Haber visto cómo alguien mejoró gracias a lo que tú hiciste.",
      "Haber conseguido resolver o transformar una situación que considerabas injusta.",
      "Haber terminado con una solución concreta, funcional y bien construida.",
      "Haber dejado un impacto positivo y duradero en un entorno natural.",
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
