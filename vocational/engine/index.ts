// src/vocational/engine/index.ts

import {
  ProfileState,
  Question,
  Answer,
} from "@/vocational/types";

import { BASE_QUESTIONS } from "@/vocational/questions/base";
import { EXPLORATION_QUESTIONS } from "@/vocational/questions/exploration";
import { CONTRAST_QUESTIONS } from "@/vocational/questions/contrast";
import { CONFIRMATION_QUESTIONS } from "@/vocational/questions/confirmation";
import { DISCARD_QUESTIONS } from "@/vocational/questions/discard";

import { createInitialProfile } from "@/vocational/profile";

import { processAnswer } from "@/vocational/interpretations/interpretations";

import { selectBestQuestion } from "@/vocational/engine/adaptative";

import { evaluateTermination } from "@/vocational/engine/termination";

import { calculateResults } from "@/vocational/engine/scoring";

import {
  engineSection,
  engineLog,
  logCandidates,
  logQuestion,
  logFallback,
} from "./debug";


// ============================================================
// BANCO COMPLETO
// ============================================================

export const ALL_QUESTIONS: Question[] = [
  ...BASE_QUESTIONS,
  ...EXPLORATION_QUESTIONS,
  ...CONTRAST_QUESTIONS,
  ...CONFIRMATION_QUESTIONS,
  ...DISCARD_QUESTIONS,
];


// ============================================================
// PRIMERA PREGUNTA
// ============================================================

export function getInitialQuestion(): Question | null {

  return BASE_QUESTIONS[0] ?? null;
}


// ============================================================
// SIGUIENTE PREGUNTA
// ============================================================

export function getNextQuestion(
  state: ProfileState
): Question | null {

    engineSection("SELECCIÓN DE SIGUIENTE PREGUNTA");

  engineLog("Estado de selección", {
    phase: state.phase,
    questionCount: state.questionCount,
    answeredQuestionIds: state.answeredQuestionIds,
    });

    console.group("📊 ESTADO ACTUAL DEL PERFIL");

const rankedAreas =
  Object.values(state.areas)
    .sort(
      (a, b) =>
        b.score - a.score
    );

console.table(
  rankedAreas.map((area) => ({
    area: area.area,
    score: Number(area.score.toFixed(3)),
    confidence:
      Number(area.confidence.toFixed(3)),
  }))
);

console.table(
  Object.entries(state.dimensions)
    .map(([dimension, data]) => ({
      dimension,
      score:
        Number(data.score.toFixed(3)),
      confidence:
        Number(data.confidence.toFixed(3)),
      evidence:
        data.evidenceCount,
    }))
);

console.groupEnd();

  // ==========================================================
  // 1. PERFIL INICIAL
  // ==========================================================

  const unansweredBaseQuestion =
    BASE_QUESTIONS.find(
      (question) =>
        !state.answeredQuestionIds.includes(question.id)
    );

  if (unansweredBaseQuestion) {
    engineLog(
    "📋 BASE: todavía existen preguntas sin responder"
  );

  console.log(
    "Preguntas base restantes:",
    BASE_QUESTIONS.filter(
      (question) =>
        !state.answeredQuestionIds.includes(question.id)
    ).map(
      (question) => question.id
    )
  );

  logQuestion(
    "Pregunta base seleccionada",
    unansweredBaseQuestion
  );

    return unansweredBaseQuestion;
  }

  // ==========================================================
  // 2. EXPLORACIÓN
  // ==========================================================

  const unansweredExplorationQuestions =
  EXPLORATION_QUESTIONS.filter(
    (question) =>
      !state.answeredQuestionIds.includes(question.id)
  );

if (unansweredExplorationQuestions.length > 0) {

  engineSection("EXPLORACIÓN");

  engineLog(
    "Preguntas de exploración disponibles",
    {
      total:
        unansweredExplorationQuestions.length,
    }
  );

  logCandidates(
    unansweredExplorationQuestions
  );


  const adaptiveQuestion =
    selectBestQuestion(
      state,
      unansweredExplorationQuestions
    );


  logQuestion(
    "Resultado de selección adaptativa",
    adaptiveQuestion
  );


  if (adaptiveQuestion) {

    engineLog(
      "✅ Exploración: pregunta seleccionada por motor adaptativo"
    );

    return adaptiveQuestion;
  }


  const fallback =
    unansweredExplorationQuestions[0];

  logFallback(
    "Exploración: selectBestQuestion devolvió null",
    fallback
  );

  return fallback;
}

  // ==========================================================
  // 3. CONTRASTE
  // ==========================================================

  const unansweredContrastQuestions =
    CONTRAST_QUESTIONS.filter(
      (question) =>
        !state.answeredQuestionIds.includes(question.id)
    );

  if (unansweredContrastQuestions.length > 0) {

  engineSection("CONTRASTE");

  engineLog(
    "Preguntas de contraste disponibles",
    {
      total:
        unansweredContrastQuestions.length,
    }
  );

  logCandidates(
    unansweredContrastQuestions
  );


  const adaptiveQuestion =
    selectBestQuestion(
      state,
      unansweredContrastQuestions
    );


  logQuestion(
    "Resultado de selección adaptativa",
    adaptiveQuestion
  );


  if (adaptiveQuestion) {

    engineLog(
      "✅ Contraste: pregunta seleccionada por motor adaptativo"
    );

    return adaptiveQuestion;
  }


  const fallback =
    unansweredContrastQuestions[0];

  logFallback(
    "Contraste: selectBestQuestion devolvió null",
    fallback
  );

  return fallback;
}

  // ==========================================================
  // 4. CONFIRMACIÓN
  // ==========================================================

  const unansweredConfirmationQuestions =
    CONFIRMATION_QUESTIONS.filter(
      (question) =>
        !state.answeredQuestionIds.includes(question.id)
    );

  if (unansweredConfirmationQuestions.length > 0) {

  engineSection("CONFIRMACIÓN");

  engineLog(
    "Preguntas de confirmación disponibles",
    {
      total:
        unansweredConfirmationQuestions.length,
    }
  );

  logCandidates(
    unansweredConfirmationQuestions
  );


  const adaptiveQuestion =
    selectBestQuestion(
      state,
      unansweredConfirmationQuestions
    );


  logQuestion(
    "Resultado de selección adaptativa",
    adaptiveQuestion
  );


  if (adaptiveQuestion) {

    engineLog(
      "✅ Confirmación: pregunta seleccionada por motor adaptativo"
    );

    return adaptiveQuestion;
  }


  const fallback =
    unansweredConfirmationQuestions[0];

  logFallback(
    "Confirmación: selectBestQuestion devolvió null",
    fallback
  );

  return fallback;
}

  // ==========================================================
  // 5. DESCARTE
  // ==========================================================

  const unansweredDiscardQuestions =
    DISCARD_QUESTIONS.filter(
      (question) =>
        !state.answeredQuestionIds.includes(question.id)
    );

  if (unansweredDiscardQuestions.length > 0) {

  engineSection("DESCARTE");

  engineLog(
    "Preguntas de descarte disponibles",
    {
      total:
        unansweredDiscardQuestions.length,
    }
  );

  logCandidates(
    unansweredDiscardQuestions
  );


  const adaptiveQuestion =
    selectBestQuestion(
      state,
      unansweredDiscardQuestions
    );


  logQuestion(
    "Resultado de selección adaptativa",
    adaptiveQuestion
  );


  if (adaptiveQuestion) {

    engineLog(
      "✅ Descarte: pregunta seleccionada por motor adaptativo"
    );

    return adaptiveQuestion;
  }


  const fallback =
    unansweredDiscardQuestions[0];

  logFallback(
    "Descarte: selectBestQuestion devolvió null",
    fallback
  );

  return fallback;
}

  // ==========================================================
  // 6. FIN
  // ==========================================================

  engineLog(
  "🏁 No quedan preguntas disponibles. Motor finalizado."
);

return null;
}

// ============================================================
// RESULTADO DE UN PASO
// ============================================================

export interface EngineStepResult {

  profile: ProfileState;

  nextQuestion: Question | null;

  finished: boolean;

  results?: ReturnType<typeof calculateResults>;
}


// ============================================================
// PROCESAR RESPUESTA
// ============================================================

export function submitAnswer(
  state: ProfileState,
  question: Question,
  value: string | string[] | number
): EngineStepResult {

  // ==========================================================
  // 1. CLONAR EL ESTADO
  // ==========================================================

  let nextProfile = structuredClone(state);


  // ==========================================================
  // 2. OBTENER ÍNDICES DE RESPUESTA
  // ==========================================================

  let answerIndexes: number[] = [];


  // ----------------------------------------------------------
  // MULTIPLE CHOICE
  // ----------------------------------------------------------

  if (
    typeof value === "string" &&
    question.options
  ) {

    const index =
      question.options.indexOf(value);

    if (index >= 0) {
      answerIndexes = [index];
    }
  }


  // ----------------------------------------------------------
  // MULTI SELECT
  // ----------------------------------------------------------

  else if (
    Array.isArray(value) &&
    question.options
  ) {

    answerIndexes =
      value
        .map(
          (selectedOption) =>
            question.options!.indexOf(
              selectedOption
            )
        )
        .filter(
          (index) => index >= 0
        );
  }


  // ----------------------------------------------------------
  // SLIDER
  // ----------------------------------------------------------

  else if (
    typeof value === "number"
  ) {

    answerIndexes = [value];
  }


  // ==========================================================
  // 3. VALIDAR RESPUESTA
  // ==========================================================

  if (answerIndexes.length === 0) {

    return {
      profile: state,
      nextQuestion: question,
      finished: false,
    };
  }


  // ==========================================================
  // 4. PROCESAR EVIDENCIA
  // ==========================================================

  /*
   * Las preguntas normales producen una única evidencia.
   *
   * Las preguntas multi-select producen una evidencia
   * por cada opción seleccionada.
   */

  for (const answerIndex of answerIndexes) {

    nextProfile =
      processAnswer(
        state,
        question.id,
        answerIndex,
        value,
        question
        );
  }


  // ==========================================================
  // 5. CREAR ANSWER
  // ==========================================================

  const answer: Answer = {

    questionId: question.id,

    value,

    signals: [],

    timestamp: Date.now(),
  };


  // ==========================================================
  // 6. GUARDAR ANSWER
  // ==========================================================

  const existingAnswerIndex =
    nextProfile.answers.findIndex(
      (item) =>
        item.questionId === answer.questionId
    );


  if (existingAnswerIndex >= 0) {

    nextProfile.answers[
      existingAnswerIndex
    ] = answer;

  } else {

    nextProfile.answers.push(
      answer
    );
  }


  // ==========================================================
  // 7. MARCAR PREGUNTA COMO RESPONDIDA
  // ==========================================================

  if (
    !nextProfile.answeredQuestionIds.includes(
      question.id
    )
  ) {

    nextProfile.answeredQuestionIds.push(
      question.id
    );
  }


  // ==========================================================
  // 8. ACTUALIZAR CONTADOR
  // ==========================================================

  nextProfile.questionCount =
    nextProfile.answers.length;


  // ==========================================================
  // 9. DETERMINAR TERMINACIÓN
  // ==========================================================

  const termination =
    evaluateTermination(
      nextProfile
    );


  if (
    termination.shouldTerminate
  ) {

    const results =
      calculateResults(
        nextProfile
      );

    return {

      profile: nextProfile,

      nextQuestion: null,

      finished: true,

      results,
    };
  }


  // ==========================================================
  // 10. OBTENER SIGUIENTE PREGUNTA
  // ==========================================================

  const nextQuestion =
    getNextQuestion(
      nextProfile
    );


  // ==========================================================
  // 11. NO QUEDAN PREGUNTAS
  // ==========================================================

  if (!nextQuestion) {

    const results =
      calculateResults(
        nextProfile
      );

    return {

      profile: nextProfile,

      nextQuestion: null,

      finished: true,

      results,
    };
  }


  // ==========================================================
  // 12. ACTUALIZAR FASE
  // ==========================================================

  nextProfile.phase =
    nextQuestion.phase;


  // ==========================================================
  // 13. CONTINUAR
  // ==========================================================

  return {

    profile: nextProfile,

    nextQuestion,

    finished: false,
  };
}