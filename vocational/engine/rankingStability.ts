import { ProfileState, Question, RankingSnapshot } from "../types";

export function getRankingSnapshot(state: ProfileState, question: Pick<Question, "id" | "phase">): RankingSnapshot {
  const ranked = Object.values(state.areas).sort((left, right) => right.score - left.score);
  const winner = ranked[0];
  const runnerUp = ranked[1];
  return {
    questionId: question.id,
    phase: question.phase,
    winner: winner?.area,
    runnerUp: runnerUp?.area,
    winnerMargin: winner
      ? Math.max((winner.score - (runnerUp?.score ?? 0)) / Math.max(Math.abs(winner.score), 1), 0)
      : 0,
  };
}

/**
 * Estabilidad observada: conserva el margen actual y penaliza cambios reales
 * de ganador o segundo puesto en las últimas tres observaciones.
 */
export function calculateRankingStability(state: ProfileState): number {
  const history = state.rankingHistory ?? [];
  const recent = history.slice(-3);
  const current = recent.at(-1);
  if (!current) return 0;
  if (recent.length === 1) return current.winnerMargin * 0.5;
  let transitions = 0;
  for (let index = 1; index < recent.length; index++) {
    if (recent[index].winner !== recent[index - 1].winner) transitions += 1;
    else if (recent[index].runnerUp !== recent[index - 1].runnerUp) transitions += 0.35;
  }
  const continuity = 1 - (transitions / (recent.length - 1));
  return Math.min(Math.max((continuity * 0.65) + (current.winnerMargin * 0.35), 0), 1);
}
