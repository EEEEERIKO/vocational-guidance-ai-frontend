import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { Card } from "@/components/guidance/ui/card";
import type { ChasideAssessmentSummary } from "@/lib/chasideApi";
import type { IcfesAnalysisRecord } from "@/lib/icfesApi";
import type { VocationalResultViewModel } from "@/vocational/results/viewModel";
import { buildEvidenceMap } from "@/vocational/dashboard/evidenceMap";
import { TopographicMap } from "@/components/guidance/TopographicMap";

type Props = { adaptive?: VocationalResultViewModel | null; chaside?: ChasideAssessmentSummary | null; icfes?: IcfesAnalysisRecord | null; previousAdaptive?: VocationalResultViewModel | null; onNavigate: (path: string) => void };
export function EvidenceMapSection({ adaptive, chaside, icfes, previousAdaptive, onNavigate }: Props) {
  const map = buildEvidenceMap({ adaptive, chaside, icfes, previousAdaptive });
  const hasAny = Object.values(map.availability).some(Boolean);
  const hasMultiple = Object.values(map.availability).filter(Boolean).length > 1;
  if (!hasAny) return <section className="mt-10"><Card className="border-cyan-300/20 bg-gradient-to-br from-cyan-300/10 to-purple-400/10 p-6 md:p-8"><Sparkles className="h-7 w-7 text-cyan-200" /><h2 className="mt-4 text-2xl font-bold text-white">Tu mapa todavía está vacío</h2><p className="mt-2 max-w-xl text-sm leading-6 text-purple-100/70">Completa una evaluación para empezar a reunir señales sobre tus intereses, preferencias y desempeño académico.</p><Button onClick={() => onNavigate("/onboarding")} className="mt-5 bg-cyan-300 text-slate-950">Comenzar evaluación <ArrowRight className="ml-2 h-4 w-4" /></Button></Card></section>;
  return <section className="mt-10"><div className="mb-4"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200">Explora tu perfil</p><h2 className="mt-1 text-2xl font-bold text-white md:text-3xl">{hasMultiple ? "Mapa de posibilidades" : "Tu primera señal"}</h2><p className="mt-2 max-w-2xl text-sm text-purple-100/65">Áreas, señales y fuentes se muestran como perspectivas relacionadas, no como una nota global.</p></div><Card className="border-white/10 bg-white/[0.04] p-5 md:p-7"><TopographicMap adaptive={adaptive} chaside={chaside} icfes={icfes} previousAdaptive={previousAdaptive} onNavigate={onNavigate} /></Card></section>;
}
