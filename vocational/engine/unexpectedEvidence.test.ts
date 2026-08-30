import assert from "node:assert/strict";
import test from "node:test";
import { createInitialProfile } from "../profile";
import { Evidence, VocationalArea } from "../types";
import {
  calculateResponseSurprise,
  getAreaUnexpectedEvidence,
  getAreaUnexpectedSelectionCount,
  getUnexpectedSignalStatus,
} from "./unexpectedEvidence";

function addUnexpectedEvidence(
  area: VocationalArea,
  questionId: string,
  surprise: number,
  unexpectedEvidence: number,
  position = 0
) {
  const state = createInitialProfile();
  const evidence: Evidence = {
    questionId,
    phase: "Exploración",
    answerValue: "test",
    signalId: "test",
    dimension: "Intereses",
    area,
    direction: "positive",
    strength: 1,
    position,
    surprise,
    unexpectedEvidence,
    unexpectedSelection: surprise >= 0.5,
  };
  state.evidence.push(evidence);
  state.areas[area].evidence.push(evidence);
  return state;
}

test("expected behavior has low surprise", () => {
  assert.equal(calculateResponseSurprise(1, 1, 1, 1), 0);
});

test("isolated unexpected response is an anomaly, not a score promotion", () => {
  const state = addUnexpectedEvidence("A8", "exploration_interests_01", 0.85, 0.85);
  assert.equal(state.areas.A8.score, 0);
  assert.equal(getAreaUnexpectedSelectionCount(state, "A8"), 1);
  assert.equal(getUnexpectedSignalStatus(state, "A8"), "ANOMALY");
});

test("repeated unexpected responses become an emerging signal", () => {
  const state = addUnexpectedEvidence("A8", "exploration_interests_01", 0.8, 0.8);
  const second = addUnexpectedEvidence("A8", "exploration_skills_01", 0.75, 0.75);
  state.evidence.push(...second.evidence);
  assert.equal(getAreaUnexpectedSelectionCount(state, "A8"), 2);
  assert.equal(getUnexpectedSignalStatus(state, "A8"), "EMERGING_SIGNAL");
});

test("consolidated signal requires normal evidence separately", () => {
  const state = addUnexpectedEvidence("A8", "exploration_interests_01", 0.8, 0.8);
  state.areas.A8.score = 3;
  state.areas.A8.confidence = 0.7;
  assert.equal(state.areas.A8.score, 3);
  assert.equal(getAreaUnexpectedEvidence(state, "A8"), 0.8);
});

test("old isolated anomaly fades outside the recent exploration window", () => {
  const state = addUnexpectedEvidence("A8", "exploration_interests_01", 0.85, 0.85);
  for (const questionId of ["exploration_skills_01", "exploration_thinking_01", "exploration_activities_01"]) {
    const regular = addUnexpectedEvidence("A1", questionId, 0, 0);
    state.evidence.push(...regular.evidence);
  }
  assert.equal(getAreaUnexpectedEvidence(state, "A8"), 0);
  assert.equal(getUnexpectedSignalStatus(state, "A8"), "NORMAL");
});

test("first position has more surprise than third position", () => {
  const first = calculateResponseSurprise(9, 1, 0.1, 1);
  const third = calculateResponseSurprise(9, 3, 0.1, 0.4);
  assert.ok(first > third);
});
