import {
  ProfileState,
  Question,
  Dimension,
} from "../types";


// ============================================================
// CONFIGURACIÓN
// ============================================================

export const ENGINE_DEBUG = true;


// ============================================================
// LOGGER PRINCIPAL
// ============================================================

export function engineLog(
  title: string,
  data?: unknown
) {

  if (!ENGINE_DEBUG) {
    return;
  }

  console.log(
    `%c[VOCATIONAL ENGINE] ${title}`,
    "color:#a855f7;font-weight:bold;",
    data ?? ""
  );
}


// ============================================================
// SEPARADOR
// ============================================================

export function engineSection(
  title: string
) {

  if (!ENGINE_DEBUG) {
    return;
  }

  console.log(
    "\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  );

  console.log(
    `%c🧠 ${title}`,
    "color:#c084fc;font-weight:bold;font-size:14px;"
  );

  console.log(
    "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  );
}


// ============================================================
// ESTADO DEL PERFIL
// ============================================================

export function logProfileState(
  state: ProfileState
) {

  if (!ENGINE_DEBUG) {
    return;
  }

  engineSection(
    "PROFILE STATE"
  );

  console.log(
    "Fase:",
    state.phase
  );

  console.log(
    "Preguntas respondidas:",
    state.questionCount
  );

  console.log(
    "IDs respondidos:",
    state.answeredQuestionIds
  );


  console.log(
    "\n📊 DIMENSIONES"
  );

  for (
    const [
      dimension,
      dimensionState
    ]
    of Object.entries(state.dimensions)
  ) {

    console.log(
      `   ${dimension}:`,
      {
        score: Number(
          dimensionState.score.toFixed(3)
        ),

        confidence: Number(
          dimensionState.confidence.toFixed(3)
        ),

        evidenceCount:
          dimensionState.evidenceCount,
      }
    );
  }


  console.log(
    "\n🏆 ÁREAS"
  );

  const areas =
    Object.values(state.areas)
      .sort(
        (a, b) =>
          b.score - a.score
      );

  for (const area of areas) {

    console.log(
      `   ${area.area}:`,
      {
        score: Number(
          area.score.toFixed(3)
        ),

        confidence: Number(
          area.confidence.toFixed(3)
        ),

        evidence:
          area.evidence.length,
      }
    );
  }
}


// ============================================================
// PREGUNTA
// ============================================================

export function logQuestion(
  label: string,
  question: Question | null
) {

  if (!ENGINE_DEBUG) {
    return;
  }

  if (!question) {

    console.log(
      `❌ ${label}: ninguna`
    );

    return;
  }

  console.log(
    `❓ ${label}`,
    {
      id: question.id,
      phase: question.phase,
      type: question.type,
      dimension:
        question.dimension,
      adaptive:
        question.adaptive,
    }
  );
}


// ============================================================
// CANDIDATAS
// ============================================================

export function logCandidates(
  questions: Question[]
) {

  if (!ENGINE_DEBUG) {
    return;
  }

  console.log(
    "\n🔎 CANDIDATAS"
  );

  if (questions.length === 0) {

    console.log(
      "   Ninguna"
    );

    return;
  }

  for (
    const question
    of questions
  ) {

    console.log(
      `   • ${question.id}`,
      {
        phase:
          question.phase,

        dimension:
          question.dimension,

        adaptive:
          question.adaptive,
      }
    );
  }
}


// ============================================================
// DECISIÓN ADAPTATIVA
// ============================================================

export function logAdaptiveDecision(
  data: {
    phase: string;
    candidateCount: number;
    availableCount: number;
    selected: Question | null;
    reason?: string;
  }
) {

  if (!ENGINE_DEBUG) {
    return;
  }

  engineSection(
    "ADAPTIVE DECISION"
  );

  console.log(
    "Fase:",
    data.phase
  );

  console.log(
    "Candidatas:",
    data.candidateCount
  );

  console.log(
    "Disponibles:",
    data.availableCount
  );

  console.log(
    "Seleccionada:",
    data.selected?.id ?? "NINGUNA"
  );

  if (data.reason) {

    console.log(
      "Razón:",
      data.reason
    );
  }
}


// ============================================================
// FALLBACK
// ============================================================

export function logFallback(
  reason: string,
  question: Question | null
) {

  if (!ENGINE_DEBUG) {
    return;
  }

  console.warn(
    "⚠️ [VOCATIONAL ENGINE] FALLBACK",
    {
      reason,
      selectedQuestion:
        question?.id ?? null,
    }
  );
}