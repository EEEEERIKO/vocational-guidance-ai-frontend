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

import { processAnswer } from "@/vocational/interpretations/interpretations";


import { evaluateTermination } from "@/vocational/engine/termination";

import { calculateResults } from "@/vocational/engine/scoring";

import {
  engineSection,
  engineLog,
  logCandidates,
  logQuestion,
  logFallback,
} from "./debug";

import {
  selectBestQuestion,
  shouldEndExploration,
  shouldEndBase
} from "@/vocational/engine/adaptative";
import { selectBestContrastDuel } from "@/vocational/engine/contrastValue";
import { evaluateConfirmation, selectBestConfirmationQuestion, MIN_CONFIRMATION_QUESTIONS, MAX_CONFIRMATION_QUESTIONS } from "@/vocational/engine/confirmationValue";
import { evaluateDiscard, selectBestDiscardQuestion, shouldEnterDiscard } from "@/vocational/engine/discardValue";
import { getRankingSnapshot } from "@/vocational/engine/rankingStability";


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

function ensureUnansweredQuestion(
  state: ProfileState,
  question: Question | null
): Question | null {
  if (question && state.answeredQuestionIds.includes(question.id)) {
    console.error("🚨 INVARIANTE VIOLADA — PREGUNTA YA RESPONDIDA", {
      questionId: question.id,
      phase: question.phase,
    });
    return null;
  }
  return question;
}

const PHASE_ORDER: Question["phase"][] = [
  "Perfil inicial",
  "Exploración",
  "Contraste",
  "Confirmación",
  "Descarte",
];

function advancePhase(
  current: ProfileState["phase"],
  next: Question["phase"]
): ProfileState["phase"] {
  const currentIndex = PHASE_ORDER.indexOf(current as Question["phase"]);
  const nextIndex = PHASE_ORDER.indexOf(next);
  if (currentIndex >= 0 && nextIndex >= 0 && nextIndex < currentIndex) {
    console.error("🚨 INVARIANTE VIOLADA — RETROCESO DE FASE", {
      currentPhase: current,
      requestedPhase: next,
    });
    return current;
  }
  return next;
}

function synchronizePhaseForQuestion(
  state: ProfileState,
  question: Question
): ProfileState | null {
  if (state.phase === question.phase) return state;

  const stateIndex = PHASE_ORDER.indexOf(state.phase as Question["phase"]);
  const questionIndex = PHASE_ORDER.indexOf(question.phase);
  console.error("🚨 INVARIANTE DE FASE — PERFIL Y PREGUNTA NO COINCIDEN", {
    questionId: question.id,
    profilePhase: state.phase,
    selectedPhase: question.phase,
  });

  // Una pregunta emitida por el selector puede pertenecer a la fase siguiente,
  // pero nunca a una fase previa. Reparar únicamente esta transición válida
  // evita que una sesión persistida etiquete evidencia de forma incorrecta.
  if (stateIndex < 0 || questionIndex < stateIndex) return null;
  return { ...state, phase: question.phase };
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
// AUDITORÍA DE PREGUNTAS RESPONDIDAS
// ==========================================================

console.log(
  "🧪 AUDITORÍA — PREGUNTAS RESPONDIDAS"
);

console.log(
  "Total respondidas:",
  state.answeredQuestionIds.length
);

console.log(
  "IDs respondidas:",
  state.answeredQuestionIds
);

console.log(
  "IDs BASE:",
  BASE_QUESTIONS.map(
    question => question.id
  )
);

const remainingBaseQuestions =
  BASE_QUESTIONS.filter(
    question =>
      !state.answeredQuestionIds.includes(
        question.id
      )
  );

console.log(
  "📋 BASE RESTANTE:",
  remainingBaseQuestions.map(
    question => question.id
  )
);

console.log(
  "📊 BASE:",
  {
    total: BASE_QUESTIONS.length,
    respondidas:
      BASE_QUESTIONS.filter(
        question =>
          state.answeredQuestionIds.includes(
            question.id
          )
      ).length,
    restantes:
      remainingBaseQuestions.length,
  }
);

  // ==========================================================
  // 1. PERFIL INICIAL — DECISIÓN ADAPTATIVA
  // ==========================================================

  if (state.phase === "Perfil inicial") {

  const unansweredBaseQuestions =
    BASE_QUESTIONS.filter(
      question =>
        !state.answeredQuestionIds.includes(question.id)
    );

  const baseAnsweredCount =
    BASE_QUESTIONS.length -
    unansweredBaseQuestions.length;

  console.log(
    "🧠 DECISIÓN PERFIL INICIAL",
    {
      respondidas: baseAnsweredCount,
      restantes: unansweredBaseQuestions.length
    }
  );

  // BASE no es adaptativa: sus nueve preguntas son obligatorias.
  // La selección adaptativa comienza únicamente cuando no queda
  // ninguna pregunta base pendiente.
  if (unansweredBaseQuestions.length > 0) {
    const nextBaseQuestion = selectBestQuestion(
      state,
      unansweredBaseQuestions
    );
    if (nextBaseQuestion) {
      logQuestion("Pregunta base obligatoria", nextBaseQuestion);
      return ensureUnansweredQuestion(state, nextBaseQuestion);
    }
  }

  // Mínimo de evidencia antes de poder abandonar BASE
  const MIN_BASE_QUESTIONS = 3;

  if (
    baseAnsweredCount < MIN_BASE_QUESTIONS &&
    unansweredBaseQuestions.length > 0
  ) {

    const nextBaseQuestion =
      selectBestQuestion(
        state,
        unansweredBaseQuestions
      );

    if (nextBaseQuestion) {
      logQuestion(
        "Pregunta base seleccionada",
        nextBaseQuestion
      );

      return ensureUnansweredQuestion(state, nextBaseQuestion);
    }
  }

  // A partir del mínimo, decidir si ya podemos
  // pasar a Exploración.
  const baseFinished =
    shouldEndBase(state);

  console.log(
    "🧠 ¿TERMINAR PERFIL INICIAL?",
    baseFinished
  );

  if (!baseFinished && unansweredBaseQuestions.length > 0) {

    const nextBaseQuestion =
      selectBestQuestion(
        state,
        unansweredBaseQuestions
      );

    if (nextBaseQuestion) {
      logQuestion(
        "Pregunta base adaptativa",
        nextBaseQuestion
      );

      return ensureUnansweredQuestion(state, nextBaseQuestion);
    }
  }

  console.log(
    "✅ Perfil inicial terminado adaptativamente."
  );
  }

  // ==========================================================
// 2. EXPLORACIÓN
// ==========================================================

if (state.phase === "Perfil inicial" || state.phase === "Exploración") {
  console.log("➡️ FASE EXPLORACIÓN");
}


// ----------------------------------------------------------
// PREGUNTAS DE EXPLORACIÓN TODAVÍA DISPONIBLES
// ----------------------------------------------------------

const unansweredExplorationQuestions =
  EXPLORATION_QUESTIONS.filter(
    question =>
      !state.answeredQuestionIds.includes(
        question.id
      )
  );


const explorationAnsweredCount =
  EXPLORATION_QUESTIONS.length -
  unansweredExplorationQuestions.length;


console.log(
  "📊 ESTADO DE EXPLORACIÓN",
  {
    respondidas:
      explorationAnsweredCount,

    total:
      EXPLORATION_QUESTIONS.length,

    restantes:
      unansweredExplorationQuestions.length,
  }
);


// ----------------------------------------------------------
// SI TODAVÍA QUEDAN PREGUNTAS
// ----------------------------------------------------------

if (
  (state.phase === "Perfil inicial" || state.phase === "Exploración") &&
  unansweredExplorationQuestions.length > 0
) {

  engineSection(
    "EXPLORACIÓN ADAPTATIVA"
  );


  // --------------------------------------------------------
  // DECIDIR SI YA TENEMOS SUFICIENTE INFORMACIÓN
  // --------------------------------------------------------

  const explorationFinished =
    shouldEndExploration(
      state
    );


  console.log(
    "🧠 ¿TERMINAR EXPLORACIÓN?",
    explorationFinished
  );


  // --------------------------------------------------------
  // SI YA TENEMOS SUFICIENTE EVIDENCIA
  // NO HACEMOS OTRA PREGUNTA
  // --------------------------------------------------------

  if (
    explorationFinished
  ) {

    console.log(
      "🛑 Exploración terminada adaptativamente."
    );

    console.log(
      "➡️ Pasando a CONTRASTE..."
    );

    // MUY IMPORTANTE:
    // NO hacer return aquí.
    //
    // Al no retornar, la ejecución continúa
    // hacia el bloque de CONTRASTE que está debajo.
  }

  // --------------------------------------------------------
  // SI TODAVÍA NECESITAMOS EVIDENCIA
  // SELECCIONAR LA MEJOR PREGUNTA
  // --------------------------------------------------------

  else {

    engineLog(
      "🔎 Exploración necesita más evidencia",
      {
        respondidas:
          explorationAnsweredCount,

        restantes:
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
      "Pregunta adaptativa de exploración",
      adaptiveQuestion
    );


    if (
      adaptiveQuestion
    ) {

      console.log(
        "✅ Exploración: nueva pregunta adaptativa",
        {
          id:
            adaptiveQuestion.id,

          dimension:
            adaptiveQuestion.dimension,

          phase:
            adaptiveQuestion.phase,
        }
      );


      return ensureUnansweredQuestion(state, adaptiveQuestion);
    }


    // ------------------------------------------------------
    // SI NO EXISTE UNA PREGUNTA VÁLIDA
    // NO FORZAR UNA PREGUNTA RANDOM
    // ------------------------------------------------------

    console.warn(
      "⚠️ Exploración: selectBestQuestion devolvió null."
    );

    console.log(
      "➡️ Pasando a CONTRASTE..."
    );

    // No hacemos fallback aquí.
    // Continuamos hacia CONTRASTE.
  }
}

  // ==========================================================
  // 3. CONTRASTE
  // ==========================================================
  console.log("➡️ FASE CONTRASTE");


  const contrastDuel =
    state.phase === "Confirmación" || state.phase === "Descarte"
      ? null
      : selectBestContrastDuel(state);

  if (contrastDuel && contrastDuel.duelValue >= 0.30) {

  engineSection("CONTRASTE");

  engineLog(
    "Preguntas de contraste disponibles",
    {
        total: CONTRAST_QUESTIONS.length,
        bestDuel: `${contrastDuel.areaA} vs ${contrastDuel.areaB}`,
        duelValue: Number(contrastDuel.duelValue.toFixed(3)),
    }
  );

  logCandidates(
    [contrastDuel.question]
  );


  const adaptiveQuestion = contrastDuel.question;


  logQuestion(
    "Resultado de selección adaptativa",
    adaptiveQuestion
  );
  console.log({
  exploracionRespondidas:
    EXPLORATION_QUESTIONS.length -
    unansweredExplorationQuestions.length,

  exploracionTotales:
    EXPLORATION_QUESTIONS.length,
});


  if (adaptiveQuestion) {

    engineLog(
      "✅ Contraste: pregunta seleccionada por motor adaptativo"
    );

    return ensureUnansweredQuestion(state, adaptiveQuestion);
  }
  


  console.log("🛑 Contraste terminado: no queda duelo informativo.");
}

  // ==========================================================
  // 4. CONFIRMACIÓN
  // ==========================================================

  console.log("➡️ FASE CONFIRMACIÓN");


  const unansweredConfirmationQuestions =
    CONFIRMATION_QUESTIONS.filter(
      (question) =>
        !state.answeredQuestionIds.includes(question.id)
    );

  if (state.phase !== "Descarte" && unansweredConfirmationQuestions.length > 0) {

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
    selectBestConfirmationQuestion(state);


  logQuestion(
    "Resultado de selección adaptativa",
    adaptiveQuestion
  );

  console.log({
  exploracionRespondidas:
    EXPLORATION_QUESTIONS.length -
    unansweredExplorationQuestions.length,

  exploracionTotales:
    EXPLORATION_QUESTIONS.length,
});


  if (adaptiveQuestion) {

    engineLog(
      "✅ Confirmación: pregunta seleccionada por motor adaptativo"
    );

    return ensureUnansweredQuestion(state, adaptiveQuestion);
  }
  


  const fallback =
    unansweredConfirmationQuestions[0];

  logFallback(
    "Confirmación: selectBestQuestion devolvió null",
    fallback
  );

  return ensureUnansweredQuestion(state, fallback);
}

  // ==========================================================
  // 5. DESCARTE
  // ==========================================================

  console.log("➡️ FASE DESCARTE");

  if (state.phase !== "Descarte" && !shouldEnterDiscard(state)) {
    console.log("🛑 Descarte omitido: no existe ambigüedad relevante.");
    return null;
  }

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

  console.log({
  exploracionRespondidas:
    EXPLORATION_QUESTIONS.length -
    unansweredExplorationQuestions.length,

  exploracionTotales:
    EXPLORATION_QUESTIONS.length,
});


  const adaptiveQuestion = selectBestDiscardQuestion(state);


  logQuestion(
    "Resultado de selección adaptativa",
    adaptiveQuestion
  );


  if (adaptiveQuestion) {

    engineLog(
      "✅ Descarte: pregunta seleccionada por motor adaptativo"
    );

    return ensureUnansweredQuestion(state, adaptiveQuestion);
  }


  console.log("🛑 Descarte terminado: no queda pregunta informativa.");
  return null;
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

  const phaseSynchronizedState = synchronizePhaseForQuestion(state, question);
  if (!phaseSynchronizedState) {
    return { profile: state, nextQuestion: question, finished: false };
  }

  let nextProfile = structuredClone(phaseSynchronizedState);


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

  nextProfile =
  processAnswer(
    nextProfile,
    question.id,
    answerIndexes[0] ?? 0,
    value,
    question
  );


  // ==========================================================
  // 5. CREAR ANSWER
  // ==========================================================

  const answer: Answer = {

    questionId: question.id,

    value,

    signals: nextProfile.evidence
      .filter(evidence => evidence.questionId === question.id)
      .map(evidence => evidence.signalId),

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

  nextProfile.rankingHistory = [
    ...(nextProfile.rankingHistory ?? []),
    getRankingSnapshot(nextProfile, question),
  ];

  if (question.phase === "Contraste") {
    console.log("⚔️ CONTRASTE — DUELO RESPONDIDO", {
      questionId: question.id,
      areaA: question.contrastAreas?.[0],
      areaB: question.contrastAreas?.[1],
      selectedOption: value,
      totalAnsweredContrast: nextProfile.answeredQuestionIds.filter(id => id.includes("__duel_")).length,
    });
  }

    


   // ==========================================================
// 10. DECISIÓN DE TERMINACIÓN
// ==========================================================

if (nextProfile.phase === "Exploración") {

  const termination =
    evaluateTermination(nextProfile);

  console.log(
    "🎯 DECISIÓN DE EXPLORACIÓN:",
    termination
  );

  // --------------------------------------------------------
  // EXPLORACIÓN TERMINADA
  // --------------------------------------------------------

  if (termination.shouldTerminate) {

    console.log(
      "✅ EXPLORACIÓN TERMINADA",
      {
        reason: termination.reason,
        level: termination.level,
        winner: termination.winner,
        confidence: termination.winnerConfidence,
        coverage: termination.supportedDimensions,
        uncertainDimensions:
          termination.uncertainDimensions,
      }
    );

    // Buscar la siguiente pregunta.
    // getNextQuestion() debe encargarse de pasar
    // a Contraste/Confirmación/etc.
    const nextQuestion =
      getNextQuestion(nextProfile);

    if (nextQuestion) {

      nextProfile.phase = advancePhase(nextProfile.phase, nextQuestion.phase);

      return {
        profile: nextProfile,
        nextQuestion,
        finished: false,
      };
    }

    // No quedan preguntas
    const results =
      calculateResults(nextProfile);

    return {
      profile: nextProfile,
      nextQuestion: null,
      finished: true,
      results,
    };
  }
}

// ==========================================================
// 10.1 DECISIÓN DE CONFIRMACIÓN
// ==========================================================

if (question.phase === "Confirmación") {
  const confirmation = evaluateConfirmation(nextProfile);
  console.log("🔎 CONFIRMATION EVIDENCE", {
    questionId: question.id,
    winner: confirmation.winner,
    runnerUp: confirmation.runnerUp,
    confirmationSupport: Number(confirmation.confirmationSupport.toFixed(3)),
    confirmationConflict: Number(confirmation.confirmationConflict.toFixed(3)),
    confirmationIndependence: Number(confirmation.confirmationIndependence.toFixed(3)),
    confirmationDiscrimination: Number(confirmation.confirmationDiscrimination.toFixed(3)),
    responseSurprise: Number(confirmation.responseSurprise.toFixed(3)),
    rankingStability: Number(confirmation.rankingStability.toFixed(3)),
    confirmationConfidence: Number(confirmation.confirmationConfidence.toFixed(3)),
    confirmationConsistency: Number(confirmation.confirmationConsistency.toFixed(3)),
    bestRemainingExpectedImpact: Number((confirmation.bestRemainingExpectedImpact ?? 0).toFixed(3)),
    questionsAnswered: confirmation.questionsAnswered,
  });
  console.log("🛑 CONFIRMATION TERMINATION", {
    questionsAnswered: confirmation.questionsAnswered,
    minimum: MIN_CONFIRMATION_QUESTIONS,
    maximum: MAX_CONFIRMATION_QUESTIONS,
    confidenceEnough: confirmation.confirmationConfidence >= 0.65,
    discriminationEnough: confirmation.confirmationDiscrimination >= 0.25,
    consistencyEnough: confirmation.confirmationConsistency >= 0.7,
    independence: Number(confirmation.confirmationIndependence.toFixed(3)),
    winnerScore: confirmation.winner ? Number((nextProfile.areas[confirmation.winner]?.score ?? 0).toFixed(3)) : null,
    runnerUpScore: confirmation.runnerUp ? Number((nextProfile.areas[confirmation.runnerUp]?.score ?? 0).toFixed(3)) : null,
    winnerMargin: confirmation.winner && confirmation.runnerUp
      ? Number(((nextProfile.areas[confirmation.winner].score - nextProfile.areas[confirmation.runnerUp].score) / Math.max(Math.abs(nextProfile.areas[confirmation.winner].score), 1)).toFixed(3))
      : null,
    areaConfidence: confirmation.winner ? Number((nextProfile.areas[confirmation.winner]?.confidence ?? 0).toFixed(3)) : null,
    winnerStable: confirmation.winner === Object.values(nextProfile.areas).sort((left, right) => right.score - left.score)[0]?.area,
    supportDominatesConflict: confirmation.confirmationSupport > confirmation.confirmationConflict,
    expectedValueOfContinuing: Number((confirmation.bestRemainingExpectedImpact ?? 0).toFixed(3)),
    status: confirmation.status,
    shouldTerminate: confirmation.shouldTerminate,
    reason: confirmation.reason,
  });

  if (confirmation.shouldReopenContrast) {
    nextProfile.confirmationReopenCount = (nextProfile.confirmationReopenCount ?? 0) + 1;
    nextProfile.phase = "Contraste";
    const nextQuestion = getNextQuestion(nextProfile);
    if (nextQuestion) {
      return { profile: nextProfile, nextQuestion, finished: false };
    }
  }

  if (confirmation.shouldTerminate) {
    if (!confirmation.status || confirmation.status === "confirmed" || !shouldEnterDiscard(nextProfile)) {
      const results = calculateResults(nextProfile);
      return { profile: nextProfile, nextQuestion: null, finished: true, results };
    }
    nextProfile.phase = "Descarte";
    nextProfile.discardStatus = "active";
    const nextQuestion = getNextQuestion(nextProfile);
    if (nextQuestion) return { profile: nextProfile, nextQuestion, finished: false };
    const results = calculateResults(nextProfile);
    return { profile: nextProfile, nextQuestion: null, finished: true, results };
  }
}

if (question.phase === "Descarte") {
  const discard = evaluateDiscard(nextProfile);
  nextProfile.discardStatus = discard.status;
  nextProfile.eliminatedCandidates = discard.candidates
    .filter(candidate => !candidate.competitive)
    .map(candidate => candidate.area);
  console.log("🗑️ DISCARD RESPONSE", {
    questionId: question.id,
    selectedOption: value,
    rankingAfter: discard.candidates.map(candidate => ({ area: candidate.area, score: candidate.score })),
    eliminatedCandidates: discard.candidates.filter(candidate => !candidate.competitive).map(candidate => candidate.area),
    remainingAmbiguity: discard.ambiguity,
  });
  if (discard.shouldTerminate) {
    const results = calculateResults(nextProfile);
    return { profile: nextProfile, nextQuestion: null, finished: true, results };
  }
  const nextQuestion = getNextQuestion(nextProfile);
  if (nextQuestion) return { profile: nextProfile, nextQuestion, finished: false };
  const results = calculateResults(nextProfile);
  return { profile: nextProfile, nextQuestion: null, finished: true, results };
}


// ==========================================================
// 11. CONTINUAR CON LA SIGUIENTE PREGUNTA
// ==========================================================

const nextQuestion =
  getNextQuestion(nextProfile);

console.log(
  "🚦 SIGUIENTE PREGUNTA:",
  {
    id: nextQuestion?.id ?? null,
    phase: nextQuestion?.phase ?? null,
  }
);

if (nextQuestion) {

  nextProfile.phase = advancePhase(nextProfile.phase, nextQuestion.phase);

  return {
    profile: nextProfile,
    nextQuestion,
    finished: false,
  };
}


// ==========================================================
// 12. NO QUEDAN PREGUNTAS
// ==========================================================

const termination =
  evaluateTermination(nextProfile);

console.log(
  "🏁 EVALUACIÓN FINAL:",
  termination
);

const results =
  calculateResults(nextProfile);

return {
  profile: nextProfile,
  nextQuestion: null,
  finished: true,
  results,
};

}
