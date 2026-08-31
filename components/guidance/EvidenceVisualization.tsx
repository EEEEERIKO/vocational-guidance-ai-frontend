import type { ChasideAssessmentSummary } from "@/lib/chasideApi";
import type { IcfesAnalysisRecord } from "@/lib/icfesApi";
import type { VocationalResultViewModel } from "@/vocational/results/viewModel";

type Props = { adaptive?: VocationalResultViewModel | null; chaside?: ChasideAssessmentSummary | null; icfes?: IcfesAnalysisRecord | null; onNavigate?: (path: string) => void };
/** Compatibility component. The Dashboard uses the topographic map as its only visible visualization. */
export function EvidenceVisualization(_props: Props) { void _props; return null; }
