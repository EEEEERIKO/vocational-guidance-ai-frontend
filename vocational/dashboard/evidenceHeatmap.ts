import type { ChasideAssessmentSummary } from "@/lib/chasideApi";
import type { IcfesAnalysisRecord } from "@/lib/icfesApi";
import type { VocationalResultViewModel } from "@/vocational/results/viewModel";
import { CHASIDE_CATEGORIES } from "@/vocational/chaside/interpretation";

export type HeatmapSource = "Adaptativo" | "CHASIDE" | "ICFES";
export type HeatmapFilter = "ALL" | HeatmapSource | "SHARED";
export type EvidenceCell = { level: "HIGH" | "MEDIUM" | "LOW"; value?: number; note: string };
export type EvidenceRow = { id: string; label: string; cells: Partial<Record<HeatmapSource, EvidenceCell>> };
export type EvidenceHeatmapModel = { columns: HeatmapSource[]; rows: EvidenceRow[] };

const chasideNames = Object.fromEntries(CHASIDE_CATEGORIES.map(category => [category.code, category.name]));
const clean = (value: string) => value.toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function conceptFor(label: string): string {
  const value = clean(label);
  if (value.includes("tecnolog") || value.includes("logica") || value.includes("resolver")) return "Tecnología y resolución";
  if (value.includes("investig") || value.includes("ciencia") || value.includes("analiz")) return "Investigación y análisis";
  if (value.includes("persona") || value.includes("ayud") || value.includes("cuid") || value.includes("salud")) return "Personas y bienestar";
  if (value.includes("crear") || value.includes("arte") || value.includes("imag")) return "Creación y expresión";
  if (value.includes("comun") || value.includes("sociedad") || value.includes("human")) return "Comunicación y sociedad";
  if (value.includes("constru") || value.includes("espac")) return "Construcción y espacio";
  return label;
}

const level = (ratio: number): EvidenceCell["level"] => ratio >= 0.72 ? "HIGH" : ratio >= 0.42 ? "MEDIUM" : "LOW";

export function buildEvidenceHeatmap(input: { adaptive?: VocationalResultViewModel | null; chaside?: ChasideAssessmentSummary | null; icfes?: IcfesAnalysisRecord | null }): EvidenceHeatmapModel {
  const rowMap = new Map<string, EvidenceRow>();
  const columns: HeatmapSource[] = [];
  const ensureColumn = (source: HeatmapSource) => { if (!columns.includes(source)) columns.push(source); };
  const add = (label: string, source: HeatmapSource, cell: EvidenceCell) => {
    const id = clean(conceptFor(label));
    const row = rowMap.get(id) ?? { id, label: conceptFor(label), cells: {} };
    row.cells[source] = cell;
    rowMap.set(id, row);
    ensureColumn(source);
  };

  const actions = input.adaptive?.actions ?? [];
  if (actions.length) actions.slice(0, 6).forEach(item => add(item.label, "Adaptativo", { level: level(item.value / 100), value: item.value, note: "Patrón observado durante la evaluación adaptativa." }));
  const chasideEntries = Object.entries(input.chaside?.scores ?? {}).filter(([, score]) => Number.isFinite(score)).sort(([, a], [, b]) => b - a).slice(0, 6);
  const chasideMax = Math.max(...chasideEntries.map(([, score]) => score), 1);
  chasideEntries.forEach(([code, score]) => add(chasideNames[code] ?? code, "CHASIDE", { level: level(score / chasideMax), value: score, note: "Orientación e intereses dentro del instrumento CHASIDE." }));
  const subjects = (input.icfes?.subjectScores ?? []).filter(item => Number.isFinite(item.score)).sort((a, b) => b.score - a.score).slice(0, 6);
  const subjectMax = Math.max(...subjects.map(item => item.score), 1);
  subjects.forEach(item => add(item.subject, "ICFES", { level: level(item.score / subjectMax), value: item.score, note: "Desempeño académico observado; no indica interés vocacional." }));
  return { columns, rows: [...rowMap.values()].filter(row => Object.keys(row.cells).length > 0).slice(0, 10) };
}
