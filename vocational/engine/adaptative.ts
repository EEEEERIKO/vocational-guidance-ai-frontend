import {
  Dimension,
  ProfileState,
  Question,
  
} from "../types";

import {
  SIGNALS,
} from "../signals";

import {
  ANSWER_INTERPRETATIONS,
} from "../interpretations/interpretations";

import {
  EXPLORATION_INTERPRETATIONS,
  ExplorationAnswerInterpretation,
} from "../interpretations/interpretation_exploration";


type VocationalArea = keyof ProfileState["areas"];

interface ExplorationOptionScore {
  index: number;
  option: string;
  score: number;
  relevance: number;
  discrimination: number;
  uncertainty: number;
  redundancy: number;
}

function adaptExplorationQuestion(
  question: Question,
  state: ProfileState,
  optionCount = 4
): Question {

  if (
    question.phase !== "Exploración" ||
    !question.adaptive
  ) {
    return question;
  }

  const options =
    selectExplorationOptions(
      question,
      state,
      optionCount
    );

  console.log(
    "🎛️ OPCIONES ADAPTADAS"
  );

  console.table(
    options.map(
      (option, index) => ({
        position: index + 1,
        option
      })
    )
  );

  return {
    ...question,
    options
  };
}



// ============================================================
// DIMENSIONES INCIERTAS
// ============================================================

export function getUncertainDimensions(
  state: ProfileState
): Dimension[] {

  return (
    Object.entries(
      state.dimensions
    ) as [
      Dimension,
      ProfileState["dimensions"][Dimension]
    ][]
  )
    .filter(
      ([, dimensionState]) =>
        dimensionState.confidence < 0.7
    )
    .map(
      ([dimension]) =>
        dimension
    );
}

function getCompetitiveAreas(
  state: ProfileState,
  limit: number = 3
): VocationalArea[] {

  return (Object.values(state.areas) as Array<{
    area: VocationalArea;
    score: number;
    confidence: number;
  }>)
    .sort((a, b) => {
      const scoreA = a.score * (0.5 + a.confidence);
      const scoreB = b.score * (0.5 + b.confidence);

      return scoreB - scoreA;
    })
    .slice(0, limit)
    .map(area => area.area);
}

export function selectBestExplorationDimension(
  state: ProfileState
): Dimension {

  const dimensions = Object.entries(state.dimensions) as Array<[
    Dimension,
    {
      score: number;
      confidence: number;
      evidenceCount: number;
    }
  ]>;

  const ranked = dimensions
    .map(([dimension, data]) => {

      // Cuanto menos determinada esté la dimensión,
      // mayor necesidad de información.
      const uncertainty =
        1 - Math.min(data.confidence, 1);

      // También tenemos en cuenta la cantidad de evidencia.
      const evidenceNeed =
        1 / (1 + data.evidenceCount);

      const value =
        uncertainty * 3 +
        evidenceNeed * 2;

      return {
        dimension,
        value,
        uncertainty,
        evidenceNeed,
      };
    })
    .sort((a, b) => b.value - a.value);

  const best = ranked[0];

  console.log(
    "🎯 DIMENSIÓN DE EXPLORACIÓN SELECCIONADA",
    best
  );

  return best.dimension;
}



function calculateSignalDiscrimination(
  signalId: string,
  competitiveAreas: VocationalArea[]
): number {

  const signal =
    SIGNALS.find(
      item =>
        item.id === signalId
    );

  if (!signal) {
    return 0;
  }

  if (
    competitiveAreas.length < 2
  ) {
    return 0;
  }

  const weights =
    competitiveAreas.map(
      area =>
        signal.areaEffects[area] ?? 0
    );

  const max =
    Math.max(...weights);

  const min =
    Math.min(...weights);

  /**
   * Diferencia entre la mayor
   * y menor influencia.
   */
  return max - min;
}
function calculateQuestionDiscrimination(
  question: Question,
  state: ProfileState
): number {

  const competitiveAreas =
    getCompetitiveAreas(state);

  if (
    competitiveAreas.length < 2
  ) {
    return 0;
  }

  const interpretations =
    ANSWER_INTERPRETATIONS[
      question.id
    ];

  if (!interpretations) {
    return 0;
  }

  const discriminations: number[] = [];

  for (
    const interpretation
    of Object.values(interpretations)
  ) {

    if (
      interpretation.signalIds.length === 0
    ) {
      continue;
    }

    let answerDiscrimination = 0;

    for (
      const signalId
      of interpretation.signalIds
    ) {

      answerDiscrimination +=
        calculateSignalDiscrimination(
          signalId,
          competitiveAreas
        );
    }

    discriminations.push(
      answerDiscrimination
    );
  }

  if (
    discriminations.length === 0
  ) {
    return 0;
  }

  const average =
    discriminations.reduce(
      (sum, value) =>
        sum + value,
      0
    ) / discriminations.length;

  /**
   * Normalizamos aproximadamente
   * a 0–1.
   */
  return Math.min(
    average / 1,
    1
  );
}


function calculateProfileRelevance(
  question: Question,
  state: ProfileState
): number {

  const competitiveAreas =
    getCompetitiveAreas(state);

  if (
    competitiveAreas.length === 0
  ) {
    return 0;
  }

  const interpretations =
    ANSWER_INTERPRETATIONS[
      question.id
    ];

  if (!interpretations) {
    return 0;
  }

  let total = 0;
  let count = 0;

  for (
    const interpretation
    of Object.values(interpretations)
  ) {

    for (
      const signalId
      of interpretation.signalIds
    ) {

      const signal =
        SIGNALS.find(
          item =>
            item.id === signalId
        );

      if (!signal) {
        continue;
      }

      const relevance =
        competitiveAreas.reduce(
          (sum, area) =>
            sum +
            (
              signal.areaEffects[area]
              ?? 0
            ),
          0
        ) /
        competitiveAreas.length;

      total += relevance;
      count++;
    }
  }

  if (count === 0) {
    return 0;
  }

  return Math.min(
    total / count,
    1
  );
}

function getExplorationInterpretations(
  question: Question
): ExplorationAnswerInterpretation[] {

  return (
    EXPLORATION_INTERPRETATIONS[
      question.id
    ] ?? []
  );
}

function calculateRelevance(
  interpretations: ExplorationAnswerInterpretation[],
  competitiveAreas: VocationalArea[]
): number {

  let bestRelevance = 0;

  for (
    const interpretation of interpretations
  ) {

    let relevance = 0;

    for (
      const { area, weight }
      of interpretation.areas
    ) {

      if (
        competitiveAreas.includes(area)
      ) {

        relevance += weight;
      }
    }

    bestRelevance =
      Math.max(
        bestRelevance,
        relevance
      );
  }

  return bestRelevance;
}
// ============================================================
// VALOR DE UNA PREGUNTA
// ============================================================

export function calculateQuestionValue(
  question: Question,
  state: ProfileState
): number {

  // ============================================================
  // 1. YA RESPONDIDA
  // ============================================================

  if (
    state.answeredQuestionIds.includes(question.id)
  ) {
    return -Infinity;
  }


  // ============================================================
  // 2. DIMENSIÓN OBJETIVO
  // ============================================================

  const targetDimension =
    question.dimension ??
    question.targetDimension;


  // ============================================================
  // 3. INCERTIDUMBRE DE DIMENSIÓN
  // ============================================================

  const uncertainDimensions =
    getUncertainDimensions(state);

  const dimensionBonus =
    targetDimension &&
    uncertainDimensions.includes(targetDimension)
      ? 2
      : 0;


  // ============================================================
  // 4. FASE
  // ============================================================

  const phaseBonus =
    question.phase === state.phase
      ? 0.5
      : 0;


  // ============================================================
  // 5. INTERPRETACIONES
  // ============================================================

  const interpretations =
  question.phase === "Exploración"
    ? getExplorationInterpretations(question)
    : [];


  // ============================================================
  // 6. SIN INTERPRETACIÓN
  // ============================================================

  if (interpretations.length === 0) {

    return (
      dimensionBonus +
      1 +
      phaseBonus
    );
  }


  // ============================================================
  // 7. ÁREAS COMPETITIVAS
  // ============================================================

  const competitiveAreas =
    getCompetitiveAreas(state);


  // ============================================================
  // 8. RELEVANCIA
  // ============================================================

  const relevance =
    calculateRelevance(
      interpretations,
      competitiveAreas
    );


  // ============================================================
  // 9. DISCRIMINACIÓN
  // ============================================================

  const discrimination =
    calculateDiscrimination(
      interpretations,
      competitiveAreas
    );


  // ============================================================
  // 10. VALOR FINAL
  // ============================================================

  const unansweredBonus = 1;

  return (
    dimensionBonus +
    unansweredBonus +
    phaseBonus +
    relevance * 2 +
    discrimination * 2
  );
}
function calculateDiscrimination(
  interpretations: ExplorationAnswerInterpretation[],
  competitiveAreas: VocationalArea[]
): number {

  if (
    interpretations.length === 0 ||
    competitiveAreas.length < 2
  ) {
    return 0;
  }

  let bestDiscrimination = 0;

  for (const interpretation of interpretations) {

    const relevantWeights =
      competitiveAreas
        .map((area) => {
          const areaWeight =
            interpretation.areas.find(
              (item) => item.area === area
            )?.weight ?? 0;

          return areaWeight;
        })
        .sort((a, b) => b - a);

    if (relevantWeights.length < 2) {
      continue;
    }

    const strongest =
      relevantWeights[0];

    const secondStrongest =
      relevantWeights[1];

    const discrimination =
      strongest - secondStrongest;

    bestDiscrimination =
      Math.max(
        bestDiscrimination,
        discrimination
      );
  }

  return bestDiscrimination;
}
// ============================================================
// PODER DISCRIMINATIVO
// ============================================================

function calculateDiscriminationPower(
  question: Question,
  state: ProfileState
): number {

  const interpretations =
    ANSWER_INTERPRETATIONS[
      question.id
    ];

  if (!interpretations) {
    return 0;
  }


  // ----------------------------------------------------------
  // ÁREAS CANDIDATAS
  // ----------------------------------------------------------

  const candidateAreas =
    Object.values(state.areas)
      .filter(
        area =>
          area.score > 0
      )
      .sort(
        (a, b) =>
          b.score - a.score
      )
      .slice(0, 4);


  if (
    candidateAreas.length < 2
  ) {
    return 0;
  }


  // ----------------------------------------------------------
  // ANALIZAR RESPUESTAS
  // ----------------------------------------------------------

  let bestDiscrimination = 0;

  for (
    const interpretation
    of Object.values(interpretations)
  ) {

    let answerSpread = 0;

    for (
      const signalId
      of interpretation.signalIds
    ) {

      const signal =
        SIGNALS.find(
          item =>
            item.id === signalId
        );

      if (!signal) {
        continue;
      }


      const weights =
        candidateAreas.map(
          area =>
            signal.areaEffects[
              area.area
            ] ?? 0
        );


      if (
        weights.length < 2
      ) {
        continue;
      }


      const max =
        Math.max(
          ...weights
        );

      const min =
        Math.min(
          ...weights
        );

      answerSpread +=
        max - min;
    }


    bestDiscrimination =
      Math.max(
        bestDiscrimination,
        answerSpread
      );
  }


  return Math.min(
    bestDiscrimination,
    2
  );
}

function scoreExplorationOption(
  question: Question,
  optionIndex: number,
  state: ProfileState,
  selectedOptions: number[] = []
): ExplorationOptionScore {

  const interpretations =
    getExplorationInterpretations(question);

  const interpretation =
    interpretations[optionIndex];

  if (!interpretation) {
    return {
      index: optionIndex,
      option:
        question.options?.[optionIndex] ?? "",
      score: -Infinity,
      relevance: 0,
      discrimination: 0,
      uncertainty: 0,
      redundancy: 0,
    };
  }

  const competitiveAreas =
    getCompetitiveAreas(state, 3);

  let relevance = 0;
  let uncertainty = 0;
  let discrimination = 0;
  let redundancy = 0;


  // ==========================================================
  // 1. RELEVANCIA
  // ==========================================================

  for (
    const areaWeight
    of interpretation.areas
  ) {

    const areaState =
      state.areas[
        areaWeight.area
      ];

    if (!areaState) {
      continue;
    }

    relevance +=
      areaState.score *
      areaWeight.weight;


    // ========================================================
    // 2. INCERTIDUMBRE
    // ========================================================

    uncertainty +=
      (1 - areaState.confidence) *
      areaWeight.weight;


    // ========================================================
    // 3. DISCRIMINACIÓN
    // ========================================================

    if (
      competitiveAreas.includes(
        areaWeight.area
      )
    ) {
      discrimination +=
        areaWeight.weight;
    }
  }


  // ==========================================================
  // 4. REDUNDANCIA
  // ==========================================================

  for (
    const selectedIndex
    of selectedOptions
  ) {

    const selected =
      interpretations[
        selectedIndex
      ];

    if (!selected) {
      continue;
    }

    redundancy +=
      calculateOptionOverlap(
        interpretation,
        selected
      );
  }


  // ==========================================================
  // 5. SCORE FINAL
  // ==========================================================

  const score =
    relevance * 2 +
    uncertainty * 2 +
    discrimination * 1.5 -
    redundancy * 2;


  return {
    index: optionIndex,
    option:
      question.options?.[optionIndex] ?? "",
    score,
    relevance,
    discrimination,
    uncertainty,
    redundancy,
  };
}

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


  const rankedQuestions =
    availableQuestions
      .map(question => ({
        question,
        value:
          calculateQuestionValue(
            question,
            state
          ),
      }))
      .sort(
        (a, b) =>
          b.value - a.value
      );


  console.table(
    rankedQuestions.map(
      (item, index) => ({
        position: index + 1,
        id: item.question.id,
        dimension:
          item.question.dimension,
        phase:
          item.question.phase,
        value:
          Number(
            item.value.toFixed(3)
          ),
      })
    )
  );


  const selectedQuestion =
    rankedQuestions[0].question;


  // ==========================================================
  // ADAPTACIÓN DE EXPLORACIÓN
  // ==========================================================

  if (
    selectedQuestion.phase ===
      "Exploración" &&
    selectedQuestion.adaptive
  ) {

    return adaptExplorationQuestion(
      selectedQuestion,
      state,
      4
    );
  }


  return selectedQuestion;
}

function calculateOptionOverlap(
  a: ExplorationAnswerInterpretation,
  b: ExplorationAnswerInterpretation
): number {

  const weightsA = new Map(
    a.areas.map(item => [
      item.area,
      item.weight,
    ])
  );

  const weightsB = new Map(
    b.areas.map(item => [
      item.area,
      item.weight,
    ])
  );

  const allAreas = new Set([
    ...weightsA.keys(),
    ...weightsB.keys(),
  ]);

  let overlap = 0;

  for (const area of allAreas) {

    const weightA =
      weightsA.get(area) ?? 0;

    const weightB =
      weightsB.get(area) ?? 0;

    overlap +=
      Math.min(weightA, weightB);
  }

  return overlap;
}


function selectExplorationOptions(
  question: Question,
  state: ProfileState,
  count = 4
): string[] {

  const allOptions =
    question.options ?? [];

  if (allOptions.length <= count) {
    return [...allOptions];
  }

  const scoredOptions =
    allOptions.map(
      (_, index) =>
        scoreExplorationOption(
          question,
          index,
          state
        )
    );

  console.log(
    "🎯 SCORE DE OPCIONES DE EXPLORACIÓN"
  );

  console.table(
    scoredOptions
      .sort(
        (a, b) =>
          b.score - a.score
      )
      .map(
        (item, index) => ({
          position: index + 1,
          index: item.index,
          option: item.option,
          score:
            Number(
              item.score.toFixed(3)
            ),
          relevance:
            Number(
              item.relevance.toFixed(3)
            ),
          uncertainty:
            Number(
              item.uncertainty.toFixed(3)
            ),
          discrimination:
            Number(
              item.discrimination.toFixed(3)
            ),
        })
      )
  );

  const selected =
    selectDiverseOptions(
      question,
      scoredOptions,
      count
    );

  console.log(
    "🎯 OPCIONES FINALES SELECCIONADAS"
  );

  console.table(
    selected.map(
      (item, index) => ({
        position: index + 1,
        index: item.index,
        option: item.option,
        score:
          Number(
            item.score.toFixed(3)
          ),
      })
    )
  );

  return selected.map(
    item => item.option
  );
}


function selectDiverseOptions(
  question: Question,
  candidates: ExplorationOptionScore[],
  count: number
): ExplorationOptionScore[] {

  const interpretations =
    getExplorationInterpretations(
      question
    );

  const remaining =
    [...candidates];

  const selected:
    ExplorationOptionScore[] = [];


  while (
    selected.length < count &&
    remaining.length > 0
  ) {

    let bestIndex = 0;
    let bestScore = -Infinity;


    for (
      let i = 0;
      i < remaining.length;
      i++
    ) {

      const candidate =
        remaining[i];

      let redundancy = 0;


      for (
        const previous
        of selected
      ) {

        const candidateInterpretation =
          interpretations[
            candidate.index
          ];

        const previousInterpretation =
          interpretations[
            previous.index
          ];

        if (
          !candidateInterpretation ||
          !previousInterpretation
        ) {
          continue;
        }

        redundancy +=
          calculateOptionOverlap(
            candidateInterpretation,
            previousInterpretation
          );
      }


      const diversityScore =
        candidate.score -
        redundancy * 2;


      if (
        diversityScore > bestScore
      ) {

        bestScore =
          diversityScore;

        bestIndex = i;
      }
    }


    const winner =
      remaining.splice(
        bestIndex,
        1
      )[0];

    selected.push({
      ...winner,
      redundancy:
        winner.redundancy
    });
  }


  return selected;
}