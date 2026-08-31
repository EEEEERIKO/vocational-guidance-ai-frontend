import type { VocationalResultViewModel } from "@/vocational/results/viewModel";

export type TopographicArea = {
  areaId: string;
  label: string;
  affinity: number;
  clarity: number;
  affinityLabel: string;
  clarityLabel: string;
  rank: number;
  signals: string[];
};

export function buildTopographicAreas(adaptive?: VocationalResultViewModel | null): TopographicArea[] {
  return (adaptive?.topAreas ?? []).slice(0, 4).map((area, index) => ({
    areaId: area.area,
    label: area.name,
    affinity: area.percentage,
    clarity: area.clarity,
    affinityLabel: area.affinityLabel,
    clarityLabel: area.clarity >= 70 ? "Alta" : area.clarity >= 45 ? "Moderada" : "En construcción",
    rank: index + 1,
    signals: area.traits.slice(0, 3),
  }));
}
