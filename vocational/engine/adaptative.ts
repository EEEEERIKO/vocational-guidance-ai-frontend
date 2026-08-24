import {
  ProfileState,
  Question,
  Dimension,
  VocationalArea,
} from "../types";


// ============================================================
// CONFIGURACIÓN
// ============================================================

const CONFIDENCE_THRESHOLD = 0.65;

const COMPETITION_THRESHOLD = 0.15;


// ============================================================
// DETECTAR DIMENSIONES CON INCERTIDUMBRE
// ============================================================

export function getUncertainDimensions(
  state: ProfileState
): Dimension[] {

  return (
    Object.entries(state.dimensions)
      .filter(
        ([, dimension]) =>
          dimension.confidence <
          CONFIDENCE_THRESHOLD
      )
      .map(
        ([dimension]) =>
          dimension as Dimension
      )
  );
}


// ============================================================
// DETECTAR ÁREAS CON INCERTIDUMBRE
// ============================================================

export function getUncertainAreas(
  state: ProfileState
): VocationalArea[] {

  return (
    Object.entries(state.areas)
      .filter(
        ([, area]) =>
          area.confidence <
          CONFIDENCE_THRESHOLD
      )
      .map(
        ([area]) =>
          area as VocationalArea
      )
  );
}


// ============================================================
// DETECTAR ÁREAS COMPETIDORAS
// ============================================================

export function getCompetingAreas(
  state: ProfileState
): VocationalArea[] {

  const areas = Object.entries(
    state.areas
  ) as [
    VocationalArea,
    typeof state.areas[VocationalArea]
  ][];

  if (areas.length < 2) {
    return [];
  }

  // Ordenar de mayor a menor score
  areas.sort(
    ([, a], [, b]) =>
      b.score - a.score
  );

  const [first, second] =
    areas;

  const difference =
    Math.abs(
      first[1].score -
      second[1].score
    );

  if (
    difference <=
    COMPETITION_THRESHOLD
  ) {
    return [
      first[0],
      second[0],
    ];
  }

  return [];
}


// ============================================================
// CALCULAR NECESIDAD DE INFORMACIÓN
// ============================================================

export function calculateInformationNeed(
  state: ProfileState
): {
  dimensions: Dimension[];
  areas: VocationalArea[];
  competingAreas: VocationalArea[];
} {

  return {
    dimensions:
      getUncertainDimensions(state),

    areas:
      getUncertainAreas(state),

    competingAreas:
      getCompetingAreas(state),
  };
}


// ============================================================
// VALOR DE UNA PREGUNTA
// ============================================================

export function calculateQuestionValue(
  question: Question,
  state: ProfileState
): number {

  let value = 0;

  // ----------------------------------------------------------
  // 1. DIMENSIÓN QUE NECESITA INFORMACIÓN
  // ----------------------------------------------------------

  const uncertainDimensions =
    getUncertainDimensions(state);

  // Si la pregunta tiene dimensión explícita
  // y esa dimensión está poco determinada.
  if (
  "dimension" in question &&
  question.dimension
) {
  const questionDimension =
    question.dimension as Dimension;

  if (
    uncertainDimensions.includes(
      questionDimension
    )
  ) {
    value += 3;
  }
}

  // ----------------------------------------------------------
  // 2. PREGUNTA NO RESPONDIDA
  // ----------------------------------------------------------

  if (
    !state.answeredQuestionIds.includes(
      question.id
    )
  ) {
    value += 2;
  }

  // ----------------------------------------------------------
  // 3. FASE
  // ----------------------------------------------------------

  if (
    question.phase === state.phase
  ) {
    value += 1;
  }

  return value;
}


// ============================================================
// SELECCIONAR MEJOR PREGUNTA
// ============================================================

export function selectBestQuestion(
  state: ProfileState,
  questions: Question[]
): Question | null {

  const availableQuestions =
    questions.filter(
      question =>
        !state.answeredQuestionIds.includes(
          question.id
        )
    );

  if (
    availableQuestions.length === 0
  ) {
    return null;
  }


  // ----------------------------------------------------------
  // CALCULAR VALOR
  // ----------------------------------------------------------

  const rankedQuestions =
    availableQuestions
      .map(
        question => ({
          question,

          value:
            calculateQuestionValue(
              question,
              state
            ),
        })
      )
      .sort(
        (a, b) =>
          b.value - a.value
      );


  // ----------------------------------------------------------
  // DEVOLVER MEJOR PREGUNTA
  // ----------------------------------------------------------

  return rankedQuestions[0].question;
}