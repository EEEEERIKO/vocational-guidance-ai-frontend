import type { ChasideAssessmentSummary } from "@/lib/chasideApi";
import type { IcfesAnalysisRecord } from "@/lib/icfesApi";
import type { VocationalResultViewModel } from "@/vocational/results/viewModel";
import { buildEvidenceMap } from "./evidenceMap";

export type ProfileInsight = { title: string; body: string };

export function buildProfileInsight(input: { adaptive?: VocationalResultViewModel | null; chaside?: ChasideAssessmentSummary | null; icfes?: IcfesAnalysisRecord | null; previousAdaptive?: VocationalResultViewModel | null }): ProfileInsight | null {
  const adaptive = input.adaptive;
  if (!adaptive?.primaryArea) return null;
  const relation = buildEvidenceMap(input).relations.find(item => item.type !== "INSUFFICIENT_DATA");
  if (relation) return { title: relation.type === "CONVERGENCE" ? "Una señal que se repite" : relation.type === "COMPLEMENTARY" ? "Una perspectiva que complementa" : "Una combinación para mirar con calma", body: relation.text };
  const [first, second] = adaptive.combination.traits;
  if (first && second) return { title: "Lo que aparece con más fuerza", body: `${first} y ${second.toLowerCase()} aparecen como señales centrales alrededor de ${adaptive.primaryArea.name}.` };
  if (first) return { title: "Lo que aparece con más fuerza", body: `${first} es una señal destacada en la dirección ${adaptive.primaryArea.name}.` };
  return { title: "Lo que aparece con más fuerza", body: adaptive.primaryArea.summary };
}
