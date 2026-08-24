// src/vocational/questions/base.ts

import { Question } from "../types";

export const BASE_QUESTIONS: Question[] = [

  // ============================================================
  // 1. CONTEXTO PERSONAL
  // ============================================================

    {
    id: "base_01",
    phase: "Perfil inicial",
    type: "slider",
    question: "¿Qué edad tienes?",
    sliderMin: 15,
    sliderMax: 30,
    },

  {
    id: "base_02",
    phase: "Perfil inicial",
    type: "multiple-choice",
    question: "¿En qué etapa estás actualmente?",
    options: [
      "Secundaria",
      "Bachillerato",
      "Técnico o tecnólogo",
      "Universidad",
      "Ya terminé mis estudios",
      "Otra",
    ],
  },

  // ============================================================
  // 2. INTERESES INICIALES
  // ============================================================

  {
    id: "base_03",
    phase: "Perfil inicial",
    type: "multi-select",
    question: "¿Qué temas te llaman más la atención?",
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
      "No estoy seguro todavía",
    ],
    adaptive: false,
  },

  // ============================================================
  // 3. HABILIDADES PERCIBIDAS
  // ============================================================

  {
    id: "base_04",
    phase: "Perfil inicial",
    type: "multi-select",
    question: "¿Qué cosas sientes que se te dan mejor?",
    options: [
      "Resolver problemas",
      "Analizar información",
      "Crear ideas nuevas",
      "Explicar o comunicar ideas",
      "Trabajar con otras personas",
      "Organizar y planificar",
      "Liderar",
      "Trabajar con números",
      "Aprender cosas nuevas",
      "Investigar",
      "Construir o hacer cosas",
      "No tengo claro todavía",
    ],
    adaptive: false,
  },

  // ============================================================
  // 4. FORMA DE PENSAR
  // ============================================================

  {
    id: "base_05",
    phase: "Perfil inicial",
    type: "multiple-choice",
    question:
      "Cuando tienes un problema difícil, ¿qué haces primero?",
    options: [
      "Lo divido en partes y voy paso a paso.",
      "Busco información para entenderlo.",
      "Pruebo varias soluciones hasta encontrar una.",
      "Busco una solución diferente o creativa.",
      "Intento entender cómo afecta a las personas involucradas.",
      "Pregunto a alguien y comparo diferentes ideas.",
    ],
    adaptive: false,
  },

  // ============================================================
  // 5. ACTIVIDADES
  // ============================================================

  {
    id: "base_06",
    phase: "Perfil inicial",
    type: "multiple-choice",
    question:
      "Si tuvieras una tarde libre para hacer algo que te interesa, ¿qué elegirías?",
    options: [
      "Crear o programar algo",
      "Investigar y descubrir algo nuevo",
      "Resolver problemas o acertijos",
      "Diseñar o crear algo visual",
      "Ayudar o acompañar a alguien",
      "Organizar un proyecto",
      "Crear una idea de negocio",
      "Analizar números o información",
      "Escribir, hablar o crear contenido",
      "Construir o trabajar con objetos",
      "Estar en contacto con la naturaleza",
      "Practicar una actividad física",
    ],
    adaptive: false,
  },
];