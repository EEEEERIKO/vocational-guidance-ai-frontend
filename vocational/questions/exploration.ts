// src/vocational/questions/exploration.ts

import { Question } from "../types";

export const EXPLORATION_QUESTIONS: Question[] = [

  // ============================================================
  // INTERESES
  // ============================================================

  {
    id: "exploration_interests_01",
    phase: "Exploración",
    type: "multiple-choice",
    question:
      "¿Cuál de estas áreas te da más curiosidad por conocer?",
    dimension: "Intereses",
    targetDimension: "Intereses",
    adaptive: true,
    options: [
      "Tecnología y computación",
      "Ciencia e investigación",
      "Salud y bienestar",
      "Personas y comportamiento",
      "Negocios y emprendimiento",
      "Economía y finanzas",
      "Comunicación y medios",
      "Arte y diseño",
      "Educación y desarrollo humano",
      "Derecho y sociedad",
      "Ingeniería y construcción",
      "Naturaleza y medio ambiente",
    ],
  },


  // ============================================================
  // HABILIDADES
  // ============================================================

  {
    id: "exploration_skills_01",
    phase: "Exploración",
    type: "multiple-choice",
    question:
      "Te entregan una tarea que nunca has realizado. ¿En qué parte crees que podrías aportar más?",
    dimension: "Habilidades",
    targetDimension: "Habilidades",
    adaptive: true,
    options: [
      "Encontrar qué está causando el problema y plantear una solución.",
      "Revisar la información disponible y descubrir patrones importantes.",
      "Proponer varias formas diferentes de abordar la tarea.",
      "Explicar a los demás qué hay que hacer y por qué.",
      "Entender qué necesitan las personas involucradas.",
      "Organizar el trabajo para que todo avance correctamente.",
      "Coordinar a las personas para alcanzar el resultado.",
      "Construir, configurar o hacer funcionar la parte técnica.",
    ],
  },


  // ============================================================
  // PENSAMIENTO
  // ============================================================

  {
    id: "exploration_thinking_01",
    phase: "Exploración",
    type: "multiple-choice",
    question:
      "Te encuentras con una situación complicada y tienes que decidir cómo abordarla. ¿Qué parte del proceso te resultaría más interesante?",
    dimension: "Pensamiento",
    targetDimension: "Pensamiento",
    adaptive: true,
    options: [
      "Ordenar el problema hasta encontrar una secuencia clara para resolverlo.",
      "Buscar datos y relaciones que permitan explicar lo que está ocurriendo.",
      "Cuestionar las explicaciones disponibles y comprobar cuál tiene más fundamento.",
      "Imaginar posibilidades que otras personas todavía no han considerado.",
      "Probar una alternativa hasta encontrar una que funcione en la práctica.",
      "Construir un modelo para comprender cómo se relacionan diferentes elementos.",
      "Comprender las necesidades y perspectivas de las personas involucradas.",
    ],
  },


  // ============================================================
  // ACTIVIDADES
  // ============================================================

  {
    id: "exploration_activities_01",
    phase: "Exploración",
    type: "multiple-choice",
    question:
      "¿Cuál de estas actividades te gustaría probar?",
    dimension: "Actividades",
    targetDimension: "Actividades",
    adaptive: true,
    options: [
      "Crear una aplicación o herramienta digital.",
      "Investigar y descubrir cómo funciona algo.",
      "Ayudar a mejorar la salud de una persona.",
      "Comprender por qué las personas piensan o actúan de cierta forma.",
      "Crear un negocio o encontrar una oportunidad.",
      "Analizar datos para tomar decisiones.",
      "Crear una campaña o comunicar una idea.",
      "Diseñar algo visual o creativo.",
      "Enseñar algo y ayudar a alguien a aprender.",
      "Analizar un problema social o debatir una situación.",
      "Diseñar o construir una solución física.",
      "Trabajar con animales, naturaleza o medio ambiente.",
    ],
  },


  // ============================================================
  // ENTORNO
  // ============================================================

  {
    id: "exploration_environment_01",
    phase: "Exploración",
    type: "multiple-choice",
    question:
      "Imagina que puedes elegir entre diferentes formas de trabajar. ¿Cuál situación te resultaría más atractiva?",
    dimension: "Entorno",
    targetDimension: "Entorno",
    adaptive: true,
    options: [
      "Recibir un objetivo y tener libertad para decidir cómo conseguirlo.",
      "Trabajar junto a otras personas y resolver las cosas en colaboración.",
      "Tener procedimientos claros y saber exactamente qué se espera de ti.",
      "Encontrarte con situaciones diferentes y tener que adaptarte constantemente.",
      "Pasar buena parte de tu tiempo utilizando herramientas y sistemas tecnológicos.",
      "Tener contacto frecuente con personas y atender directamente sus necesidades.",
    ],
  },


  // ============================================================
  // MOTIVACIONES
  // ============================================================

  {
    id: "exploration_motivation_01",
    phase: "Exploración",
    type: "multiple-choice",
    question:
      "Después de varios meses realizando una actividad, ¿qué situación te haría sentir que todo el esfuerzo valió la pena?",
    dimension: "Motivaciones",
    targetDimension: "Motivaciones",
    adaptive: true,
    options: [
      "Haber conseguido un resultado difícil que al principio parecía complicado.",
      "Sentir que ahora sé hacer algo que antes no podía hacer.",
      "Comprobar que mi trabajo produjo una mejora importante para alguien.",
      "Haber conseguido una buena estabilidad económica gracias a lo que hago.",
      "Que otras personas reconozcan la calidad o importancia de mi trabajo.",
      "Haber superado una situación especialmente difícil.",
      "Sentir que tengo libertad para decidir hacia dónde quiero llevar mi trabajo.",
    ],
  },


  // ============================================================
  // VALORES
  // ============================================================

  {
    id: "exploration_values_01",
    phase: "Exploración",
    type: "multiple-choice",
    question:
      "Dos opciones profesionales te ofrecen buenas oportunidades. ¿Qué diferencia tendría más peso para elegir una de ellas?",
    dimension: "Valores",
    targetDimension: "Valores",
    adaptive: true,
    options: [
      "Que ofrezca una trayectoria estable y predecible.",
      "Que me permita tomar mis propias decisiones.",
      "Que tenga oportunidades constantes para aprender y crecer.",
      "Que me permita mantener tiempo para mi vida personal.",
      "Que mi trabajo contribuya directamente al bienestar de otras personas.",
      "Que pueda proponer nuevas ideas y formas de hacer las cosas.",
      "Que me permita alcanzar un nivel alto de calidad y desempeño.",
      "Que pueda trabajar de una manera coherente con mis principios.",
    ],
  },
];