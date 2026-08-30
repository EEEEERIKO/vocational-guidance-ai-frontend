import assert from "node:assert/strict";
import test from "node:test";
import { createInitialProfile } from "../profile";
import { Evidence } from "../types";
import { calculateCoverage, calculateStateCoverage } from "./coverage";
import { calculateProfileConfidence } from "./confidence";

function evidence(dimension: Evidence["dimension"]): Evidence {
  return {
    questionId: `question_${dimension}`,
    phase: "Perfil inicial",
    answerValue: "test",
    signalId: "test",
    dimension,
    area: "A1",
    direction: "positive",
    strength: 1,
  };
}

test("coverage is identical when requested from evidence or profile state", () => {
  const state = createInitialProfile();
  state.evidence.push(evidence("Intereses"), evidence("Valores"));

  assert.equal(calculateCoverage(state.evidence), 2 / 7);
  assert.equal(calculateStateCoverage(state), 2 / 7);
  assert.equal(calculateCoverage(["Intereses", "Valores"]), 2 / 7);
});

test("one strong observation cannot produce high profile confidence", () => {
  const state = createInitialProfile();
  const item = evidence("Intereses");
  state.evidence.push(item);
  state.areas.A1.evidence.push(item);
  state.areas.A1.score = 10;
  state.areas.A1.confidence = 0.45;
  state.dimensions.Intereses.evidenceCount = 1;
  state.dimensions.Intereses.confidence = 0.45;

  assert.ok(calculateProfileConfidence(state) < 0.5);
});
