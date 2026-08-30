import { Dimension, SignalId } from "../types";

/** Confirmación reutiliza las señales existentes; no define pesos de áreas. */
export interface ConfirmAnswerInterpretation {
  signalIds: SignalId[];
  dimension: Dimension;
}

const CONFIRM_DIMENSIONS: Record<
  string,
  { dimension: Dimension; signals: SignalId[] }
> = {
  confirmation_situation_01: { dimension: "Pensamiento", signals: ["technical_interest", "scientific_interest", "health_interest", "psychological_interest", "business_interest", "financial_interest", "communication_interest", "creative_interest", "human_development_interest", "social_humanistic_interest", "constructive_spatial_interest", "environmental_interest"] },
  confirmation_problem_01: { dimension: "Habilidades", signals: ["technical_ability", "analytical_ability", "health_ability", "interpersonal_ability", "leadership_ability", "numerical_ability", "communication_ability", "creative_ability", "pedagogical_ability", "social_analysis_ability", "solving_ability", "natural_systems_ability"] },
  confirmation_process_01: { dimension: "Actividades", signals: ["structured_thinking", "scientific_thinking", "diagnostic_thinking", "psychological_thinking", "strategic_thinking", "quantitative_thinking", "persuasive_thinking", "creative_thinking", "developmental_thinking", "critical_thinking", "practical_thinking", "systems_thinking"] },
  confirmation_result_01: { dimension: "Motivaciones", signals: ["problem_solving", "researching_solving", "helping", "supporting", "project_management", "decision_making", "communicating", "creating", "teaching", "social_analysis", "building", "nature_exploration"] },
  confirmation_decision_01: { dimension: "Pensamiento", signals: ["technical_environment", "research_environment", "wellbeing_environment", "people_environment", "business_environment", "financial_environment", "communication_environment", "creative_environment", "educational_environment", "social_environment", "technical_construction_environment", "natural_environment"] },
  confirmation_context_01: { dimension: "Entorno", signals: ["challenge_motivation", "learning_motivation", "impact_motivation", "personal_impact", "achievement", "financial_success", "influence_motivation", "independence_motivation", "service_motivation", "social_impact", "concrete_results", "environmental_impact"] },
  confirmation_difficulty_01: { dimension: "Motivaciones", signals: ["innovation", "knowledge_rigor", "human_wellbeing", "human_understanding", "autonomy", "stability", "influence", "creative_expression", "human_development", "social_justice", "technical_excellence", "sustainability"] },
};

export const CONFIRM_INTERPRETATIONS: Record<
  string,
  Record<number, ConfirmAnswerInterpretation>
> = Object.fromEntries(
  Object.entries(CONFIRM_DIMENSIONS).map(([questionId, definition]) => [
    questionId,
    Object.fromEntries(
      definition.signals.map((signalId, index) => [
        index,
        { signalIds: [signalId], dimension: definition.dimension },
      ])
    ),
  ])
);

export function getConfirmationInterpretation(
  questionId: string,
  answerIndex: number
): ConfirmAnswerInterpretation | null {
  return CONFIRM_INTERPRETATIONS[questionId]?.[answerIndex] ?? null;
}
