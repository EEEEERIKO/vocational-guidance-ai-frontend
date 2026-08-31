import { SIGNALS } from "../signals";
import { calculateAreaResults, type AreaResult } from "../engine/results";
import { VOCATIONAL_AREAS, type ProfileState, type VocationalArea } from "../types";
import type { VocationalResult } from "../engine/scoring";

export type ResultArea = AreaResult & {
  name: string;
  description: string;
  clarity: number;
  summary: string;
  traits: string[];
};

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
  rankingStability: number;
  totalQuestions: number;
};

const TRAIT_LABELS: Record<string, string> = {
  technical_interest: "Explorar tecnología", scientific_interest: "Investigar", health_interest: "Cuidar",
  psychological_interest: "Comprender personas", business_interest: "Crear oportunidades", financial_interest: "Analizar recursos",
  communication_interest: "Comunicar", creative_interest: "Crear", human_development_interest: "Acompañar",
  social_humanistic_interest: "Comprender la sociedad", constructive_spatial_interest: "Construir", environmental_interest: "Explorar la naturaleza",
  technical_ability: "Resolver", analytical_ability: "Analizar", interpersonal_ability: "Colaborar", leadership_ability: "Liderar",
  communication_ability: "Comunicar", creative_ability: "Crear", pedagogical_ability: "Enseñar", technical_constructive_ability: "Construir",
  logical_thinking: "Pensar con lógica", scientific_thinking: "Investigar", creative_thinking: "Imaginar", people_oriented_thinking: "Comprender personas",
  problem_solving: "Resolver", researching: "Investigar", helping: "Ayudar", creating: "Crear", communicating: "Comunicar", building: "Construir",
};

function clamp(value: number): number { return Math.max(0, Math.min(100, Math.round(value))); }

function areaSummary(traits: string[]): string {
  const joined = traits.slice(0, 3).join(", ").toLowerCase();
  return joined ? `Conecta con ${joined}.` : `Una dirección que vale la pena explorar.`;
}

function traitsForArea(area: VocationalArea, state: ProfileState): string[] {
  return state.areas[area].evidence
    .map(evidence => TRAIT_LABELS[evidence.signalId] ?? SIGNALS.find(signal => signal.id === evidence.signalId)?.name)
    .filter((name): name is string => Boolean(name))
    .filter((name, index, names) => names.indexOf(name) === index)
    .slice(0, 4);
}

function makeArea(result: AreaResult, state: ProfileState): ResultArea {
  const traits = traitsForArea(result.area, state);
  const clarity = clamp(result.confidence * 100);
  return {
    ...result,
    name: VOCATIONAL_AREAS[result.area].name,
    description: VOCATIONAL_AREAS[result.area].description,
    clarity,
    summary: areaSummary(traits),
    traits,
  };
}

export function buildVocationalResultViewModel(
  state: ProfileState,
  persistedResults?: VocationalResult[] | null,
): VocationalResultViewModel | null {
  const calculated = calculateAreaResults(state);
  const source = persistedResults?.length
    ? new Map(persistedResults.map(result => [result.area, result]))
    : undefined;
  const ranking = calculated.ranking.map(area => makeArea({
    ...area,
    confidence: source?.get(area.area)?.confidence ?? area.confidence,
  }, state));
  const primaryArea = ranking[0];
  if (!primaryArea || primaryArea.score <= 0) return null;

  const topAreas = ranking.slice(0, 5);
  const secondaryAreas = ranking.slice(1, 4);
  const combinationTraits = primaryArea.traits.slice(0, 3);
  const combinationSentence = combinationTraits.length >= 2
    ? `Te interesa entender, crear y llevar ideas a algo concreto, combinando ${combinationTraits.join(", ").toLowerCase()}.`
    : "Tu mapa todavía está tomando forma; seguir experimentando puede ayudarte a reconocer qué patrones se repiten.";
  const environmentTraits = Array.from(new Set(
    state.evidence.filter(evidence => evidence.phase !== "Descarte" && evidence.dimension === "Entorno")
      .map(evidence => TRAIT_LABELS[evidence.signalId] ?? SIGNALS.find(signal => signal.id === evidence.signalId)?.name)
      .filter((value): value is string => Boolean(value))
  )).slice(0, 3);
  const environmentSentence = environmentTraits.length
    ? `Parece favorecerte un entorno donde puedas ${environmentTraits.join(", ").toLowerCase()}.`
    : "Explorar distintos entornos te ayudará a descubrir qué condiciones te resultan más naturales.";
  const margin = calculated.topArea && calculated.secondArea
    ? (calculated.topArea.score - calculated.secondArea.score) / Math.max(Math.abs(calculated.topArea.score), 1)
    : 1;
  const stability = state.rankingHistory?.length
    ? state.rankingHistory.slice(-3).filter(snapshot => snapshot.winner === primaryArea.area).length / Math.min(state.rankingHistory.length, 3)
    : 0.5;
  const definition = primaryArea.clarity >= 70 && margin >= 0.2 && stability >= 0.66
    ? { label: "Bastante definido", sentence: "Tu dirección principal se mantuvo estable y terminó diferenciándose de las demás.", tone: "high" as const }
    : margin < 0.12
      ? { label: "Varias direcciones abiertas", sentence: "Hay más de un camino compatible contigo; compararlos puede ayudarte a decidir con calma.", tone: "medium" as const }
      : { label: "Perfil en exploración", sentence: "Ya aparecen algunas pistas, aunque todavía hay espacio para descubrir nuevas combinaciones.", tone: "open" as const };
  const surpriseEvidence = state.evidence
    .filter(evidence => (evidence.unexpectedEvidence ?? 0) >= 0.5)
    .sort((left, right) => (right.unexpectedEvidence ?? 0) - (left.unexpectedEvidence ?? 0))[0];
  const surpriseArea = surpriseEvidence ? ranking.find(area => area.area === surpriseEvidence.area) : undefined;
  const actionScores = new Map<string, number>();
  for (const evidence of state.evidence.filter(item => item.direction === "positive")) {
    const label = TRAIT_LABELS[evidence.signalId];
    if (label) actionScores.set(label, (actionScores.get(label) ?? 0) + Math.abs(evidence.strength));
  }
  const maxAction = Math.max(...actionScores.values(), 1);
  const actions = [...actionScores.entries()].sort(([, left], [, right]) => right - left).slice(0, 4)
    .map(([label, score]) => ({ label, value: clamp(score / maxAction * 100) }));

  return {
    primaryArea,
    topAreas,
    secondaryAreas,
    dimensions: actions,
    combination: { traits: combinationTraits, sentence: combinationSentence },
    actions,
    environmentFit: { traits: environmentTraits, sentence: environmentSentence },
    clarity: definition,
    surprise: surpriseArea ? { area: surpriseArea, sentence: `Aunque ${primaryArea.name} aparece primero, también surgieron señales interesantes de ${surpriseArea.name}. Puede valer la pena explorar esa combinación.` } : undefined,
    rankingStability: stability,
    totalQuestions: state.questionCount,
  };
}
