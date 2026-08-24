import {
  ProfileState,
  Evidence,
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