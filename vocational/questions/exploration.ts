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
      "Entender cómo funcionan herramientas y sistemas que usamos a diario.", // A1
      "Investigar una pregunta para la que todavía no existe una respuesta clara.", // A2
      "Entender qué factores pueden influir en cómo se siente una persona.", // A3
      "Descubrir qué hay detrás de la forma en que las personas piensan y actúan.", // A4
      "Imaginar una idea y descubrir si podría convertirse en algo que funcione.", // A5
      "Entender cómo cambian los resultados cuando cambian los números o las decisiones.", // A6
      "Descubrir qué hace que una idea resulte interesante para otras personas.", // A7
      "Probar distintas formas de expresar una misma idea.", // A8
      "Descubrir qué puede ayudar a una persona a comprender algo nuevo.", // A9
      "Entender cómo las reglas influyen en la forma en que vivimos juntos.", // A10
      "Descubrir cómo transformar una idea en una estructura, máquina o solución que funcione.", // A11
      "Observar cómo cambian los seres vivos según las condiciones que los rodean.", // A12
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
      "Organizar y resolver la parte relacionada con herramientas y sistemas.", // A1
      "Buscar información y comprobar qué tan sólida es.", // A2
      "Pensar qué cambios podrían hacer que la experiencia de las personas fuera mejor.", // A3
      "Observar cómo reaccionan las personas ante la propuesta.", // A4
      "Pensar cómo convertir la idea en algo viable.", // A5
      "Comparar información para decidir entre distintas alternativas.", // A6
      "Pensar cómo presentar la idea para que resulte clara e interesante.", // A7
      "Buscar una forma de representar la idea que resulte adecuada.", // A8
      "Explicar las cosas de manera que otras personas puedan entenderlas y mejorar.", // A9
      "Examinar distintas posiciones y sus posibles consecuencias.", // A10
      "Diseñar, construir o resolver la parte física y técnica del proyecto.", // A11
      "Buscar una forma de realizar la propuesta teniendo en cuenta lo que la rodea.", // A12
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
      "Comparar las alternativas y pensar cuál podría dar mejores resultados.", // A6
      "Pensar cómo plantear la situación para que otras personas la comprendan.", // A7
      "Generar ideas poco convencionales y explorar posibilidades nuevas.", // A8
      "Pensar cómo organizar la información para entender mejor el problema.", // A9
      "Comparar las distintas posiciones y las razones que las sustentan.", // A10
      "Pensar cómo llevar una posible solución a algo que pueda funcionar.", // A11
      "Observar qué relación existe entre los distintos elementos del entorno.", // A12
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
      "Durante un proyecto, tienes la oportunidad de pasar una tarde haciendo algo diferente. ¿Cuál de estas experiencias te resultaría más interesante?",
    dimension: "Actividades",
    targetDimension: "Actividades",
    adaptive: true,
    ordered: true,
    maxSelections: 3,
    options: [
      "Crear y poner a prueba una herramienta digital.", // A1
      "Hacer experimentos para descubrir qué sucede.", // A2
      "Participar en algo que tenga un efecto directo en la experiencia de otras personas.", // A3
      "Observar, entrevistar o comprender cómo viven y actúan las personas.", // A4
      "Tomar una idea y buscar una forma de ponerla en práctica.", // A5
      "Trabajar con datos para descubrir qué decisión tendría mejores resultados.", // A6
      "Pensar cómo hacer que una idea llegue a las personas que podrían interesarse en ella.", // A7
      "Crear la parte visual o darle una identidad original al proyecto.", // A8
      "Diseñar una actividad para que otras personas puedan comprender algo nuevo.", // A9
      "Analizar una situación que afecta a muchas personas y pensar cómo abordarla.", // A10
      "Diseñar y construir un objeto, estructura o solución física.", // A11
      "Realizar una actividad fuera del espacio habitual para observar lo que ocurre alrededor.", // A12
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
      "Cuando imaginas un lugar donde te gustaría pasar buena parte de tu tiempo estudiando o trabajando, ¿qué característica tendría más importancia para ti?",
    dimension: "Entorno",
    targetDimension: "Entorno",
    adaptive: true,
    ordered: true,
    maxSelections: 3,
    options: [
      "Contar con herramientas y recursos que permitan trabajar de distintas maneras.", // A1
      "Contar con un espacio tranquilo para concentrarse y explorar ideas.", // A2
      "Estar en un lugar donde se tenga en cuenta cómo se sienten las personas.", // A3
      "Estar en un espacio donde comprender y relacionarse con otras personas sea importante.", // A4
      "Contar con margen para decidir cómo organizar el propio trabajo.", // A5
      "Trabajar en un entorno donde analizar información ayude a tomar decisiones.", // A6
      "Estar en un lugar con interacción frecuente y diferentes puntos de vista.", // A7
      "Estar en un espacio que permita probar diferentes formas de hacer las cosas.", // A8
      "Estar en un entorno donde compartir conocimientos y ayudar a otros sea parte del día a día.", // A9
      "Estar en un lugar donde sea habitual intercambiar opiniones y analizar distintas perspectivas.", // A10
      "Contar con un espacio donde se pueda trabajar directamente con materiales y recursos.", // A11
      "Tener la posibilidad de trabajar en espacios abiertos y en contacto con el entorno.", // A12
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
      "Piensa en una actividad que podrías mantener durante bastante tiempo. ¿Qué haría que sintieras que vale la pena dedicarle tu tiempo?",
    dimension: "Motivaciones",
    targetDimension: "Motivaciones",
    adaptive: true,
    ordered: true,
    maxSelections: 3,
    options: [
      "Sentir que puedo probar distintas formas de resolver algo.", // A1
      "Sentir que siempre puedo descubrir o comprender algo nuevo.", // A2
      "Sentir que lo que hago puede mejorar la experiencia de alguien.", // A3
      "Sentir que puedo comprender mejor a las personas.", // A4
      "Sentir que puedo convertir mis ideas en algo propio.", // A5
      "Sentir que puedo medir los resultados y mejorar con ellos.", // A6
      "Sentir que lo que hago puede despertar interés en otras personas.", // A7
      "Sentir que puedo encontrar mi propia forma de expresar una idea.", // A8
      "Sentir que puedo contribuir al aprendizaje de otras personas.", // A9
      "Sentir que puedo participar en asuntos que considero importantes.", // A10
      "Sentir que puedo perfeccionar lo que hago con el tiempo.", // A11
      "Sentir que lo que hago puede tener un efecto positivo a largo plazo.", // A12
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
      "Cuando tienes varias opciones que podrían ser buenas para ti, ¿qué suele pesar más al momento de elegir?",
    dimension: "Valores",
    targetDimension: "Valores",
    adaptive: true,
    ordered: true,
    maxSelections: 3,
    options: [
      "Elegir la opción que me permita crear soluciones nuevas y experimentar.", // A1
      "Elegir la que me permita aprender y comprender cosas que todavía desconozco.", // A2
      "Elegir la que me permita aportar algo útil a otras personas.", // A3
      "Elegir la que me permita comprender mejor a las personas y sus necesidades.", // A4
      "Elegir la que me dé mayor libertad para tomar decisiones y construir algo propio.", // A5
      "Elegir la que permita evaluar claramente si lo que hago está funcionando.", // A6
      "Elegir la que me permita llegar a personas que valoren lo que hago.", // A7
      "Elegir la que me dé mayor libertad para expresar mi creatividad.", // A8
      "Elegir la que me permita contribuir al desarrollo de otras personas.", // A9
      "Elegir la que me permita participar en asuntos que considero importantes.", // A10
      "Elegir la que me permita perfeccionar lo que hago y alcanzar un buen nivel.", // A11
      "Elegir la que tenga en cuenta sus efectos a largo plazo sobre el entorno.", // A12
    ]

  },
];