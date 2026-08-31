import type { ChasideAssessmentSummary } from "@/lib/chasideApi";
import type { IcfesAnalysisRecord } from "@/lib/icfesApi";
import type { VocationalResultViewModel } from "@/vocational/results/viewModel";
import { CHASIDE_CATEGORIES } from "@/vocational/chaside/interpretation";

export type EvidenceRelationType = "CONVERGENCE" | "COMPLEMENTARY" | "TENSION" | "INSUFFICIENT_DATA";
export type EvidenceMapState = "NO_DATA" | "ADAPTIVE_ONLY" | "CHASIDE_ONLY" | "ICFES_ONLY" | "ADAPTIVE_CHASIDE" | "ADAPTIVE_ICFES" | "CHASIDE_ICFES" | "FULL";
export type EvidenceRelation = { type: EvidenceRelationType; title: string; text: string; signals: string[]; sources: string[] };
export type EvidenceNetworkNode = { id: string; type: "SOURCE" | "SIGNAL" | "AREA"; label: string; detail: string; source?: string; score?: number; affinity?: string; clarity?: string };
export type EvidenceNetworkEdge = { from: string; to: string; relation: "SUPPORTS" | "CONNECTS" };
export type EvidenceMap = { state: EvidenceMapState; availability: { adaptive: boolean; chaside: boolean; icfes: boolean }; relations: EvidenceRelation[]; stableSignals: string[]; explorationSignals: string[]; missingSources: string[] };

const chasideNames = Object.fromEntries(CHASIDE_CATEGORIES.map((category) => [category.code, category.name]));
const adaptiveGroups: Array<{ keys: string[]; label: string; chaside: string[]; icfes: string[] }> = [
  { keys: ["Tecnología", "Ciencia", "Ingeniería", "Naturaleza"], label: "análisis y construcción de soluciones", chaside: ["I", "E"], icfes: ["matem", "cienc"] },
  { keys: ["Diseño", "Arte", "Creatividad"], label: "expresión y creatividad", chaside: ["A"], icfes: ["art", "lengua"] },
  { keys: ["Salud", "Psicología", "Educación", "Bienestar"], label: "acompañamiento y bienestar", chaside: ["S", "H"], icfes: ["social", "lengua", "cienc"] },
  { keys: ["Negocios", "Economía", "Comunicación", "Derecho"], label: "organización, comunicación e iniciativa", chaside: ["C", "D", "H"], icfes: ["lengua", "social", "matem"] },
];

const validScore = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);
const normalized = (value: string) => value.toLocaleLowerCase("es");

function topChaside(record?: ChasideAssessmentSummary | null): string[] {
  return Object.entries(record?.scores ?? {}).filter(([, value]) => validScore(value)).sort(([, a], [, b]) => b - a).slice(0, 2).map(([code]) => chasideNames[code] ?? code);
}

function topSubjects(record?: IcfesAnalysisRecord | null): string[] {
  return (record?.subjectScores ?? []).filter((item) => validScore(item.score)).sort((a, b) => b.score - a.score).slice(0, 2).map((item) => item.subject);
}

function stateOf(adaptive: boolean, chaside: boolean, icfes: boolean): EvidenceMapState {
  const count = Number(adaptive) + Number(chaside) + Number(icfes);
  if (count === 0) return "NO_DATA";
  if (count === 3) return "FULL";
  if (adaptive && chaside) return "ADAPTIVE_CHASIDE";
  if (adaptive && icfes) return "ADAPTIVE_ICFES";
  if (chaside && icfes) return "CHASIDE_ICFES";
  if (adaptive) return "ADAPTIVE_ONLY";
  if (chaside) return "CHASIDE_ONLY";
  return "ICFES_ONLY";
}

export function buildEvidenceMap(input: { adaptive?: VocationalResultViewModel | null; chaside?: ChasideAssessmentSummary | null; icfes?: IcfesAnalysisRecord | null; previousAdaptive?: VocationalResultViewModel | null }): EvidenceMap {
  const adaptive = Boolean(input.adaptive?.primaryArea);
  const chaside = Boolean(input.chaside?.scores && Object.values(input.chaside.scores).some(validScore));
  const icfes = Boolean(input.icfes?.subjectScores?.some((item) => validScore(item.score)));
  const relations: EvidenceRelation[] = [];
  const adaptiveText = input.adaptive?.primaryArea?.name ?? "";
  const adaptiveSignals = input.adaptive?.combination.traits ?? [];
  const chasideTop = topChaside(input.chaside);
  const subjects = topSubjects(input.icfes);
  const group = adaptiveGroups.find((candidate) => candidate.keys.some((key) => normalized(adaptiveText).includes(normalized(key))));
  const chasideCodes = Object.entries(input.chaside?.scores ?? {}).filter(([, score]) => validScore(score)).sort(([, a], [, b]) => b - a).slice(0, 2).map(([code]) => code);
  const matchingChasideTop = group ? chasideCodes.filter((code) => group.chaside.includes(code)).map((code) => chasideNames[code] ?? code) : [];
  const subjectText = subjects.join(" ");

  if (adaptive && chaside && group && group.chaside.some((code) => chasideCodes.includes(code))) {
    relations.push({ type: "CONVERGENCE", title: "Una señal que se repite", text: `Tu interés por ${adaptiveText.toLocaleLowerCase("es")} aparece junto con una orientación ${matchingChasideTop.join(" y ").toLocaleLowerCase("es")}. Hay señales compatibles con explorar ${group.label}.`, signals: [adaptiveText, ...matchingChasideTop], sources: ["Adaptativo", "CHASIDE"] });
  }
  if (adaptive && icfes && group && group.icfes.some((key) => normalized(subjectText).includes(key))) {
    relations.push({ type: "COMPLEMENTARY", title: "Una fortaleza que complementa", text: `Tu perfil adaptativo apunta hacia ${adaptiveText.toLocaleLowerCase("es")} y tu desempeño académico destaca ${subjects.join(" y ")}. El ICFES aporta una capacidad observada que podría ser útil al explorar ${group.label}; no indica por sí solo interés.`, signals: [adaptiveText, ...subjects], sources: ["Adaptativo", "ICFES"] });
  }
  if (adaptive && chaside && group && !group.chaside.some((code) => chasideCodes.includes(code))) {
    relations.push({ type: "TENSION", title: "Tu perfil tiene señales mixtas", text: `La evaluación adaptativa destaca ${adaptiveText.toLocaleLowerCase("es")}, mientras que CHASIDE muestra ${chasideTop.join(" y ").toLocaleLowerCase("es")}. No es un error: puede indicar una combinación que merece explorarse con experiencias concretas.`, signals: [adaptiveText, ...chasideTop], sources: ["Adaptativo", "CHASIDE"] });
  }
  if (relations.length === 0 && (adaptive && chaside || adaptive && icfes || chaside && icfes)) relations.push({ type: "INSUFFICIENT_DATA", title: "Todavía no hay una relación clara", text: "Las fuentes disponibles aportan perspectivas diferentes, pero no hay suficiente evidencia para establecer una conexión responsable entre ellas.", signals: [], sources: [] });

  const stableSignals = input.previousAdaptive && input.adaptive && input.previousAdaptive.primaryArea.name === input.adaptive.primaryArea.name ? [input.adaptive.primaryArea.name] : [];
  const explorationSignals = Array.from(new Set([...adaptiveSignals.slice(0, 2), ...chasideTop, ...subjects])).slice(0, 4);
  const missingSources = [!adaptive && "evaluación adaptativa", !chaside && "CHASIDE", !icfes && "ICFES"].filter((value): value is string => Boolean(value));
  return { state: stateOf(adaptive, chaside, icfes), availability: { adaptive, chaside, icfes }, relations, stableSignals, explorationSignals, missingSources };
}

export function buildEvidenceNetwork(input: { adaptive?: VocationalResultViewModel | null; chaside?: ChasideAssessmentSummary | null; icfes?: IcfesAnalysisRecord | null }) {
  const nodes: EvidenceNetworkNode[] = [];
  const edges: EvidenceNetworkEdge[] = [];
  const areas = input.adaptive?.topAreas.slice(0, 4) ?? [];
  const addSource = (id: string, label: string, detail: string, available: boolean) => { if (available) nodes.push({ id, type: "SOURCE", label, detail }); };
  addSource("source-adaptive", "Adaptativo", "Señales de afinidad y patrones observados durante la evaluación.", Boolean(input.adaptive?.primaryArea));
  addSource("source-chaside", "CHASIDE", "Intereses y orientación dentro del instrumento.", Boolean(input.chaside?.scores && Object.values(input.chaside.scores).some(validScore)));
  addSource("source-icfes", "ICFES", "Desempeño académico; no representa interés vocacional.", Boolean(input.icfes?.subjectScores?.some(item => validScore(item.score))));
  areas.forEach((area, index) => nodes.push({ id: `area-${area.area}`, type: "AREA", label: area.name, detail: `${area.affinityLabel} dentro de esta evaluación.`, affinity: area.affinityLabel, clarity: getHumanLabel(area.clarity), score: index === 0 ? area.percentage : undefined }));
  if (input.adaptive?.primaryArea) {
    edges.push({ from: "source-adaptive", to: `area-${input.adaptive.primaryArea.area}`, relation: "SUPPORTS" });
    input.adaptive.combination.traits.slice(0, 3).forEach((signal, index) => { const id = `signal-adaptive-${index}`; nodes.push({ id, type: "SIGNAL", label: signal, detail: "Señal observada en tu evaluación adaptativa.", source: "Adaptativo" }); edges.push({ from: "source-adaptive", to: id, relation: "SUPPORTS" }); edges.push({ from: id, to: `area-${input.adaptive!.primaryArea.area}`, relation: "CONNECTS" }); });
  }
  const topChasideEntries = Object.entries(input.chaside?.scores ?? {}).filter(([, score]) => validScore(score)).sort(([, a], [, b]) => b - a).slice(0, 2);
  topChasideEntries.forEach(([code, score], index) => { const id = `signal-chaside-${index}`; nodes.push({ id, type: "SIGNAL", label: `${chasideNames[code] ?? code} · ${score}`, detail: "Presencia relativa dentro de tus respuestas CHASIDE.", source: "CHASIDE", score }); if (input.chaside && areas[0]) edges.push({ from: "source-chaside", to: id, relation: "SUPPORTS" }); });
  const topSubjects = (input.icfes?.subjectScores ?? []).filter(item => validScore(item.score)).sort((a, b) => b.score - a.score).slice(0, 2);
  topSubjects.forEach((item, index) => { const id = `signal-icfes-${index}`; nodes.push({ id, type: "SIGNAL", label: `${item.subject} · ${item.score}`, detail: "Desempeño académico observado en ICFES; no indica interés.", source: "ICFES", score: item.score }); if (input.icfes && areas[0]) edges.push({ from: "source-icfes", to: id, relation: "SUPPORTS" }); });
  return { nodes, edges };
}

function getHumanLabel(value: number): string { if (value >= 90) return "Muy alta"; if (value >= 70) return "Alta"; if (value >= 45) return "Moderada"; if (value >= 25) return "Emergente"; return "Menor presencia"; }
