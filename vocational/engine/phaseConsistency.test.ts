import assert from "node:assert/strict";
import test from "node:test";
import { createInitialProfile } from "../profile";
import { CONFIRMATION_QUESTIONS } from "../questions/confirmation";
import { processAnswer } from "../interpretations/interpretations";
import { submitAnswer } from "./index";

test("processing rejects a materialized question whose phase differs from the profile", () => {
  const state = createInitialProfile();
  state.phase = "Contraste";
  const question = CONFIRMATION_QUESTIONS[0];
  const result = processAnswer(state, question.id, 0, question.options?.[0], question);

  assert.equal(result.evidence.length, 0);
});

test("engine synchronizes a valid forward phase before recording evidence", () => {
  const state = createInitialProfile();
  state.phase = "Contraste";
  const question = CONFIRMATION_QUESTIONS[0];
  const result = submitAnswer(state, question, question.options?.[0] ?? "");

  assert.equal(result.profile.phase, "Confirmación");
  assert.ok(result.profile.evidence.length > 0);
  assert.ok(result.profile.evidence.every(evidence => evidence.phase === "Confirmación"));
});
