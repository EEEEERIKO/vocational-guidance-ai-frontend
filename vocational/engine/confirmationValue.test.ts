import assert from "node:assert/strict";
import test from "node:test";
import { createInitialProfile } from "../profile";
import { Evidence, VocationalArea } from "../types";
import { evaluateConfirmation, selectBestConfirmationQuestion } from "./confirmationValue";

function addConfirmationEvidence(
  state: ReturnType<typeof createInitialProfile>,
  questionId: string,
  effects: Partial<Record<VocationalArea, number>>
) {
  for (const [area, strength] of Object.entries(effects) as [VocationalArea, number][]) {
    const evidence: Evidence = {
      questionId,
      phase: "Confirmación",
      answerValue: "test",
      signalId: "test",
      dimension: "Pensamiento",
      area,
      direction: "positive",
      strength,
    };
    state.evidence.push(evidence);
    state.areas[area].evidence.push(evidence);
    state.areas[area].score += strength;
  }
}

function hypothesis() {
  const state = createInitialProfile();
  state.areas.A1.score = 10;
  state.areas.A11.score = 9;
  return state;
}

test("confirmation supports the winner after two discriminative situations", () => {
  const state = hypothesis();
  addConfirmationEvidence(state, "confirmation_situation_01", { A1: 1, A11: 0.1 });
  addConfirmationEvidence(state, "confirmation_problem_01", { A1: 1, A11: 0.1 });
  const analysis = evaluateConfirmation(state);
  assert.equal(analysis.status, "confirmed");
  assert.equal(analysis.shouldTerminate, true);
});

test("one contradictory response does not reject the hypothesis", () => {
  const state = hypothesis();
  addConfirmationEvidence(state, "confirmation_situation_01", { A1: 0.1, A11: 1 });
  const analysis = evaluateConfirmation(state);
  assert.equal(analysis.shouldTerminate, false);
  assert.equal(analysis.status, "confirming");
});

test("does not finish before the maximum when confidence is insufficient", () => {
  const state = hypothesis();
  addConfirmationEvidence(state, "confirmation_situation_01", { A1: 0.6, A11: 0.3 });
  addConfirmationEvidence(state, "confirmation_problem_01", { A1: 0.6, A11: 0.3 });
  const analysis = evaluateConfirmation(state);
  assert.equal(analysis.confirmationConfidence < 0.65, true);
  assert.equal(analysis.shouldTerminate, false);
});

test("repeated conflict requests reopening contrast", () => {
  const state = hypothesis();
  addConfirmationEvidence(state, "confirmation_situation_01", { A1: 0.1, A11: 1 });
  addConfirmationEvidence(state, "confirmation_problem_01", { A1: 0.1, A11: 1 });
  const analysis = evaluateConfirmation(state);
  assert.equal(analysis.shouldReopenContrast, true);
  assert.ok(analysis.confirmationConflict > analysis.confirmationSupport);
});

test("confirmation selector never repeats an answered question and adapts options", () => {
  const state = hypothesis();
  state.answeredQuestionIds.push("confirmation_situation_01");
  state.answers.push({ questionId: "confirmation_situation_01", value: "test", signals: [], timestamp: 0 });
  const question = selectBestConfirmationQuestion(state);
  assert.notEqual(question?.id, "confirmation_situation_01");
  assert.equal(question?.options?.length, 3);
});
