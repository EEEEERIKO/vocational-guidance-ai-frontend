import assert from "node:assert/strict";
import test from "node:test";
import { createInitialProfile } from "../profile";
import { evaluateDiscard, selectBestDiscardQuestion, shouldEnterDiscard } from "./discardValue";

test("does not enter discard for a clearly dominant candidate", () => {
  const state = createInitialProfile();
  state.areas.A1.score = 22.5;
  state.areas.A11.score = 13.2;
  state.areas.A2.score = 11.8;
  assert.equal(shouldEnterDiscard(state), false);
});

test("enters discard when several candidates remain competitive", () => {
  const state = createInitialProfile();
  state.areas.A1.score = 18.5;
  state.areas.A11.score = 18.1;
  state.areas.A2.score = 17.7;
  assert.equal(shouldEnterDiscard(state), true);
});

test("selects a discard question when live candidates are ambiguous and uncertain", () => {
  const state = createInitialProfile();
  state.areas.A1.score = 18.5;
  state.areas.A11.score = 18.1;
  state.areas.A2.score = 17.7;
  for (const area of Object.values(state.areas)) area.confidence = 0.35;
  assert.equal(selectBestDiscardQuestion(state)?.phase, "Descarte");
});

test("stops when no remaining discard question has marginal value", () => {
  const state = createInitialProfile();
  state.areas.A1.score = 18.5;
  state.areas.A11.score = 18.1;
  state.areas.A2.score = 17.7;
  for (const area of Object.values(state.areas)) area.confidence = 1;
  const analysis = evaluateDiscard(state);
  assert.equal(selectBestDiscardQuestion(state), null);
  assert.equal(analysis.reason, "no_informative_discard");
  assert.equal(analysis.shouldTerminate, true);
});
