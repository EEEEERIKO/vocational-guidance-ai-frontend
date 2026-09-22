"use client";

import { useCallback, useEffect, useMemo, useState, type ChangeEvent, type ReactNode } from "react";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { motion } from "@/components/guidance/motion";
import { AppShellHeader } from "@/components/guidance/AppShellHeader";
import { ArrowRight, BookOpen, Brain, Check, Circle, Compass, Lightbulb } from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { Card } from "@/components/guidance/ui/card";
import { authService } from "@/lib/auth/authService";
import { getMyAssessments, getVocationalResults, type AssessmentRecord } from "@/lib/assessmentApi";
import { getMyChasideAssessments, type ChasideAssessmentSummary } from "@/lib/chasideApi";
import { analyzeIcfesReport, getLatestIcfesReport, type IcfesAnalysisRecord } from "@/lib/icfesApi";
import { buildVocationalResultViewModel, type VocationalResultViewModel } from "@/vocational/results/viewModel";
import { buildDashboardViewModel, type DashboardViewModel } from "@/vocational/dashboard/viewModel";
import { recordUserActivity } from "@/lib/feedbackEligibility";
import { markFeedbackPromptShown, shouldShowFeedback } from "@/lib/feedbackEligibility";

const displayName = () => authService.getUser()?.name?.trim() || authService.getUser()?.email?.split("@")[0] || "estudiante";
function Section({ title, children }: { title: string; children: ReactNode }) { return <section className="mt-10"><h2 className="mb-4 text-xl font-bold text-white md:text-2xl">{title}</h2>{children}</section>; }
function Source({ label, available }: { label: string; available: boolean }) { return <span className="flex items-center gap-2 text-sm text-purple-100/70"><span className={available ? "text-emerald-300" : "text-purple-100/30"}>{available ? <Check className="h-4 w-4" /> : <Circle className="h-4 w-4" />}</span>{label}</span>; }
function ErrorNotice({ message, onRetry }: { message: string; onRetry: () => void }) { return <div className="rounded-2xl border border-amber-300/20 bg-amber-300/10 p-4 text-sm text-amber-100"><p>{message}</p><Button variant="ghost" onClick={onRetry} className="mt-2 px-0 text-amber-100 hover:bg-transparent hover:text-white">Reintentar <ArrowRight className="ml-2 h-4 w-4" /></Button></div>; }

const DASHBOARD_CACHE_KEY = "orientaai-dashboard-cache-v1";
type DashboardCache = { assessments: AssessmentRecord[]; chaside: ChasideAssessmentSummary | null; icfes: IcfesAnalysisRecord | null; vocational: VocationalResultViewModel | null; savedAt: number };
function readDashboardCache(): DashboardCache | null { if (typeof window === "undefined") return null; try { const value = JSON.parse(sessionStorage.getItem(DASHBOARD_CACHE_KEY) ?? "null") as DashboardCache | null; return value?.savedAt ? value : null; } catch { return null; } }
function writeDashboardCache(value: Omit<DashboardCache, "savedAt">) { try { sessionStorage.setItem(DASHBOARD_CACHE_KEY, JSON.stringify({ ...value, savedAt: Date.now() })); } catch { /* La caché es opcional. */ } }

export function Dashboard() {
  const navigate = useNavigate();
  const [assessments, setAssessments] = useState<AssessmentRecord[]>(() => readDashboardCache()?.assessments ?? []);
  const [chaside, setChaside] = useState<ChasideAssessmentSummary | null>(() => readDashboardCache()?.chaside ?? null);
  const [icfes, setIcfes] = useState<IcfesAnalysisRecord | null>(() => readDashboardCache()?.icfes ?? null);
  const [vocational, setVocational] = useState<VocationalResultViewModel | null>(() => readDashboardCache()?.vocational ?? null);
  const [loading, setLoading] = useState(() => !readDashboardCache());
  const [sourceErrors, setSourceErrors] = useState({ adaptive: false, icfes: false, chaside: false });
  const [reload, setReload] = useState(0);
  const [icfesFile, setIcfesFile] = useState<File | null>(null);
  const [icfesLoading, setIcfesLoading] = useState(false);
  const [icfesError, setIcfesError] = useState("");

  useEffect(() => {
    let active = true;
    const cached = readDashboardCache();
    (async () => {
      const responses = await Promise.allSettled([getMyAssessments(), getLatestIcfesReport(), getMyChasideAssessments()]);
      if (!active) return;
      const adaptive = responses[0].status === "fulfilled" ? responses[0].value : cached?.assessments ?? [];
      const latestIcfes = responses[1].status === "fulfilled" ? responses[1].value : cached?.icfes ?? null;
      const legacy = responses[2].status === "fulfilled" ? responses[2].value : cached?.chaside ? [cached.chaside] : [];
      const latestChaside = legacy.find(item => item.status === "PROCESSED") ?? legacy[0] ?? null;
      setAssessments(adaptive); setIcfes(latestIcfes); setChaside(latestChaside);
      setSourceErrors({ adaptive: responses[0].status === "rejected", icfes: responses[1].status === "rejected", chaside: responses[2].status === "rejected" });
      const completed = adaptive.find(item => item.status.toUpperCase() === "COMPLETED" && (item.vocationalProfile || item.vocationalResults));
      let resolvedVocational: VocationalResultViewModel | null = null;
      if (completed) {
        try {
          const persisted = completed.vocationalProfile && completed.vocationalResults?.length ? { profile: completed.vocationalProfile, results: completed.vocationalResults } : await getVocationalResults(completed.id);
          if (persisted.profile) resolvedVocational = buildVocationalResultViewModel(persisted.profile, persisted.results);
        } catch { resolvedVocational = cached?.vocational ?? null; setSourceErrors(current => ({ ...current, adaptive: true })); }
      } else resolvedVocational = cached?.vocational ?? null;
      setVocational(resolvedVocational);
      writeDashboardCache({ assessments: adaptive, chaside: latestChaside, icfes: latestIcfes, vocational: resolvedVocational });
      if (shouldShowFeedback("PLATFORM_GENERAL", undefined, true)) {
        markFeedbackPromptShown("PLATFORM_GENERAL");
        window.dispatchEvent(new CustomEvent("app:feedback-invitation", { detail: { context: "PLATFORM_GENERAL", title: "¿Cómo te está resultando OrientaAI?", description: "Tu experiencia nos ayuda a entender qué funciona y qué podemos mejorar." } }));
      }
      setLoading(false);
    })();
    return () => { active = false; };
  }, [reload]);

  const inProgress = assessments.some(item => item.status.toUpperCase() === "IN_PROGRESS");
  const latestDate = useMemo(() => [assessments[0]?.updatedAt, icfes?.createdAt, chaside?.createdAt].filter(Boolean).sort().at(-1), [assessments, icfes, chaside]);
  const model = useMemo(() => buildDashboardViewModel({ vocational, icfes, chaside, inProgress, latestDate }), [vocational, icfes, chaside, inProgress, latestDate]);
  const go = (action: DashboardViewModel["primaryCTA"]["action"]) => navigate(action === "assessment" ? (inProgress ? "/questionnaire" : "/onboarding") : action === "chaside" ? "/chaside" : "/results");
  const retry = useCallback(() => { setLoading(!assessments.length && !vocational && !chaside && !icfes); setReload(value => value + 1); }, [assessments.length, vocational, chaside, icfes]);
  const upload = async () => {
    if (!icfesFile) { setIcfesError("Selecciona un PDF de ICFES antes de analizarlo."); return; }
    try { setIcfesLoading(true); setIcfesError(""); const analyzed = await analyzeIcfesReport(icfesFile); setIcfes(analyzed); writeDashboardCache({ assessments, chaside, icfes: analyzed, vocational }); recordUserActivity("ICFES_ANALYZED"); setIcfesFile(null); } catch (e) { setIcfesError(e instanceof Error ? e.message : "No pudimos analizar tu PDF."); } finally { setIcfesLoading(false); }
  };

  return <div className="min-h-screen overflow-x-hidden"><AppShellHeader active="dashboard" /><main className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 md:pt-12">
    <motion.header initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8"><p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">Tu espacio de orientación</p><h1 className="text-4xl font-black tracking-tight text-white md:text-6xl">Hola, {displayName()} <span aria-hidden="true">👋</span></h1><p className="mt-4 max-w-2xl text-lg text-purple-100/70">{loading ? "Estamos preparando tu mapa." : model.description}</p></motion.header>
    {sourceErrors.adaptive && <div className="mb-5"><ErrorNotice message="No pudimos cargar tu perfil vocacional ahora." onRetry={retry} /></div>}
    <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-gradient-to-br from-cyan-400/15 via-purple-500/15 to-transparent p-6 md:p-10"><div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center"><div><p className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-200"><Compass className="h-4 w-4" />{model.primaryArea ? "Tu dirección actual" : "Tu mapa"}</p><h2 className="max-w-2xl text-3xl font-black text-white md:text-5xl">{loading ? "Cargando tu mapa..." : model.headline}</h2><p className="mt-4 max-w-xl leading-relaxed text-purple-100/75">{loading ? "Consultando tus resultados guardados." : model.description}</p><div className="mt-7 flex flex-wrap gap-3"><Button onClick={() => go(model.primaryCTA.action)} className="bg-cyan-300 text-slate-950 hover:bg-cyan-200">{model.primaryCTA.label}<ArrowRight className="ml-2 h-4 w-4" /></Button>{model.secondaryCTA && <Button variant="outline" onClick={() => go(model.secondaryCTA!.action)} className="border-white/20 text-white hover:bg-white/10">{model.secondaryCTA.label}</Button>}</div></div>{model.primaryArea && <div className="rounded-3xl border border-white/10 bg-slate-950/30 p-6 text-center"><div className="text-6xl font-black text-cyan-200">{model.primaryArea.percentage}%</div><p className="mt-1 text-sm text-cyan-100/75">Afinidad por</p><p className="mt-2 max-w-[190px] font-bold text-white">{model.primaryArea.name}</p><p className="mt-3 text-xs text-purple-100/55">{model.clarity?.label}</p></div>}</div></motion.section>
    {!loading && !model.hasVocational && <p className="mt-4 text-center text-sm text-purple-100/55">También puedes sumar ICFES o CHASIDE cuando quieras; no son obligatorios.</p>}
    {!loading && model.primaryArea && <><div className="grid gap-5 md:grid-cols-2"><Section title="Lo que más se repite en ti"><Card className="border-white/10 bg-white/[0.06] p-6"><div className="flex flex-wrap gap-3">{model.patterns.map(pattern => <span key={pattern} className="rounded-2xl bg-purple-400/15 px-4 py-3 font-semibold text-white"><Brain className="mr-2 inline h-4 w-4 text-cyan-200" />{pattern}</span>)}</div><p className="mt-5 text-sm leading-relaxed text-purple-100/70">{vocational?.combination.sentence}</p></Card></Section><Section title="¿Qué tan claro está tu perfil?"><Card className="border-white/10 bg-white/[0.06] p-6"><div className="flex items-center gap-3"><span className={`h-3 w-3 rounded-full ${model.clarity?.tone === "high" ? "bg-emerald-300" : "bg-amber-300"}`} /><h3 className="text-xl font-bold text-white">{model.clarity?.label}</h3></div><p className="mt-4 text-sm leading-relaxed text-purple-100/70">{model.clarity?.sentence}</p></Card></Section></div><Section title="Una combinación que vale la pena mirar"><div className="relative flex min-h-[180px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-slate-950/30 p-6"><div className="absolute h-32 w-32 rounded-full border border-cyan-300/20" />{model.combinationTraits.map((trait, index) => <div key={trait} className="absolute flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-2 text-sm font-semibold text-white" style={{ transform: `translate(${(index - (model.combinationTraits.length - 1) / 2) * 120}px, ${index % 2 ? 52 : -52}px)` }}><span className="h-2 w-2 rounded-full bg-cyan-200" />{trait}</div>)}</div></Section>{model.insight && <Section title="Algo que podrías descubrir"><Card className="border-amber-300/20 bg-amber-300/10 p-6"><div className="flex gap-4"><Lightbulb className="h-7 w-7 shrink-0 text-amber-200" /><div><h3 className="font-bold text-white">{model.insight.title}</h3><p className="mt-2 text-sm leading-relaxed text-amber-50/80">{model.insight.body}</p><Button variant="ghost" onClick={() => go(model.insight!.action ?? "results")} className="mt-3 px-0 text-amber-100 hover:bg-transparent hover:text-white">Mirarlo con más detalle <ArrowRight className="ml-2 inline h-4 w-4" /></Button></div></div></Card></Section>}</>}
    {!loading && <Section title="Lo que ya sabemos"><div className="grid gap-5 md:grid-cols-2">{model.hasIcfes ? <Card className="border-white/10 bg-white/[0.06] p-6"><div className="flex items-start justify-between"><div><p className="flex items-center gap-2 text-sm font-semibold text-emerald-200"><BookOpen className="h-4 w-4" /> ICFES</p><p className="mt-3 text-4xl font-black text-white">{icfes?.globalScore}<span className="text-lg text-purple-100/50"> / 500</span></p><p className="mt-1 text-sm text-purple-100/60">{icfes?.globalPercentile !== null && icfes?.globalPercentile !== undefined ? `Percentil ${icfes.globalPercentile}` : "Percentil no identificado"}</p></div><div className="text-right text-xs text-purple-100/55">{icfes?.strengths[0] && <><span className="block text-emerald-200">Fortaleza</span>{icfes.strengths[0].subject}</>}{icfes?.weaknesses[0] && <><span className="mt-3 block text-amber-200">A potenciar</span>{icfes.weaknesses[0].subject}</>}</div></div><div className="mt-5 flex flex-wrap gap-2">{icfes?.subjectScores.slice(0, 4).map(item => <span key={item.subject} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-purple-100/75">{item.subject}: {item.score}</span>)}</div><div className="mt-5 flex flex-wrap gap-3"><Button variant="ghost" className="px-0 text-cyan-200 hover:bg-transparent" onClick={() => document.getElementById("icfes-update")?.scrollIntoView({ behavior: "smooth" })}>Actualizar <ArrowRight className="ml-2 h-4 w-4" /></Button></div>{sourceErrors.icfes && <p className="mt-3 text-sm text-amber-100">No pudimos actualizar este dato ahora.</p>}</Card> : <Card className="border-white/10 bg-white/[0.04] p-6"><BookOpen className="h-7 w-7 text-emerald-300" /><h3 className="mt-3 font-bold text-white">Tu rendimiento académico</h3><p className="mt-2 text-sm text-purple-100/65">Todavía no has añadido tus resultados ICFES.</p></Card>}{model.hasChaside ? <Card className="border-white/10 bg-white/[0.06] p-6"><p className="flex items-center gap-2 text-sm font-semibold text-purple-200"><Compass className="h-4 w-4" /> CHASIDE</p><div className="mt-4 flex flex-wrap gap-3">{model.chasideScores.map(item => <span key={item.label} className="rounded-2xl bg-purple-300/10 px-4 py-3 text-sm text-white">{item.label}: <strong>{item.score}</strong></span>)}</div><p className="mt-4 text-xs text-purple-100/55">Referencia complementaria, no un perfil definitivo.</p></Card> : <Card className="border-white/10 bg-white/[0.04] p-6"><Compass className="h-7 w-7 text-purple-300" /><h3 className="mt-3 font-bold text-white">¿Quieres otra perspectiva?</h3><p className="mt-2 text-sm text-purple-100/65">Puedes realizar CHASIDE como referencia complementaria.</p><Button variant="ghost" onClick={() => navigate("/chaside")} className="mt-3 px-0 text-purple-200 hover:bg-transparent">Hacer CHASIDE <ArrowRight className="ml-2 h-4 w-4" /></Button></Card>}</div></Section>}
    {!loading && model.hasVocational && (model.hasIcfes || model.hasChaside) && <Section title="Cómo encajan tus perspectivas"><Card className="border-white/10 bg-white/[0.06] p-6"><div className="flex flex-wrap items-center justify-center gap-4 text-center"><span className="rounded-2xl bg-cyan-300/15 px-4 py-3 font-semibold text-cyan-100">Vocacional<br /><small className="text-xs text-cyan-100/60">{model.primaryArea?.name}</small></span>{model.hasIcfes && <><span className="text-2xl text-white/40">+</span><span className="rounded-2xl bg-emerald-300/15 px-4 py-3 font-semibold text-emerald-100">ICFES<br /><small className="text-xs text-emerald-100/60">señal académica</small></span></>}{model.hasChaside && <><span className="text-2xl text-white/40">+</span><span className="rounded-2xl bg-purple-300/15 px-4 py-3 font-semibold text-purple-100">CHASIDE<br /><small className="text-xs text-purple-100/60">referencia</small></span></>}</div><p className="mt-5 text-center text-sm text-purple-100/70">{model.crossSourceInsight}</p></Card></Section>}
    {!loading && <Section title="Fuentes de tu mapa"><Card className="border-white/10 bg-white/[0.06] p-5"><div className="flex flex-wrap gap-x-8 gap-y-3"><Source label="Perfil vocacional" available={model.hasVocational} /><Source label="Resultados ICFES" available={model.hasIcfes} /><Source label="CHASIDE" available={model.hasChaside} /></div><p className="mt-4 text-xs text-purple-100/50">Puedes añadir otra fuente cuando te resulte útil; ninguna es obligatoria.</p></Card></Section>}
    {!loading && <Section title={icfes ? "Actualizar tus resultados" : "Añadir resultados ICFES"}><Card id="icfes-update" className="border-white/10 bg-white/[0.06] p-6"><div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"><div><p className="font-semibold text-white">{icfes ? "Mantén esta señal al día." : "Puedes sumar esta señal académica."}</p><p className="mt-1 text-sm text-purple-100/60">Analizamos el PDF y guardamos solo un resumen útil.</p></div><div className="flex flex-wrap items-center gap-3"><label htmlFor="dashboard-icfes" className="cursor-pointer rounded-xl border border-dashed border-cyan-300/40 px-4 py-2 text-sm text-cyan-100">{icfesFile ? icfesFile.name : "Seleccionar PDF"}</label><input id="dashboard-icfes" type="file" accept="application/pdf,.pdf" className="hidden" onChange={(event: ChangeEvent<HTMLInputElement>) => { setIcfesFile(event.target.files?.[0] ?? null); setIcfesError(""); }} /><Button onClick={upload} disabled={!icfesFile || icfesLoading} className="bg-cyan-300 text-slate-950">{icfesLoading ? "Analizando..." : icfes ? "Actualizar" : "Analizar"}</Button></div></div>{icfesError && <p className="mt-3 text-sm text-red-200">{icfesError}</p>}</Card></Section>}
    {inProgress && <div className="mt-10 rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-5"><p className="font-semibold text-white">Tu evaluación está en pausa.</p><p className="mt-1 text-sm text-purple-100/70">Puedes seguir desde la última pregunta respondida.</p><Button variant="ghost" onClick={() => navigate("/questionnaire")} className="mt-2 px-0 text-cyan-200 hover:bg-transparent">Retomar evaluación <ArrowRight className="ml-2 h-4 w-4" /></Button></div>}
  </main></div>;
}
