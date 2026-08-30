import { Dimension, SignalId } from "../types";

export interface DiscardAnswerInterpretation {
  signalIds: SignalId[];
  dimension: Dimension;
  areas: [];
  strength: number;
}

function define(dimension: Dimension, signalIds: SignalId[]): Record<number, DiscardAnswerInterpretation> {
  return Object.fromEntries(signalIds.map((signalId, index) => [
    index,
    { signalIds: [signalId], dimension, areas: [], strength: 1 },
  ]));
}

export const DISCARD_INTERPRETATIONS: Record<string, Record<number, DiscardAnswerInterpretation>> = {
  discard_interests_01: define("Intereses", [
    "technical_interest", "scientific_interest", "health_interest", "psychological_interest", "business_interest", "financial_interest", "communication_interest", "creative_interest", "human_development_interest", "social_humanistic_interest", "constructive_spatial_interest", "environmental_interest",
  ]),
  discard_skills_01: define("Habilidades", [
    "technical_ability", "analytical_ability", "health_ability", "interpersonal_ability", "leadership_ability", "numerical_ability", "communication_ability", "creative_ability", "pedagogical_ability", "social_analysis_ability", "solving_ability", "natural_systems_ability",
  ]),
  discard_thinking_01: define("Pensamiento", [
    "structured_thinking", "scientific_thinking", "diagnostic_thinking", "psychological_thinking", "strategic_thinking", "quantitative_thinking", "persuasive_thinking", "creative_thinking", "developmental_thinking", "critical_thinking", "practical_thinking", "systems_thinking",
  ]),
  discard_activities_01: define("Actividades", [
    "problem_solving", "researching_solving", "helping", "supporting", "project_management", "decision_making", "communicating", "creating", "teaching", "social_analysis", "building", "nature_exploration",
  ]),
  discard_environment_01: define("Entorno", [
    "technical_environment", "research_environment", "wellbeing_environment", "people_environment", "business_environment", "financial_environment", "communication_environment", "creative_environment", "educational_environment", "social_environment", "technical_construction_environment", "natural_environment",
  ]),
  discard_motivation_01: define("Motivaciones", [
    "problem_solving", "researching_solving", "helping", "supporting", "project_management", "concrete_results", "influence_motivation", "creating", "teaching", "social_analysis", "building", "environmental_impact",
  ]),
  discard_values_01: define("Valores", [
    "innovation", "knowledge_rigor", "human_wellbeing", "human_understanding", "autonomy", "concrete_results", "influence_motivation", "creative_expression", "human_development", "social_justice", "technical_excellence", "sustainability",
  ]),
};

export function getDiscardInterpretation(questionId: string, answerIndex: number): DiscardAnswerInterpretation | null {
  return DISCARD_INTERPRETATIONS[questionId]?.[answerIndex] ?? null;
}
