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

  description?: string;

  dimension: Dimension;

  areaEffects: Partial<
    Record<
      VocationalArea,
      number
    >
  >;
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

  targetDimension?: Dimension;

  signalIds?: SignalId[];

  adaptive?: boolean;

  dimension?: Dimension;

  sliderMin?: number;

  sliderMax?: number;

  sliderLabel?: string;

  // Índices originales de las opciones adaptativas
  optionSourceIndices?: number[];

    maxSelections?: number;

  ordered?: boolean;

  /** ID del ítem del banco cuando la pregunta fue materializada
   * para un duelo concreto. */
  sourceQuestionId?: string;

  contrastAreas?: [VocationalArea, VocationalArea];
}


// ============================================================
// 6. EVIDENCIA
// ============================================================

export interface Evidence {
  questionId: string;

  /** Fase materializada de la pregunta que produjo la evidencia. */
  phase: QuestionPhase;

  answerValue:
    string |
    number |
    string[] |
    number[];

  signalId: SignalId;

  dimension: Dimension;

  area: VocationalArea;

  direction:
    "positive" |
    "negative" |
    "neutral";

  strength: number;

  position?: number;

  /** Metadatos diagnósticos: no se suman al score vocacional. */
  expectedRank?: number;
  expectedRelevance?: number;
  surprise?: number;
  unexpectedEvidence?: number;
  unexpectedSelection?: boolean;
}


// ============================================================
// 7. ESTADO DE UNA DIMENSIÓN
// ============================================================

export interface DimensionState {

  // ----------------------------------------------------------
  // Afinidad acumulada de la dimensión
  // ----------------------------------------------------------
  score: number;

  // ----------------------------------------------------------
  // Confianza global en la dimensión
  // ----------------------------------------------------------
  confidence: number;

  // ----------------------------------------------------------
  // Coherencia de las respuestas dentro de la dimensión
  // ----------------------------------------------------------
  coherence: number;

  // ----------------------------------------------------------
  // Capacidad de diferenciar entre áreas
  // ----------------------------------------------------------
  discrimination: number;

  // ----------------------------------------------------------
  // Qué tan concentrada está la evidencia
  // ----------------------------------------------------------
  concentration: number;

  // ----------------------------------------------------------
  // Qué tan amplia es la cobertura de la evidencia
  // ----------------------------------------------------------
  coverage: number;

  // ----------------------------------------------------------
  // Cantidad de preguntas independientes que aportaron
  // evidencia a esta dimensión
  // ----------------------------------------------------------
  evidenceCount: number;
}


// ============================================================
// 8. ESTADO DE UN ÁREA VOCACIONAL
// ============================================================

export interface AreaState {

  // ----------------------------------------------------------
  // Identificador del área
  // ----------------------------------------------------------
  area: VocationalArea;

  // ----------------------------------------------------------
  // Afinidad acumulada hacia el área
  // ----------------------------------------------------------
  score: number;

  // ----------------------------------------------------------
  // Confianza global en la afinidad del área
  // ----------------------------------------------------------
  confidence: number;

  // ----------------------------------------------------------
  // Coherencia de la evidencia que respalda el área
  // ----------------------------------------------------------
  coherence: number;

  // ----------------------------------------------------------
  // Capacidad del área para diferenciarse de las demás
  // ----------------------------------------------------------
  discrimination: number;

  // ----------------------------------------------------------
  // Qué tan concentrada está la evidencia en esta área
  // ----------------------------------------------------------
  concentration: number;

  // ----------------------------------------------------------
  // Qué tan amplia es la cobertura de dimensiones
  // que respaldan esta área
  // ----------------------------------------------------------
  coverage: number;

  // ----------------------------------------------------------
  // Evidencias individuales
  // ----------------------------------------------------------
  evidence: Evidence[];

  // ----------------------------------------------------------
  // Cuánto aporta cada dimensión al área
  // ----------------------------------------------------------
  dimensions: Partial<Record<Dimension, number>>;
}

export interface RankingSnapshot {
  questionId: string;
  phase: QuestionPhase;
  winner?: VocationalArea;
  runnerUp?: VocationalArea;
  winnerMargin: number;
}


// ============================================================
// 9. ESTADO COMPLETO DEL PERFIL
// ============================================================

export interface ProfileState {

  // ----------------------------------------------------------
  // Información contextual del usuario
  // ----------------------------------------------------------
  context: {
    age?: number;
    educationLevel?: string;
  };

  // ----------------------------------------------------------
  // Estado de las 7 dimensiones
  // ----------------------------------------------------------
  dimensions: Record<
    Dimension,
    DimensionState
  >;

  // ----------------------------------------------------------
  // Estado de las 12 áreas
  // ----------------------------------------------------------
  areas: Record<
    VocationalArea,
    AreaState
  >;

  // ----------------------------------------------------------
  // Todas las evidencias obtenidas
  // ----------------------------------------------------------
  evidence: Evidence[];

  // ----------------------------------------------------------
  // Respuestas realizadas
  // ----------------------------------------------------------
  answers: Answer[];

  // ----------------------------------------------------------
  // Preguntas que ya fueron utilizadas
  // ----------------------------------------------------------
  answeredQuestionIds: string[];

  // ----------------------------------------------------------
  // Fase actual del cuestionario
  // ----------------------------------------------------------
  phase: QuestionPhase;

  // ----------------------------------------------------------
  // Número total de preguntas respondidas
  // ----------------------------------------------------------
  questionCount: number;

  /** Historial mínimo para medir estabilidad real del ranking. */
  rankingHistory?: RankingSnapshot[];

  /** Protección persistente contra ciclos Contraste → Confirmación. */
  confirmationReopenCount?: number;

  /** Diagnóstico de la fase opcional de descarte. */
  discardStatus?: "not_started" | "active" | "resolved" | "inconclusive" | "conflicted";
  eliminatedCandidates?: VocationalArea[];
}
