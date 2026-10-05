import { SIGNALS } from "../signals";
import { calculateAreaResults, type AreaResult } from "../engine/results";
import { VOCATIONAL_AREAS, type ProfileState, type VocationalArea } from "../types";
import type { VocationalResult } from "../engine/scoring";

export type ResultArea = AreaResult & { name: string; description: string; clarity: number; summary: string; traits: string[]; affinityLabel: string };
export type VocationalResultViewModel = {
  primaryArea: ResultArea;
  topAreas: ResultArea[];
  secondaryAreas: ResultArea[];
  dimensions: Array<{ label: string; value: number; description?: string }>;
  combination: { traits: string[]; sentence: string };
  actions: Array<{ label: string; value: number }>;
  environmentFit: { traits: string[]; sentence: string };
  clarity: { label: string; sentence: string; tone: "high" | "medium" | "open" };
  surprise?: { area: ResultArea; sentence: string };
  profileInsight: { title: string; sentence: string };
  adaptiveSummary: string;
  rankingStability: number;
  totalQuestions: number;
};

const TRAIT_LABELS: Record<string, string> = {
  technical_interest: "Explorar tecnología", scientific_interest: "Investigar", health_interest: "Cuidar", psychological_interest: "Comprender personas", business_interest: "Crear oportunidades", financial_interest: "Analizar recursos", communication_interest: "Comunicar", creative_interest: "Crear", human_development_interest: "Acompañar", social_humanistic_interest: "Comprender la sociedad", constructive_spatial_interest: "Construir", environmental_interest: "Explorar la naturaleza", technical_ability: "Resolver", analytical_ability: "Analizar", interpersonal_ability: "Colaborar", leadership_ability: "Liderar", communication_ability: "Comunicar", creative_ability: "Crear", pedagogical_ability: "Enseñar", technical_constructive_ability: "Construir", logical_thinking: "Pensar con lógica", scientific_thinking: "Investigar", creative_thinking: "Imaginar", people_oriented_thinking: "Comprender personas", problem_solving: "Resolver problemas", researching: "Investigar", helping: "Ayudar", creating: "Crear", communicating: "Comunicar", building: "Construir",
};

const naturalList = (items: string[]) => items.length < 2 ? items[0] ?? "" : items.length === 2 ? `${items[0]} y ${items[1]}` : `${items.slice(0, -1).join(", ")} y ${items.at(-1)}`;
const clamp = (value: number) => Math.max(0, Math.min(100, Math.round(value)));
const unique = (items: string[]) => Array.from(new Set(items)).slice(0, 4);

function traitsForArea(area: VocationalArea, state: ProfileState): string[] {
  return unique(state.areas[area].evidence.map(evidence => TRAIT_LABELS[evidence.signalId] ?? SIGNALS.find(signal => signal.id === evidence.signalId)?.name).filter((name): name is string => Boolean(name)));
}

function combinationText(traits: string[]): string {
  const values = traits.map(item => item.toLowerCase());
  if (values.length >= 3) return `Tu perfil mezcla ${values[0]} con ${values[1]} y la capacidad de ${values[2]}.`;
  if (values.length === 2) return `Tu perfil combina ${values[0]} con ${values[1]}.`;
  return values[0] ? `En tus respuestas aparece una inclinación por ${values[0]}.` : "Tu combinación todavía está tomando forma.";
}

function environmentText(traits: string[]): string {
  const values = traits.map(item => item.toLowerCase());
  return values.length ? `Podrías aprovechar entornos donde puedas ${naturalList(values)}.` : "Todavía no hay suficientes señales para describir un contexto concreto.";
}

function makeArea(result: AreaResult, state: ProfileState): ResultArea {
  const traits = traitsForArea(result.area, state);
  const percentage = clamp(result.percentage);
  return { ...result, percentage, name: VOCATIONAL_AREAS[result.area].name, description: VOCATIONAL_AREAS[result.area].description, clarity: clamp(result.confidence * 100), summary: traits.length ? `Aparecen señales de ${naturalList(traits.map(item => item.toLowerCase()))}.` : "Una dirección que vale la pena explorar.", traits, affinityLabel: percentage === 100 ? "Mayor afinidad" : percentage >= 70 ? "Afinidad destacada" : percentage >= 45 ? "Afinidad emergente" : "Aparece con menos fuerza" };
}

export function buildVocationalResultViewModel(state: ProfileState, persistedResults?: VocationalResult[] | null): VocationalResultViewModel | null {
  const calculated = calculateAreaResults(state);
  const source = persistedResults?.length ? new Map(persistedResults.map(result => [result.area, result])) : undefined;
  const ranking = calculated.ranking.map(area => makeArea({ ...area, confidence: source?.get(area.area)?.confidence ?? area.confidence }, state));
  const primaryArea = ranking[0];
  if (!primaryArea || primaryArea.score <= 0) return null;
  const topAreas = ranking.slice(0, 5);
  const secondaryAreas = ranking.slice(1, 4);
  const combinationTraits = unique(primaryArea.traits).slice(0, 3);
  const environmentTraits = unique(state.evidence.filter(evidence => evidence.phase !== "Descarte" && evidence.dimension === "Entorno").map(evidence => TRAIT_LABELS[evidence.signalId] ?? SIGNALS.find(signal => signal.id === evidence.signalId)?.name).filter((value): value is string => Boolean(value)));
  const margin = calculated.topArea && calculated.secondArea ? (calculated.topArea.score - calculated.secondArea.score) / Math.max(Math.abs(calculated.topArea.score), 1) : 1;
  const stability = state.rankingHistory?.length ? state.rankingHistory.slice(-3).filter(snapshot => snapshot.winner === primaryArea.area).length / Math.min(state.rankingHistory.length, 3) : 0.5;
  const clarity = primaryArea.clarity >= 70 && margin >= 0.2 && stability >= 0.66 ? { label: "Bastante definido", sentence: "Tu dirección principal se mantuvo estable y terminó diferenciándose de las demás.", tone: "high" as const } : margin < 0.12 ? { label: "Todavía hay dudas", sentence: "Hay más de un camino compatible contigo; compararlos puede ayudarte a decidir con calma.", tone: "medium" as const } : { label: "En construcción", sentence: "Ya aparecen algunas pistas, aunque todavía hay espacio para descubrir nuevas combinaciones.", tone: "open" as const };
  const actionScores = new Map<string, number>();
  for (const evidence of state.evidence.filter(item => item.direction === "positive")) { const label = TRAIT_LABELS[evidence.signalId]; if (label) actionScores.set(label, (actionScores.get(label) ?? 0) + Math.abs(evidence.strength)); }
  const maxAction = Math.max(...actionScores.values(), 1);
  const actions = [...actionScores.entries()].sort(([, a], [, b]) => b - a).slice(0, 6).map(([label, score]) => ({ label, value: clamp(score / maxAction * 100) }));
  const topThreeAreas = new Set(ranking.slice(0, 3).map(area => area.area));
  const surpriseEvidence = state.evidence
    .filter(evidence => (evidence.unexpectedEvidence ?? 0) >= 0.5 && !topThreeAreas.has(evidence.area))
    .sort((a, b) => (b.unexpectedEvidence ?? 0) - (a.unexpectedEvidence ?? 0))[0];
  const surpriseArea = surpriseEvidence
    ? ranking.find(area => area.area === surpriseEvidence.area)
    : ranking.slice(3).find(area => area.score > 0);
  const secondary = secondaryAreas[0];
  const profileInsight = secondary && margin < 0.2 ? { title: "Lo interesante de tu perfil", sentence: `Tu dirección principal aparece junto a ${secondary.name}, así que puede ser interesante explorar espacios donde ambas perspectivas se encuentren.` } : { title: "Lo interesante de tu perfil", sentence: combinationText(combinationTraits) };
  return { primaryArea, topAreas, secondaryAreas, dimensions: actions, combination: { traits: combinationTraits, sentence: combinationText(combinationTraits) }, actions, environmentFit: { traits: environmentTraits, sentence: environmentText(environmentTraits) }, clarity, surprise: surpriseArea ? { area: surpriseArea, sentence: `Además de ${primaryArea.name}, también surgieron señales de ${surpriseArea.name}.` } : undefined, profileInsight, adaptiveSummary: "Tu evaluación no siguió exactamente el mismo camino para todos: tus respuestas ayudaron a decidir qué explorar a continuación.", rankingStability: stability, totalQuestions: state.questionCount };
}
