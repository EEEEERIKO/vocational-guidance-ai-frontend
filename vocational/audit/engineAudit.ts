import { ALL_QUESTIONS, getInitialQuestion, getNextQuestion, submitAnswer } from "@/vocational/engine";
import { createInitialProfile } from "@/vocational/profile";
import { applySignalScore, calculateResults } from "@/vocational/engine/scoring";
import { SIGNALS } from "@/vocational/signals";
import type { ProfileState } from "@/vocational/types";
import type { Question } from "@/vocational/types";

export type AuditStatus = "pass" | "warning" | "fail";

export interface AuditCheck {
  id: string;
  title: string;
  status: AuditStatus;
  metric: string;
  explanation: string;
  evidence: string;
}

export interface EngineAuditReport {
  generatedAt: string;
  checks: AuditCheck[];
  aiGuardrails: Array<{
    id: string;
    title: string;
    status: "implemented";
    evidence: string;
  }>;
  summary: {
    passed: number;
    warnings: number;
    failed: number;
  };
  scope: string;
}

const AUDIT_RUNS = 100;
const PHASE_ORDER: Question["phase"][] = ["Perfil inicial", "Exploración", "Contraste", "Confirmación", "Descarte"];

function silent<T>(operation: () => T): T {
  const methods = ["log", "info", "warn", "error", "debug", "table", "group", "groupEnd"] as const;
  const target = console as unknown as Record<string, (...args: unknown[]) => void>;
  const original = new Map<string, (...args: unknown[]) => void>();
  methods.forEach((method) => {
    original.set(method, target[method]);
    target[method] = () => undefined;
  });
  try {
    return operation();
  } finally {
    methods.forEach((method) => {
      const value = original.get(method);
      if (value) target[method] = value;
    });
  }
}

function digestResults(state: ProfileState): string {
  return JSON.stringify(calculateResults(state).map((result) => ({
    area: result.area,
    score: Number(result.score.toFixed(8)),
    confidence: Number(result.confidence.toFixed(8)),
  })));
}

function deterministicFixture(order = SIGNALS.map((signal) => signal.id)): ProfileState {
  return silent(() => order.slice(0, 12).reduce(
    (state, signalId, index) => applySignalScore(
      state,
      signalId,
      1 + (index % 3),
      index % 5 === 0 ? "negative" : "positive",
    ),
    createInitialProfile(),
  ));
}

function checkDeterminism(): AuditCheck {
  const state = createInitialProfile();
  const expected = silent(() => ({
    initial: getInitialQuestion()?.id ?? null,
    next: getNextQuestion(state)?.id ?? null,
    results: digestResults(state),
  }));
  let equalRuns = 0;
  for (let index = 0; index < AUDIT_RUNS; index += 1) {
    const actual = silent(() => ({
      initial: getInitialQuestion()?.id ?? null,
      next: getNextQuestion(state)?.id ?? null,
      results: digestResults(state),
    }));
    if (JSON.stringify(actual) === JSON.stringify(expected)) equalRuns += 1;
  }
  return {
    id: "determinism",
    title: "Determinismo test–retest",
    status: equalRuns === AUDIT_RUNS ? "pass" : "fail",
    metric: `${equalRuns}/${AUDIT_RUNS} ejecuciones idénticas`,
    explanation: "La misma entrada debe producir la misma pregunta siguiente y el mismo ranking.",
    evidence: `Entrada controlada: perfil inicial; pregunta inicial: ${expected.initial ?? "sin resultado"}; siguiente decisión: ${expected.next ?? "sin resultado"}.`,
  };
}

function checkQuestionBank(): AuditCheck {
  const ids = ALL_QUESTIONS.map((question) => question.id);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  const duplicateOptions = ALL_QUESTIONS.flatMap((question) => {
    const options = question.options ?? [];
    return options.filter((option, index) => options.indexOf(option) !== index).map((option) => `${question.id}: ${option}`);
  });
  const valid = duplicateIds.length === 0 && duplicateOptions.length === 0;
  return {
    id: "question-bank",
    title: "Integridad del banco de preguntas",
    status: valid ? "pass" : "fail",
    metric: `${ALL_QUESTIONS.length} preguntas · ${new Set(ids).size} IDs únicos`,
    explanation: "No debe haber IDs reutilizados ni opciones duplicadas dentro de una misma pregunta.",
    evidence: valid ? "No se encontraron colisiones en IDs ni opciones." : `IDs repetidos: ${duplicateIds.join(", ") || "ninguno"}. Opciones repetidas: ${duplicateOptions.join(", ") || "ninguna"}.`,
  };
}

function walkDeterministicFlow(optionOffset = 0) {
  let state = createInitialProfile();
  let question = getInitialQuestion();
  const questionIds: string[] = [];
  const phases: Question["phase"][] = [];
  let guard = 0;
  while (question && guard < 80) {
    questionIds.push(question.id);
    phases.push(question.phase);
    const options = question.options ?? [];
    const value = question.type === "slider"
      ? question.sliderMin ?? 1
      : options[(optionOffset + guard) % Math.max(options.length, 1)] ?? "";
    const step = silent(() => submitAnswer(state, question!, value));
    state = step.profile;
    question = step.nextQuestion;
    guard += 1;
    if (step.finished) break;
  }
  return { state, questionIds, phases, guard };
}

function checkFullAdaptiveFlow(): AuditCheck {
  const first = walkDeterministicFlow();
  const second = walkDeterministicFlow();
  const uniqueQuestions = new Set(first.questionIds).size === first.questionIds.length;
  const nonDecreasingPhases = first.phases.every((phase, index) => index === 0 || PHASE_ORDER.indexOf(phase) >= PHASE_ORDER.indexOf(first.phases[index - 1]));
  const samePath = JSON.stringify(first.questionIds) === JSON.stringify(second.questionIds) && digestResults(first.state) === digestResults(second.state);
  const pass = first.guard < 80 && uniqueQuestions && nonDecreasingPhases && samePath;
  return {
    id: "adaptive-flow",
    title: "Reproducibilidad del recorrido adaptativo",
    status: pass ? "pass" : "fail",
    metric: `${first.questionIds.length} pasos · ${samePath ? "ruta repetible" : "ruta divergente"}`,
    explanation: "Recorre el motor real con respuestas controladas y comprueba que no repita preguntas, no retroceda de fase y conserve la misma ruta al repetir la entrada.",
    evidence: `${uniqueQuestions ? "IDs sin repetición" : "hay preguntas repetidas"}; ${nonDecreasingPhases ? "fases no regresivas" : "hay retroceso de fase"}; ${samePath ? "ranking final idéntico" : "ranking final diferente"}.`,
  };
}

function checkPermutationInvariance(): AuditCheck {
  const order = SIGNALS.map((signal) => signal.id);
  const normal = digestResults(deterministicFixture(order));
  const reversed = digestResults(deterministicFixture([...order].reverse()));
  const pass = normal === reversed;
  return {
    id: "permutation",
    title: "Invarianza al orden de procesamiento",
    status: pass ? "pass" : "warning",
    metric: pass ? "Ranking idéntico" : "Se detectó una diferencia",
    explanation: "Cambiar el orden de llegada de la misma evidencia no debería alterar el resultado final.",
    evidence: pass ? "La secuencia normal y la secuencia invertida producen la misma huella." : "La huella cambió; requiere revisar acumulación o normalización de confianza.",
  };
}

function checkScoreBounds(): AuditCheck {
  const results = calculateResults(deterministicFixture());
  const invalid = results.filter((result) => result.score < 0 || result.score > 100 || !Number.isFinite(result.score));
  return {
    id: "score-bounds",
    title: "Límites y finitud de puntuaciones",
    status: invalid.length === 0 ? "pass" : "fail",
    metric: `${results.length - invalid.length}/${results.length} resultados dentro de 0–100`,
    explanation: "Las puntuaciones expuestas deben ser finitas y permanecer dentro del rango documentado.",
    evidence: invalid.length === 0 ? "No se encontraron valores NaN, infinitos ni fuera de rango." : `Resultados inválidos: ${invalid.map((result) => result.area).join(", ")}.`,
  };
}

function checkTieBreak(): AuditCheck {
  const results = calculateResults(createInitialProfile());
  const areas = results.map((result) => result.area);
  const sorted = [...areas].sort();
  const pass = JSON.stringify(areas) === JSON.stringify(sorted);
  return {
    id: "tie-break",
    title: "Desempate reproducible",
    status: pass ? "pass" : "fail",
    metric: pass ? "Orden canónico estable" : "Orden dependiente de inserción",
    explanation: "Cuando varias áreas tienen el mismo puntaje, el orden debe resolverse con una regla explícita.",
    evidence: `Perfil sin evidencia: ${areas.join(" → ")}.`,
  };
}

export function runEngineAudit(): EngineAuditReport {
  const checks = [checkDeterminism(), checkFullAdaptiveFlow(), checkQuestionBank(), checkPermutationInvariance(), checkScoreBounds(), checkTieBreak()];
  return {
    generatedAt: new Date().toISOString(),
    checks,
    aiGuardrails: [
      { id: "G1", title: "Fidelidad numérica inmutable", status: "implemented", evidence: "Directiva en el prompt backend + temperatura 0.2 + prueba de presencia de la directiva." },
      { id: "G2", title: "Anclaje a la evidencia", status: "implemented", evidence: "Regla explícita de dato faltante y prohibición de completar vacíos con suposiciones." },
      { id: "G3", title: "Protección contra prompt leakage", status: "implemented", evidence: "Directiva de confidencialidad y encapsulado <verified_student_data>/<user_query>." },
      { id: "G4", title: "Frontera de rol vocacional", status: "implemented", evidence: "Alcance limitado a orientación vocacional y prohibición de diagnósticos clínicos." },
    ],
    summary: {
      passed: checks.filter((check) => check.status === "pass").length,
      warnings: checks.filter((check) => check.status === "warning").length,
      failed: checks.filter((check) => check.status === "fail").length,
    },
    scope: "Motor adaptativo del frontend: selección de preguntas, acumulación de señales y cálculo de resultados.",
  };
}
