// ============================================================
// 1. DIMENSIONES
// ============================================================

export type Dimension =
  | "Intereses"
  | "Habilidades"
  | "Pensamiento"
  | "Actividades"
  | "Entorno"
  | "Motivaciones"
  | "Valores";


// ============================================================
// 2. ÁREAS VOCACIONALES
// ============================================================

export type VocationalArea =
  | "A1"
  | "A2"
  | "A3"
  | "A4"
  | "A5"
  | "A6"
  | "A7"
  | "A8"
  | "A9"
  | "A10"
  | "A11"
  | "A12";

export const VOCATIONAL_AREAS: Record<
  VocationalArea,
  {
    name: string;
    description: string;
  }
> = {
  A1: {
    name: "Tecnología y Computación",
    description: "",
  },
  A2: {
    name: "Ciencia e Investigación",
    description: "",
  },
  A3: {
    name: "Salud y Bienestar",
    description: "",
  },
  A4: {
    name: "Psicología y Comportamiento",
    description: "",
  },
  A5: {
    name: "Negocios y Emprendimiento",
    description: "",
  },
  A6: {
    name: "Economía y Finanzas",
    description: "",
  },
  A7: {
    name: "Comunicación y Marketing",
    description: "",
  },
  A8: {
    name: "Diseño, Arte y Creatividad",
    description: "",
  },
  A9: {
    name: "Educación y Desarrollo Humano",
    description: "",
  },
  A10: {
    name: "Derecho, Sociedad y Humanidades",
    description: "",
  },
  A11: {
    name: "Ingeniería, Construcción y Espacios",
    description: "",
  },
  A12: {
    name: "Naturaleza y Medio Ambiente",
    description: "",
  },
};


// ============================================================
// 3. SEÑALES
// ============================================================

export type SignalId = string;

export interface Signal {
  id: SignalId;
  name: string;

  // Dimensiones sobre las que aporta evidencia
  dimensions: Dimension[];

  // Áreas que puede afectar
  areas: VocationalArea[];
}


// ============================================================
// 4. RESPUESTAS
// ============================================================

export interface Answer {
  questionId: string;

  // Valor seleccionado por el usuario
  value: string | string[] | number;

  // Señales detectadas a partir de la respuesta
  signals: SignalId[];

  // Momento en el que fue respondida
  timestamp?: number;
}


// ============================================================
// 5. PREGUNTAS
// ============================================================

export type QuestionType =
  | "multiple-choice"
  | "multi-select"
  | "slider"

export type QuestionPhase =
  | "Perfil inicial"
  | "Exploración"
  | "Contraste"
  | "Confirmación"
  | "Base"
  | "Descarte";

export interface Question {
  id: string;

  phase: QuestionPhase;

  type: QuestionType;

  question: string;

  options?: string[];

  // Dimensión principal que intenta explorar
  targetDimension?: Dimension;

  // Señales que puede detectar
  signalIds?: SignalId[];

  // Si la pregunta puede modificar sus respuestas
  adaptive?: boolean;

  dimension?: Dimension;

  // Configuración para preguntas tipo slider
  sliderMin?: number;
  sliderMax?: number;
  sliderLabel?: string;
}


// ============================================================
// 6. EVIDENCIA
// ============================================================

export interface Evidence {
  questionId: string;
 
  answerValue: string | string[] | number;

  signalId: SignalId;

  dimension: Dimension;

  area: VocationalArea;

  // Evidencia positiva, negativa o neutral
  direction: "positive" | "negative" | "neutral";

  // Fuerza de la evidencia
  strength: number;
}


// ============================================================
// 7. ESTADO DE UNA DIMENSIÓN
// ============================================================

export interface DimensionState {
  score: number;

  confidence: number;

  evidenceCount: number;
}


// ============================================================
// 8. ESTADO DE UN ÁREA VOCACIONAL
// ============================================================

export interface AreaState {
  area: VocationalArea;

  score: number;

  confidence: number;

  evidence: Evidence[];

  // Qué dimensiones están respaldando esta área
  dimensions: Partial<Record<Dimension, number>>;
}


// ============================================================
// 9. ESTADO COMPLETO DEL PERFIL
// ============================================================

export interface ProfileState {
  // Información contextual del usuario
  context: {
    age?: number;
    educationLevel?: string;
  };

  // Estado de las 7 dimensiones
  dimensions: Record<Dimension, DimensionState>;

  // Estado de las 12 áreas
  areas: Record<VocationalArea, AreaState>;

  // Todas las evidencias obtenidas
  evidence: Evidence[];

  // Respuestas realizadas
  answers: Answer[];

  // Preguntas que ya fueron utilizadas
  answeredQuestionIds: string[];

  // Fase actual del cuestionario
  phase: QuestionPhase;

  // Número total de preguntas respondidas
  questionCount: number;
}