import {
  ProfileState,
  Evidence,
  QuestionPhase,
  SignalId,
  VocationalArea,
} from "../types";

import { SIGNALS } from "../signals";


// ============================================================
// AGREGAR EVIDENCIA
// ============================================================

export function addSignalEvidence(
  state: ProfileState,
  questionId: string,
  answerValue: string | string[] | number,
  signalId: string,
  direction: "positive" | "negative" | "neutral",
  strength: number
): ProfileState {

  const nextState = structuredClone(state);

  const signal = SIGNALS.find(
    (item) => item.id === signalId
  );

  if (!signal) {
    return nextState;
  }

  const phase: QuestionPhase = questionId.startsWith("exploration_")
    ? "Exploración"
    : questionId.startsWith("contrast_")
      ? "Contraste"
      : questionId.startsWith("confirmation_")
        ? "Confirmación"
        : questionId.startsWith("discard_")
          ? "Descarte"
          : "Perfil inicial";


  // ----------------------------------------------------------
  // CREAR UNA EVIDENCIA POR CADA ÁREA AFECTADA
  // ----------------------------------------------------------

  for (const [areaId, weight] of Object.entries(
    signal.areaEffects ?? {}
  )) {

    if (weight === undefined) {
      continue;
    }

    const evidence: Evidence = {

      questionId,

      phase,

      answerValue,

      signalId:
        signalId as SignalId,

      dimension:
        signal.dimension,

      area:
        areaId as VocationalArea,

      direction,

      strength:
        strength * weight,
    };


    nextState.evidence.push(
      evidence
    );
  }


  return nextState;
}
