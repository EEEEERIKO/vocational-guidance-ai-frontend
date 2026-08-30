import { Dimension, SignalId } from "../types";

/** Contraste reutiliza las señales existentes; no define pesos de áreas. */
export interface ContrastAnswerInterpretation {
  signalIds: SignalId[];
  dimension: Dimension;
}

const CONTRAST_DIMENSIONS: Record<
  string,
  { dimension: Dimension; signals: SignalId[] }
> = {
  contrast_interests_01: { dimension: "Intereses", signals: ["technical_interest", "scientific_interest", "health_interest", "psychological_interest", "business_interest", "financial_interest", "communication_interest", "creative_interest", "human_development_interest", "social_humanistic_interest", "constructive_spatial_interest", "environmental_interest"] },
  contrast_skills_01: { dimension: "Habilidades", signals: ["technical_ability", "analytical_ability", "health_ability", "interpersonal_ability", "leadership_ability", "numerical_ability", "communication_ability", "creative_ability", "pedagogical_ability", "social_analysis_ability", "solving_ability", "natural_systems_ability"] },
  contrast_thinking_01: { dimension: "Pensamiento", signals: ["structured_thinking", "scientific_thinking", "diagnostic_thinking", "psychological_thinking", "strategic_thinking", "quantitative_thinking", "persuasive_thinking", "creative_thinking", "developmental_thinking", "critical_thinking", "practical_thinking", "systems_thinking"] },
  contrast_activities_01: { dimension: "Actividades", signals: ["problem_solving", "researching_solving", "helping", "supporting", "project_management", "decision_making", "communicating", "creating", "teaching", "social_analysis", "building", "nature_exploration"] },
  contrast_environment_01: { dimension: "Entorno", signals: ["technical_environment", "research_environment", "wellbeing_environment", "people_environment", "business_environment", "financial_environment", "communication_environment", "creative_environment", "educational_environment", "social_environment", "technical_construction_environment", "natural_environment"] },
  contrast_motivation_01: { dimension: "Motivaciones", signals: ["challenge_motivation", "learning_motivation", "impact_motivation", "personal_impact", "achievement", "financial_success", "influence_motivation", "independence_motivation", "service_motivation", "social_impact", "concrete_results", "environmental_impact"] },
  contrast_values_01: { dimension: "Valores", signals: ["innovation", "knowledge_rigor", "human_wellbeing", "human_understanding", "autonomy", "stability", "influence", "creative_expression", "human_development", "social_justice", "technical_excellence", "sustainability"] },
};

export const CONTRAST_INTERPRETATIONS: Record<
  string,
  Record<number, ContrastAnswerInterpretation>
> = Object.fromEntries(
  Object.entries(CONTRAST_DIMENSIONS).map(([questionId, definition]) => [
    questionId,
    Object.fromEntries(
      definition.signals.map((signalId, index) => [
        index,
        { signalIds: [signalId], dimension: definition.dimension },
      ])
    ),
  ])
);

export function getContrastInterpretation(
  questionId: string,
  answerIndex: number
): ContrastAnswerInterpretation | null {
  return CONTRAST_INTERPRETATIONS[questionId]?.[answerIndex] ?? null;
}
