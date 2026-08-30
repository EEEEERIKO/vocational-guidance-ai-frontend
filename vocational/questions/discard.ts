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
      "Si tuvieras que pasar varios meses profundizando en un tema que no elegiste tú, ¿cuál tipo de tema te costaría más mantener tu curiosidad?",

    targetDimension: "Intereses",

    dimension: "Intereses",

    adaptive: true,

    options: [
      "Pasar meses intentando entender cómo funciona algo digital hasta conocerlo realmente bien.", // A1
      "Seguir una pregunta durante mucho tiempo para descubrir qué hay detrás de ella.", // A2
      "Profundizar en temas relacionados con el cuerpo, la salud y el bienestar.", // A3
      "Intentar comprender por qué las personas piensan, sienten o actúan como lo hacen.", // A4
      "Explorar cómo una idea podría convertirse en algo que otras personas quieran utilizar.", // A5
      "Intentar descubrir qué cuentan los números sobre una situación.", // A6
      "Entender qué hace que una idea consiga llamar la atención de otras personas.", // A7
      "Explorar diferentes formas de expresar una idea y crear algo con personalidad propia.", // A8
      "Descubrir nuevas formas de ayudar a alguien a aprender o mejorar.", // A9
      "Intentar comprender por qué ocurren determinados problemas dentro de la sociedad.", // A10
      "Entender cómo funcionan y se pueden mejorar objetos, estructuras o máquinas.", // A11
      "Observar animales, plantas y lugares naturales para entender qué ocurre en ellos.", // A12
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
      " En un proyecto donde todas las tareas son importantes, ¿qué tipo de tarea preferirías que otra persona se encargara de hacer?",

    targetDimension: "Habilidades",

    dimension: "Habilidades",

    adaptive: true,

    options: [
      "Ser la persona que tiene que encontrar qué está fallando y conseguir que vuelva a funcionar.", // A1
      "Ser quien busca información, compara lo encontrado y decide qué explicación tiene más sentido.", // A2
      "Ser quien tiene que actuar correctamente cuando está en juego el bienestar de otra persona.", // A3
      "Ser quien tiene que comprender a las personas y saber cómo responder cuando están pasando por algo difícil.", // A4
      "Ser quien toma la iniciativa cuando nadie sabe todavía si una idea va a funcionar.", // A5
      "Ser quien revisa la información disponible y la utiliza para decidir qué conviene hacer.", // A6
      "Ser quien tiene que conseguir que otras personas entiendan, recuerden o se interesen por una idea.", // A7
      "Ser quien transforma una idea en algo original y consigue que tenga una forma propia.", // A8
      "Ser quien consigue explicar algo de manera que otra persona realmente pueda aprenderlo.", // A9
      "Ser quien analiza diferentes posiciones y construye una explicación para defender una decisión.", // A10
      "Ser quien se encarga de que algo quede bien hecho y funcione correctamente en la práctica.", // A11
      "Ser quien observa lo que ocurre en un lugar y encuentra una manera de actuar sin dañarlo.", // A12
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
      "Si tuvieras que resolver un problema utilizando solo una forma de abordarlo durante todo el proyecto, ¿cuál te resultaría menos natural?",

    targetDimension: "Pensamiento",

    dimension: "Pensamiento",

    adaptive: true,

    options: [
      "Tener que dividir un problema en partes pequeñas y seguir un orden hasta encontrar una solución.", // A1
      "Tener que suspender una conclusión hasta reunir suficiente información para estar seguro.", // A2
      "Tener que pensar primero en las consecuencias que una decisión puede tener sobre el bienestar de alguien.", // A3
      "Tener que interpretar constantemente lo que otras personas piensan, sienten o necesitan.", // A4
      "Tener que pensar en posibilidades futuras y decidir cuál merece la pena intentar.", // A5
      "Tener que comparar diferentes opciones utilizando números, probabilidades y resultados.", // A6
      "Tener que pensar primero en cómo conseguir que otras personas entiendan o apoyen una idea.", // A7
      "Tener que abandonar una solución conocida y buscar una posibilidad completamente diferente.", // A8
      "Tener que convertir ideas complicadas en explicaciones sencillas para otras personas.", // A9
      "Tener que considerar argumentos enfrentados y decidir qué posición tiene más sentido.", // A10
      "Tener que imaginar cómo funcionaría una solución en la realidad antes de llevarla a cabo.", // A11
      "Tener que pensar en cómo una decisión puede cambiar las relaciones entre diferentes elementos de un entorno.", // A12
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
      "Te asignan una parte del proyecto y puedes cambiarla por otra. ¿Qué tipo de actividad intentarías evitar?",

    targetDimension: "Actividades",

    dimension: "Actividades",

    adaptive: true,

    options: [
      "Pasar buena parte del tiempo creando, probando y mejorando algo digital.", // A1
      "Pasar buena parte del tiempo buscando información, haciendo pruebas y sacando conclusiones.", // A2
      "Pasar buena parte del tiempo realizando actividades destinadas a mejorar el bienestar de otras personas.", // A3
      "Pasar buena parte del tiempo hablando con personas y tratando de comprender sus situaciones.", // A4
      "Pasar buena parte del tiempo organizando recursos, tomando decisiones y haciendo avanzar una idea.", // A5
      "Pasar buena parte del tiempo revisando información numérica para decidir qué hacer.", // A6
      "Pasar buena parte del tiempo creando formas de comunicar una idea y conseguir que llegue a otras personas.", // A7
      "Pasar buena parte del tiempo creando, diseñando y probando diferentes posibilidades.", // A8
      "Pasar buena parte del tiempo explicando cosas y acompañando a otras personas mientras aprenden.", // A9
      "Pasar buena parte del tiempo analizando problemas de la sociedad y diferentes maneras de afrontarlos.", // A10
      "Pasar buena parte del tiempo construyendo, arreglando o mejorando cosas que puedas ver y utilizar.", // A11
      "Pasar buena parte del tiempo fuera de espacios cerrados, observando o trabajando con la naturaleza.", // A12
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
      "Tienes que trabajar durante varias semanas en uno de tres entornos diferentes. ¿En cuál crees que te costaría más sentirte cómodo?",

    targetDimension: "Entorno",

    dimension: "Entorno",

    adaptive: true,

    options: [
      "Un entorno donde pasarías gran parte del día frente a una pantalla y concentrado en resolver problemas.", // A1
      "Un entorno tranquilo donde necesitarías mucha concentración y paciencia para investigar.", // A2
      "Un entorno donde tus decisiones pueden afectar directamente al bienestar de otras personas.", // A3
      "Un entorno donde tendrías contacto constante con personas y sus situaciones personales.", // A4
      "Un entorno cambiante donde tendrías que asumir riesgos y adaptarte a resultados inciertos.", // A5
      "Un entorno donde se espera que las decisiones estén respaldadas por información y resultados concretos.", // A6
      "Un entorno muy social donde tendrías que hablar, presentar ideas y conseguir la atención de otras personas.", // A7
      "Un entorno donde recibirías opiniones y críticas frecuentes sobre lo que creas.", // A8
      "Un entorno donde trabajarías constantemente con personas que necesitan orientación o acompañamiento.", // A9
      "Un entorno donde serían frecuentes los debates, desacuerdos y situaciones sociales complejas.", // A10
      "Un entorno práctico donde tendrías que trabajar directamente con objetos, herramientas o espacios físicos.", // A11
      "Un entorno donde gran parte de tu trabajo dependería de lugares abiertos y condiciones naturales cambiantes.", // A12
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
      "Terminas un proyecto con buenos resultados, pero solo uno de estos logros puede ser tu recompensa principal. ¿Cuál te dejaría más indiferente?",

    targetDimension: "Motivaciones",

    dimension: "Motivaciones",

    adaptive: true,

    options: [
      "Sentir que conseguí hacer funcionar algo que al principio parecía difícil.", // A1
      "Saber que descubrí algo que antes no entendía.", // A2
      "Saber que mi trabajo hizo que alguien estuviera mejor.", // A3
      "Sentir que llegué a comprender realmente a una persona o situación.", // A4
      "Ver que una idea mía consiguió convertirse en algo con posibilidades de crecer.", // A5
      "Tener resultados claros que demuestren que tomé buenas decisiones.", // A6
      "Ver que mi trabajo consiguió llamar la atención y generar interés en otras personas.", // A7
      "Sentir orgullo por haber creado algo original que refleja mi propia visión.", // A8
      "Ver que alguien aprendió o mejoró gracias a lo que hice.", // A9
      "Saber que mi trabajo ayudó a solucionar un problema que afecta a otras personas.", // A10
      "Poder mostrar algo terminado y decir que funciona realmente bien.", // A11
      "Saber que mi trabajo ayudó a cuidar o mejorar un espacio natural.", // A12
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
      "Varias formas de hacer un proyecto consiguen resultados similares, pero una exige priorizar algo que para ti no es especialmente importante. ¿Qué principio te costaría más defender?",

    targetDimension: "Valores",

    dimension: "Valores",

    adaptive: true,

    options: [
      "Que el proyecto permita buscar nuevas formas de hacer las cosas.", // A1
      "Que las decisiones se tomen con honestidad y con suficiente información para estar seguros.", // A2
      "Que el bienestar de las personas tenga prioridad cuando haya que elegir.", // A3
      "Que se respeten las necesidades y perspectivas de las personas involucradas.", // A4
      "Que exista libertad para tomar decisiones propias y asumir sus consecuencias.", // A5
      "Que las decisiones se basen en hechos y resultados, no solo en opiniones.", // A6
      "Que las ideas puedan llegar a otras personas y generar influencia.", // A7
      "Que cada persona pueda expresar su propia forma de pensar y crear.", // A8
      "Que el proyecto contribuya al crecimiento y aprendizaje de otras personas.", // A9
      "Que las decisiones tengan en cuenta lo que es justo para las personas afectadas.", // A10
      "Que el resultado final cumpla un nivel alto de calidad, aunque requiera más esfuerzo.", // A11
      "Que las decisiones tengan en cuenta el impacto que tendrán en el entorno a largo plazo.", // A12
    ],
  },

];