import type { ChasideAssessmentSummary } from "@/lib/chasideApi";
import type { IcfesAnalysisRecord } from "@/lib/icfesApi";
import type { VocationalResultViewModel } from "@/vocational/results/viewModel";

export type DashboardState = "new" | "icfes_only" | "chaside_only" | "icfes_chaside" | "vocational" | "vocational_icfes" | "vocational_chaside" | "complete" | "in_progress";

export type DashboardViewModel = {
  state: DashboardState;
  headline: string;
  description: string;
  primaryCTA: { label: string; action: "assessment" | "results" | "chaside" };
  secondaryCTA?: { label: string; action: "assessment" | "results" | "chaside" };
  insight?: { title: string; body: string; action?: "results" | "assessment" };
  crossSourceInsight?: string;
  hasVocational: boolean;
  hasIcfes: boolean;
  hasChaside: boolean;
  isInProgress: boolean;
  clarity?: VocationalResultViewModel["clarity"];
  primaryArea?: VocationalResultViewModel["primaryArea"];
  secondaryArea?: VocationalResultViewModel["secondaryAreas"][number];
  secondaryAreas: VocationalResultViewModel["secondaryAreas"];
  patterns: string[];
  combinationTraits: string[];
  latestDate?: string;
  chasideScores: Array<{ label: string; score: number }>;
};

const CHASIDE_LABELS: Record<string, string> = { C: "Científico", H: "Humanístico", A: "Artístico", S: "Social", I: "Ingeniería", D: "Administrativo", E: "Ejecutivo" };

function getChasideScores(record?: ChasideAssessmentSummary | null) {
  return Object.entries(record?.scores ?? {})
    .filter(([key, value]) => key in CHASIDE_LABELS && typeof value === "number" && Number.isFinite(value))
    .map(([key, value]) => ({ label: CHASIDE_LABELS[key], score: value as number }))
    .sort((a, b) => b.score - a.score).slice(0, 3);
}

export function buildDashboardViewModel(input: { vocational?: VocationalResultViewModel | null; icfes?: IcfesAnalysisRecord | null; chaside?: ChasideAssessmentSummary | null; inProgress?: boolean; latestDate?: string }): DashboardViewModel {
  const hasVocational = Boolean(input.vocational), hasIcfes = Boolean(input.icfes), hasChaside = Boolean(input.chaside);
  const isInProgress = Boolean(input.inProgress) && !hasVocational;
  const state: DashboardState = isInProgress ? "in_progress" : hasVocational && hasIcfes && hasChaside ? "complete" : hasVocational && hasIcfes ? "vocational_icfes" : hasVocational && hasChaside ? "vocational_chaside" : hasVocational ? "vocational" : hasIcfes && hasChaside ? "icfes_chaside" : hasIcfes ? "icfes_only" : hasChaside ? "chaside_only" : "new";
  const model = input.vocational;
  const secondaryArea = model?.secondaryAreas?.[0];
  const combinationTraits = model?.combination?.traits ?? [];
  const actionLabels = model?.actions?.map(item => item.label) ?? [];
  const patterns = Array.from(new Set(combinationTraits.length ? combinationTraits : actionLabels)).slice(0, 3);
  const base = { state, hasVocational, hasIcfes, hasChaside, isInProgress, clarity: model?.clarity, primaryArea: model?.primaryArea, secondaryArea, secondaryAreas: model?.secondaryAreas ?? [], patterns, combinationTraits: combinationTraits.slice(0, 3), latestDate: input.latestDate, chasideScores: getChasideScores(input.chaside) };
  if (state === "in_progress") return { ...base, headline: "Tu mapa quedó en pausa.", description: "Puedes retomarlo cuando quieras y seguir reuniendo señales sobre lo que te mueve.", primaryCTA: { label: "Retomar evaluación", action: "assessment" } };
  if (state === "new") return { ...base, headline: "Empecemos a descubrir tu dirección.", description: "Todavía no hay información guardada sobre tu perfil. Una evaluación adaptativa puede ayudarte a encontrar tus primeras pistas.", primaryCTA: { label: "Comenzar evaluación", action: "assessment" } };
  if (state === "icfes_only") return { ...base, headline: "Ya tenemos una primera pieza de tu mapa.", description: "Tus resultados académicos están guardados. Ahora puedes contrastarlos con una exploración de intereses, habilidades y contexto.", primaryCTA: { label: "Descubrir mi perfil", action: "assessment" } };
  if (state === "chaside_only") return { ...base, headline: "Tu resultado CHASIDE ya está listo.", description: "Es una referencia inicial; el perfil adaptativo puede ayudarte a mirar tus direcciones con más contexto.", primaryCTA: { label: "Hacer evaluación adaptativa", action: "assessment" }, secondaryCTA: { label: "Ver CHASIDE", action: "chaside" } };
  if (!model) return { ...base, headline: "Tu mapa está tomando forma.", description: "Ya hay fuentes guardadas. Completa la evaluación adaptativa para recibir una dirección personalizada.", primaryCTA: { label: "Completar mi perfil", action: "assessment" } };
  const defined = model.clarity.tone === "high";
  const insight = secondaryArea ? { title: "Hay otra dirección que merece una mirada.", body: `${secondaryArea.name} aparece cerca de tu dirección principal. Compararlas puede ayudarte a entender mejor qué te atrae.`, action: "results" as const } : model.surprise ? { title: "Hay algo interesante en tu mapa.", body: model.surprise.sentence, action: "results" as const } : { title: "Hay algo que se repite en ti.", body: model.combination.sentence, action: "results" as const };
  const crossSourceInsight = hasIcfes && hasChaside ? "Tienes tres perspectivas disponibles para entender mejor tu perfil." : undefined;
  const pairInsight = hasIcfes && !hasChaside ? "Tu dirección vocacional y tu señal académica están disponibles para compararlas con calma." : hasChaside && !hasIcfes ? "Tu perfil adaptativo y CHASIDE ofrecen perspectivas distintas que puedes contrastar." : crossSourceInsight;
  return { ...base, headline: hasIcfes || hasChaside ? "Tu mapa está tomando forma." : "Esta es tu dirección actual.", description: defined ? "Tu dirección ya está bastante clara; ahora puedes explorarla con más intención." : model.clarity.sentence, primaryCTA: { label: defined ? (hasIcfes || hasChaside ? "Ver cómo encajan" : "Explorar mi dirección") : "Resolver mis dudas", action: "results" }, secondaryCTA: { label: "Actualizar mi perfil", action: "assessment" }, insight, crossSourceInsight: pairInsight };
}
