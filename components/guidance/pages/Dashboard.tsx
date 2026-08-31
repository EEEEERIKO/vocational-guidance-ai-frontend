"use client";

import { useEffect, useMemo, useState, type ChangeEvent } from "react";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { motion } from "@/components/guidance/motion";
import { AppShellHeader } from "@/components/guidance/AppShellHeader";
import {
  Brain,
  History,
  TrendingUp,
  Award,
  Target,
  Calendar,
  FileText,
  AlertTriangle,
  Plus,
  ArrowRight,
  Eye,
  ClipboardList,
  Upload,
  BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { Card } from "@/components/guidance/ui/card";
import { Progress } from "@/components/guidance/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/guidance/ui/tabs";
import { authService } from "@/lib/auth/authService";
import {
  getMyAssessments,
  getVocationalResults,
  type AssessmentRecord,
} from "@/lib/assessmentApi";
import { buildVocationalResultViewModel, type VocationalResultViewModel } from "@/vocational/results/viewModel";
import { VOCATIONAL_AREAS } from "@/vocational/types";
import {
  analyzeIcfesReport,
  getLatestIcfesReport,
  type IcfesAnalysisRecord,
} from "@/lib/icfesApi";

type HistoryItem = {
  id: string;
  type: string;
  date: string;
  topArea?: string;
  score?: number;
};

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));

const getDisplayName = () => {
  const user = authService.getUser();
  const fallback = user?.email?.split("@")[0] || "estudiante";
  return user?.name?.trim() || fallback;
};

export function Dashboard() {
  const navigate = useNavigate();
  const [assessments, setAssessments] = useState<AssessmentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [vocationalModel, setVocationalModel] = useState<VocationalResultViewModel | null>(null);
  const [icfesFile, setIcfesFile] = useState<File | null>(null);
  const [icfesFileName, setIcfesFileName] = useState("");
  const [icfesAnalysis, setIcfesAnalysis] = useState<IcfesAnalysisRecord | null>(null);
  const [icfesLoading, setIcfesLoading] = useState(false);
  const [icfesError, setIcfesError] = useState("");

  useEffect(() => {
    const loadAssessments = async () => {
      try {
        const [assessmentData, icfesData] = await Promise.all([
          getMyAssessments(),
          getLatestIcfesReport().catch(() => null),
        ]);

        setAssessments(assessmentData);
        setIcfesAnalysis(icfesData);

        const latestVocational = assessmentData.find(
          (assessment) => assessment.assessmentType === "VOCATIONAL_AREAS" || Boolean(assessment.vocationalResults),
        );
        if (latestVocational) {
          let profile = latestVocational.vocationalProfile;
          let results = latestVocational.vocationalResults;
          if (!profile || !results?.length) {
            const persisted = await getVocationalResults(latestVocational.id);
            profile = persisted.profile;
            results = persisted.results;
          }
          if (profile) setVocationalModel(buildVocationalResultViewModel(profile, results));
        }
      } catch {
        setError("No pudimos cargar tu historial de evaluaciones.");
      } finally {
        setLoading(false);
      }
    };

    loadAssessments();
  }, []);

  const vocationalAssessments = assessments.filter(
    (assessment) => assessment.assessmentType === "VOCATIONAL_AREAS" || Boolean(assessment.vocationalResults),
  );

  const historyItems: HistoryItem[] = useMemo(
    () =>
      vocationalAssessments.map((assessment) => {
        const topArea = assessment.vocationalResults?.[0];

        return {
          id: assessment.id,
          type: "Orientación Vocacional",
          date: formatDate(assessment.createdAt),
          topArea: topArea?.area,
        };
      }),
    [vocationalAssessments],
  );

  const uniqueTopAreas = new Set(
    vocationalAssessments.flatMap((assessment) => assessment.vocationalResults?.map((result) => result.area) ?? []),
  ).size;

  const progressMetrics = [
    {
      label: "Tests completados",
      value: vocationalAssessments.length,
      icon: FileText,
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Áreas detectadas",
      value: uniqueTopAreas,
      icon: Target,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Patrones destacados",
      value: vocationalModel?.actions.length ?? 0,
      icon: Brain,
      color: "from-green-500 to-emerald-500",
    },
    {
      label: "Afinidad principal",
      value: vocationalModel?.primaryArea.percentage ?? 0,
      icon: TrendingUp,
      color: "from-yellow-500 to-orange-500",
    },
  ];

  const handleIcfesFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setIcfesFile(file ?? null);
    setIcfesFileName(file?.name ?? "");
    setIcfesError("");
  };

  const handleIcfesUpload = async () => {
    if (!icfesFile) {
      setIcfesError("Selecciona un PDF de ICFES antes de analizarlo.");
      return;
    }

    try {
      setIcfesLoading(true);
      setIcfesError("");
      const report = await analyzeIcfesReport(icfesFile);
      // Re-fetch latest persisted analysis from server to ensure we display the stored record
      const persisted = await getLatestIcfesReport().catch(() => null);
      setIcfesAnalysis(persisted ?? report);
      setIcfesFile(null);
      setIcfesFileName("");
      try {
        const storageKey = 'appFeedbackPromptShown';
        if (!window.localStorage.getItem(storageKey)) {
          window.dispatchEvent(new CustomEvent('app:show-feedback-prompt', { detail: { source: 'ICFES' } }));
          window.localStorage.setItem(storageKey, '1');
        }
      } catch {
        // ignore
      }
    } catch (uploadError) {
      setIcfesError(uploadError instanceof Error ? uploadError.message : "No pudimos analizar tu PDF de ICFES.");
    } finally {
      setIcfesLoading(false);
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden">
      <AppShellHeader active="dashboard" />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Bienvenido de nuevo, {getDisplayName()} 👋
          </h1>
          <p className="text-xl text-purple-200/70">
            Aquí está tu progreso y tus últimos resultados procesados por el motor heurístico
          </p>
        </motion.div>

        {error && (
          <div className="mb-8 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-200">
            {error}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {progressMetrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-6 rounded-2xl hover:border-purple-500/40 transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <metric.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-white mb-1">{loading ? "..." : metric.value}</div>
                <div className="text-sm text-purple-300">{metric.label}</div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-12"
        >
          <Card
            className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl border-purple-500/30 p-8 rounded-2xl hover:border-purple-500/50 transition-all cursor-pointer group"
            onClick={() => navigate("/onboarding")}
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Plus className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Nueva evaluación</h3>
            <p className="text-sm text-purple-200/70 mb-4">
              Realiza una nueva evaluación para recalcular tus recomendaciones con tus respuestas actuales
            </p>
            <div className="flex items-center text-purple-300 group-hover:text-white transition-colors">
              <span className="text-sm font-semibold">Comenzar</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </Card>

          <Card
            className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-xl border-blue-500/30 p-8 rounded-2xl hover:border-blue-500/50 transition-all cursor-pointer group"
            onClick={() => navigate("/results")}
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Eye className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Ver resultados</h3>
            <p className="text-sm text-purple-200/70 mb-4">
              Revisa tu último análisis vocacional generado por el motor heurístico
            </p>
            <div className="flex items-center text-blue-300 group-hover:text-white transition-colors">
              <span className="text-sm font-semibold">Ver ahora</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </Card>

          <Card
            className="bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 backdrop-blur-xl border-emerald-500/30 p-8 rounded-2xl hover:border-emerald-500/50 transition-all cursor-pointer group"
            onClick={() => navigate("/chaside")}
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <ClipboardList className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Hacer Test CHASIDE</h3>
            <p className="text-sm text-purple-200/70 mb-4">
              Completa el test clásico para guardar un análisis vocacional en tu historial.
            </p>
            <div className="flex items-center text-emerald-300 group-hover:text-white transition-colors">
              <span className="text-sm font-semibold">Iniciar test</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-xl border-yellow-500/30 p-8 rounded-2xl hover:border-yellow-500/50 transition-all cursor-pointer group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Análisis de riesgo</h3>
            <p className="text-sm text-purple-200/70 mb-4">
              Próximamente podrás ver también tu análisis de riesgo académico
            </p>
            <div className="flex items-center text-yellow-300 group-hover:text-white transition-colors">
              <span className="text-sm font-semibold">Próximamente</span>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 backdrop-blur-xl border-cyan-500/30 p-6 sm:p-8 rounded-2xl hover:border-cyan-500/50 transition-all group md:col-span-2 xl:col-span-4 overflow-hidden">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Upload className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-white mb-2">Sube aquí tus ICFES</h3>
                <p className="text-sm md:text-base text-cyan-100/80 leading-relaxed">
                  Este apartado analiza tu PDF de ICFES en memoria, guarda solo el resumen útil y afina tus recomendaciones de carrera con tu puntaje real.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-cyan-100/80">
                  <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5">
                    <BadgeCheck className="w-4 h-4" />
                    Solo PDF del reporte
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5">
                    <BadgeCheck className="w-4 h-4" />
                    Sin guardar el archivo completo
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-950/30 p-4 sm:p-5 lg:min-w-[300px]">
                <label
                  htmlFor="icfes-upload"
                  className="cursor-pointer rounded-xl border border-dashed border-cyan-400/40 bg-cyan-500/10 px-4 py-5 text-center text-sm text-cyan-100 transition-colors hover:border-cyan-300 hover:bg-cyan-500/15"
                >
                  <Upload className="mx-auto mb-2 h-5 w-5" />
                  Haz clic para seleccionar tu archivo
                </label>
                <input
                  id="icfes-upload"
                  type="file"
                  accept="application/pdf,.pdf"
                  className="hidden"
                  onChange={handleIcfesFileChange}
                />
                <div className="min-h-10 rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3 text-sm text-purple-100/80">
                  {icfesFileName ? `Archivo listo: ${icfesFileName}` : "Todavía no has seleccionado ningún archivo."}
                </div>
                <Button
                  onClick={handleIcfesUpload}
                  disabled={icfesLoading || !icfesFile}
                  className="bg-gradient-to-r from-cyan-500 to-emerald-500 text-white hover:from-cyan-600 hover:to-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {icfesLoading ? "Analizando PDF..." : "Analizar ICFES"}
                </Button>
                {icfesError && <p className="text-sm text-red-200">{icfesError}</p>}
              </div>
            </div>

            {icfesAnalysis ? (
              <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-white/10 bg-slate-950/30 p-5">
                  <div className="text-sm text-cyan-100/70 mb-2">Puntaje global</div>
                  <div className="text-4xl font-bold text-white mb-2">{icfesAnalysis.globalScore}</div>
                  <div className="text-sm text-cyan-100/70">
                    {icfesAnalysis.globalPercentile !== null
                      ? `Percentil nacional ${icfesAnalysis.globalPercentile}`
                      : "Percentil nacional no identificado"}
                  </div>
                  <div className="mt-4 text-sm text-purple-100/80">
                    {icfesAnalysis.summary}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-950/30 p-5">
                  <div className="text-sm text-cyan-100/70 mb-4">Fortalezas</div>
                  <div className="space-y-3">
                    {icfesAnalysis.strengths.map((item) => (
                      <div key={item.subject} className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-3">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <div className="font-semibold text-white">{item.subject}</div>
                            <div className="text-sm text-emerald-100/80">{item.insight}</div>
                          </div>
                          <div className="text-right text-sm text-emerald-200">
                            <div className="font-bold">{item.score}/100</div>
                            <div>{item.percentile !== null ? `P${item.percentile}` : 'Sin percentil'}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-950/30 p-5">
                  <div className="text-sm text-cyan-100/70 mb-4">Flaquezas y enfoque</div>
                  <div className="space-y-3">
                    {icfesAnalysis.weaknesses.map((item) => (
                      <div key={item.subject} className="rounded-xl border border-orange-400/20 bg-orange-500/10 p-3">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <div className="font-semibold text-white">{item.subject}</div>
                            <div className="text-sm text-orange-100/80">{item.insight}</div>
                          </div>
                          <div className="text-right text-sm text-orange-200">
                            <div className="font-bold">{item.score}/100</div>
                            <div>{item.percentile !== null ? `P${item.percentile}` : 'Sin percentil'}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 rounded-xl border border-white/10 bg-slate-900/40 p-4">
                    <div className="text-sm font-semibold text-white mb-2">Recomendaciones</div>
                    <ul className="space-y-2 text-sm text-purple-100/80">
                      {icfesAnalysis.recommendations.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/20 p-5 text-sm text-cyan-100/75">
                Sube tu PDF de ICFES para obtener un resumen seguro con fortalezas, flaquezas y recomendaciones de carrera.
              </div>
            )}
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Tabs defaultValue="history" className="w-full">
            <TabsList className="bg-slate-900/50 border border-purple-500/20 p-1 rounded-2xl mb-8 w-full">
              <TabsTrigger
                value="history"
                className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-500 data-[state=active]:text-white"
              >
                <History className="w-4 h-4 mr-2" />
                Historial
              </TabsTrigger>
              <TabsTrigger
                value="saved"
                className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-500 data-[state=active]:text-white"
              >
                <Award className="w-4 h-4 mr-2" />
                Resultados guardados
              </TabsTrigger>
              <TabsTrigger
                value="progress"
                className="rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-500 data-[state=active]:text-white"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                Progreso
              </TabsTrigger>
            </TabsList>

            <TabsContent value="history" className="space-y-4">
              <h2 className="text-2xl font-bold text-white mb-6">Historial de evaluaciones</h2>
              {loading ? (
                <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-6 rounded-2xl text-purple-200/70">
                  Cargando historial...
                </Card>
              ) : historyItems.length === 0 ? (
                <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-8 rounded-2xl text-center">
                  <p className="text-white text-lg font-semibold mb-2">Todavía no tienes evaluaciones guardadas</p>
                  <p className="text-purple-200/70 mb-6">Completa tu primera evaluación para ver aquí tu historial real.</p>
                  <Button onClick={() => navigate("/onboarding")} className="bg-gradient-to-r from-purple-500 to-blue-500 text-white">
                    Empezar evaluación
                  </Button>
                </Card>
              ) : (
                historyItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-6 rounded-2xl hover:border-purple-500/40 transition-all group cursor-pointer">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center flex-shrink-0">
                            <Target className="w-7 h-7 text-purple-400" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-white mb-1">{item.type}</h3>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-purple-300">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {item.date}
                              </span>
                              {item.topArea && (
                                <span className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30">
                                  {VOCATIONAL_AREAS[item.topArea as keyof typeof VOCATIONAL_AREAS]?.name ?? item.topArea}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                          {typeof item.score === "number" && (
                            <div className="text-right">
                              <div className="text-2xl font-bold text-purple-400">{item.score}%</div>
                              <div className="text-xs text-purple-300">Afinidad</div>
                            </div>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-purple-300 hover:text-white"
                            onClick={() => navigate("/results")}
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            Ver detalles
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))
              )}
            </TabsContent>

            <TabsContent value="saved" className="space-y-4">
              <h2 className="text-2xl font-bold text-white mb-6">Áreas de tu mapa</h2>
              {!vocationalModel ? (
                <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-8 rounded-2xl text-center text-purple-200/70">
                  Aún no tienes resultados de áreas guardados. Completa una evaluación para construir tu mapa vocacional.
                </Card>
              ) : (
                vocationalModel.topAreas.map((result, index) => (
                  <motion.div
                    key={result.area}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-6 rounded-2xl hover:border-purple-500/40 transition-all">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <h3 className="text-xl font-semibold text-white mb-2">{result.name}</h3>
                          <p className="text-sm text-purple-300">{result.summary}</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {result.traits.map((trait) => (
                              <span key={trait} className="rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs text-purple-200">{trait}</span>
                            ))}
                          </div>
                        </div>
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                          <div>
                            <div className="text-sm text-purple-300 mb-1">Afinidad</div>
                            <div className="w-32">
                              <Progress value={result.percentage} className="h-2 mb-2" />
                              <div className="text-right text-lg font-bold text-purple-400">{result.percentage}%</div>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            className="text-purple-300 hover:text-white"
                            onClick={() => navigate("/results")}
                          >
                            Ver más
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))
              )}
            </TabsContent>

            <TabsContent value="progress">
              <h2 className="text-2xl font-bold text-white mb-6">Tu progreso</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-8 rounded-2xl">
                  <h3 className="text-xl font-semibold text-white mb-6">Resumen de actividad</h3>
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-purple-300">Tests completados</span>
                        <span className="text-white font-semibold">{vocationalAssessments.length}</span>
                      </div>
                      <Progress value={Math.min(vocationalAssessments.length * 20, 100)} className="h-2" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-purple-300">Áreas analizadas</span>
                        <span className="text-white font-semibold">{uniqueTopAreas}</span>
                      </div>
                      <Progress value={Math.min(uniqueTopAreas * 8.33, 100)} className="h-2" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-purple-300">Perfil procesado</span>
                        <span className="text-white font-semibold">{vocationalModel ? "100%" : "0%"}</span>
                      </div>
                      <Progress value={vocationalModel ? 100 : 0} className="h-2" />
                    </div>
                  </div>
                </Card>

                <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-8 rounded-2xl">
                  <h3 className="text-xl font-semibold text-white mb-6">Último análisis</h3>
                  {vocationalModel ? (
                    <div className="space-y-4">
                      <p className="text-purple-200/80 leading-relaxed">{vocationalModel.clarity.sentence}</p>
                      <div className="rounded-xl border border-purple-500/20 bg-purple-500/10 p-4">
                        <p className="text-xs uppercase tracking-wider text-purple-300">Dirección principal</p>
                        <p className="mt-1 text-lg font-semibold text-white">{vocationalModel.primaryArea.name}</p>
                        <p className="mt-1 text-sm text-purple-200/80">{vocationalModel.primaryArea.percentage}% de afinidad · {vocationalModel.clarity.label}</p>
                      </div>
                      <div className="space-y-3">
                        {vocationalModel.actions.slice(0, 4).map((action) => (
                            <div key={action.label} className="flex items-center justify-between p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
                            <span className="text-white font-semibold">{action.label}</span>
                            <span className="text-purple-400 font-bold">{action.value}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="text-purple-200/70">Completa tu primera evaluación para generar un análisis vocacional real.</p>
                  )}
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12"
        >
          <Card className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border-purple-500/20 p-6 sm:p-10 rounded-3xl text-center">
            <h2 className="text-3xl font-bold text-white mb-4">¿Quieres recalcular tus resultados?</h2>
            <p className="text-lg text-purple-200/70 mb-6">
              Cada nueva evaluación ajusta tu perfil con respuestas más recientes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => navigate("/onboarding")}
                className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-6 text-lg rounded-2xl"
              >
                Hacer nueva evaluación
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                onClick={() => navigate("/results")}
                variant="outline"
                className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10 px-8 py-6 text-lg rounded-2xl"
              >
                Ver último análisis
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
