"use client";

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { motion, AnimatePresence } from "@/components/guidance/motion";
import { AppShellHeader } from "@/components/guidance/AppShellHeader";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Loader2,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { Card } from "@/components/guidance/ui/card";
import { Progress } from "@/components/guidance/ui/progress";
import {
  getChasideAssessmentResult,
  getMyChasideAssessments,
  submitChasideAssessment,
  type ChasideAnswer,
  type ChasideAssessmentResult,
} from "@/lib/chasideApi";
import { CHASIDE_QUESTIONS_FULL } from "@/lib/chaside-questions";

type ChasideAiAnalysis = {
  narrativeAnalysis?: string;
  topCareers?: Array<{ career?: string; justification?: string }>;
  notRecommended?: Array<{ career?: string; reason?: string }>;
  idealWorkEnvironment?: string;
};

const SCORE_LABELS: Record<string, string> = {
  C: "Científico",
  H: "Humanístico",
  A: "Artístico",
  S: "Social",
  I: "Investigativo",
  D: "Dirigente",
  E: "Emprendedor",
};

const formatDate = (value?: string) => {
  if (!value) return "Reciente";

  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
};

function buildPayload(answers: Record<number, number>): ChasideAnswer[] {
  return CHASIDE_QUESTIONS_FULL.map((question) => ({
    questionId: question.id,
    category: question.category,
    type: question.type,
    value: answers[question.id] ?? 0,
  }));
}

function statusLabel(status?: string) {
  switch (status) {
    case "PROCESSED":
      return "Listo";
    case "PROCESSING":
      return "Analizando";
    case "FAILED":
      return "No salió bien";
    default:
      return "En cola";
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isChasideScoreMap(value: unknown): value is Record<string, number> {
  if (!isPlainObject(value)) return false;
  return ["C", "H", "A", "S", "I", "D", "E"].some((key) => key in value);
}

function getCareerCards(
  currentResult: ChasideAssessmentResult | null,
  analysisData: ChasideAiAnalysis | null,
) {
  const source =
    (Array.isArray(currentResult?.topCareers) && currentResult.topCareers.length > 0
      ? currentResult.topCareers
      : null) ??
    (Array.isArray(currentResult?.scores) ? currentResult.scores : null) ??
    analysisData?.topCareers ??
    [];

  return source.map((item: any) => ({
    title: item.career ?? item.name ?? item.title ?? "Carrera sugerida",
    description: item.justification ?? item.description ?? item.reason ?? "Resultado generado por el backend.",
  }));
}

function getHistoryPreview(scores: unknown): string[] {
  if (isChasideScoreMap(scores)) {
    return Object.entries(scores)
      .slice(0, 4)
      .map(([key, value]) => `${SCORE_LABELS[key] ?? key}: ${value}`);
  }

  if (Array.isArray(scores)) {
    return scores.slice(0, 4).map((item: any, index) => {
      const title = item.career ?? item.name ?? `Carrera ${index + 1}`;
      const value = item.score ?? item.description ?? item.justification ?? "";
      return value ? `${title}: ${value}` : title;
    });
  }

  return [];
}

function getChasideSummaryText(result: ChasideAssessmentResult | null): string | null {
  if (!result?.aiAnalysis) return null;

  try {
    return (JSON.parse(result.aiAnalysis) as ChasideAiAnalysis).narrativeAnalysis ?? null;
  } catch {
    return null;
  }
}

export function ChasideTest() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [selectedValue, setSelectedValue] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [assessmentId, setAssessmentId] = useState<string | null>(null);
  const [currentResult, setCurrentResult] = useState<ChasideAssessmentResult | null>(null);
  const [latestChasideResult, setLatestChasideResult] = useState<ChasideAssessmentResult | null>(null);
  const [history, setHistory] = useState<ChasideAssessmentResult[]>([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [retakeMode, setRetakeMode] = useState(false);

  const currentQuestion = CHASIDE_QUESTIONS_FULL[currentIndex];
  const progress = useMemo(() => ((currentIndex + 1) / CHASIDE_QUESTIONS_FULL.length) * 100, [currentIndex]);
  const answeredCount = Object.keys(answers).length;
  const scoreEntries = currentResult?.scores ? Object.entries(currentResult.scores) : [];
  const analysisData = useMemo<ChasideAiAnalysis | null>(() => {
    if (!currentResult?.aiAnalysis) return null;

    try {
      return JSON.parse(currentResult.aiAnalysis) as ChasideAiAnalysis;
    } catch {
      return null;
    }
  }, [currentResult?.aiAnalysis]);

  const formatScoreValue = (value: any) => {
    if (value === null || value === undefined) return "-";
    if (typeof value === "number" || typeof value === "string") return value;
    if (typeof value === "object") return value.score ?? value.value ?? JSON.stringify(value);
    return String(value);
  };
  const topCareers = Array.isArray(currentResult?.topCareers) && currentResult?.topCareers.length > 0
    ? currentResult.topCareers
    : analysisData?.topCareers ?? [];
  const notRecommended = Array.isArray(currentResult?.notRecommended) && currentResult?.notRecommended.length > 0
    ? currentResult.notRecommended
    : analysisData?.notRecommended ?? [];
  const narrativeAnalysis = analysisData?.narrativeAnalysis;
  const idealWorkEnvironment = analysisData?.idealWorkEnvironment;
  const careerCards = getCareerCards(currentResult, analysisData);
  const showChasideScoreGrid = isChasideScoreMap(currentResult?.scores);
  const latestChasideSummaryText = getChasideSummaryText(latestChasideResult);
  const latestChasideAttempt = useMemo(
    () =>
      [...history].sort(
        (left, right) => new Date(right.createdAt ?? 0).getTime() - new Date(left.createdAt ?? 0).getTime(),
      )[0] ?? null,
    [history],
  );
  const quickChasideStatus = latestChasideResult?.status ?? latestChasideAttempt?.status;

  useEffect(() => {
    if (currentResult?.status === "PROCESSED") {
      setLatestChasideResult(currentResult);
    }
  }, [currentResult]);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const chasideAssessments = await getMyChasideAssessments();

        const typedAssessments = chasideAssessments as ChasideAssessmentResult[];
        setHistory(typedAssessments);

        const latestAttempt = typedAssessments[0] ?? null;
        const latestChaside = typedAssessments.find((item) => item.status === "PROCESSED") ?? null;

          setLatestChasideResult(latestChaside);

        const latestProcessed = latestChaside ?? latestAttempt;

        if (latestProcessed && !retakeMode) {
          try {
            const detailedResult = await getChasideAssessmentResult(latestProcessed.id);
            setAssessmentId(detailedResult.id);
            setCurrentResult(detailedResult);
          } catch {
            setAssessmentId(latestProcessed.id);
            setCurrentResult(latestProcessed);
          }
        }
      } catch {
        setHistory([]);
      } finally {
        setHistoryLoading(false);
      }
    };

    loadHistory();
  }, [retakeMode]);

  useEffect(() => {
    if (!assessmentId) return;

    let cancelled = false;

    const pollResult = async () => {
      try {
        const result = await getChasideAssessmentResult(assessmentId);

        if (cancelled) return;

        setCurrentResult(result);

        if (result.status === "PROCESSED" || result.status === "FAILED") {
          setIsSubmitting(false);
          return;
        }

        window.setTimeout(pollResult, 2500);
      } catch {
        if (cancelled) return;
        setIsSubmitting(false);
      }
    };

    pollResult();

    return () => {
      cancelled = true;
    };
  }, [assessmentId]);

  const handleNext = async () => {
    if (selectedValue === null || isSubmitting) return;

    const updatedAnswers = { ...answers, [currentQuestion.id]: selectedValue };
    setAnswers(updatedAnswers);
    setSubmitError("");
    setIsSubmitting(true);

    window.setTimeout(async () => {
      try {
        if (currentIndex < CHASIDE_QUESTIONS_FULL.length - 1) {
          setCurrentIndex((value) => value + 1);
          setSelectedValue(null);
          setIsSubmitting(false);
          return;
        }

        const response = await submitChasideAssessment(buildPayload(updatedAnswers));
        setAssessmentId(response.assessmentId);
        setRetakeMode(false);
        const result = await getChasideAssessmentResult(response.assessmentId);
        setCurrentResult(result);

        if (result.status !== "PROCESSED" && result.status !== "FAILED") {
          setIsSubmitting(true);
        } else {
          setIsSubmitting(false);
        }

        const assessments = await getMyChasideAssessments();
        setHistory(assessments as ChasideAssessmentResult[]);
      } catch {
        setSubmitError("No pudimos guardar tu test CHASIDE. Intenta nuevamente.");
        setIsSubmitting(false);
      }
    }, 300);
  };

  const handleRetake = () => {
    setRetakeMode(true);
    setAssessmentId(null);
    setCurrentResult(null);
    setLatestChasideResult(null);
    setCurrentIndex(0);
    setAnswers({});
    setSelectedValue(null);
    setIsSubmitting(false);
    setSubmitError("");
  };

  return (
    <div className="min-h-screen">
      <AppShellHeader active="chaside" />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-200 mb-4">
            <ClipboardList className="h-4 w-4" />
            Evaluación clásica CHASIDE
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Hacer Test CHASIDE
          </h1>
          <p className="text-xl text-purple-200/70 max-w-3xl">
            Completa este test para guardar un análisis vocacional clásico en tu base de datos y procesarlo con el motor del backend.
          </p>
        </motion.div>

        <div className="flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="bg-slate-900/50 backdrop-blur-xl border-emerald-500/20 p-8 md:p-10 rounded-3xl">
              {assessmentId && !retakeMode ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-500 to-cyan-500">
                    <Sparkles className="h-10 w-10 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-3">
                    {currentResult?.status === "PROCESSED" ? "Tu CHASIDE ya está listo" : "Tu CHASIDE se está procesando"}
                  </h2>
                  <p className="text-purple-200/70 mb-6 max-w-2xl mx-auto">
                    {currentResult?.status === "PROCESSED"
                      ? "Aquí verás tus recomendaciones y el desglose completo del test CHASIDE."
                      : "Estamos calculando tu resultado. Si apenas terminaste el test, espera unos segundos y se actualizará solo."}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6 text-left">
                    <Card className="bg-slate-800/50 border border-emerald-500/20 p-3.5 rounded-2xl">
                      <div className="text-sm text-emerald-200/70 mb-1">Código del test</div>
                      <div className="text-white font-semibold break-all">{assessmentId}</div>
                    </Card>
                    <Card className="bg-slate-800/50 border border-emerald-500/20 p-3.5 rounded-2xl">
                      <div className="text-sm text-emerald-200/70 mb-1">Cómo va</div>
                      <div className="text-white font-semibold">{statusLabel(currentResult?.status)}</div>
                    </Card>
                    <Card className="bg-slate-800/50 border border-emerald-500/20 p-3.5 rounded-2xl">
                      <div className="text-sm text-emerald-200/70 mb-1">Preguntas respondidas</div>
                      <div className="text-white font-semibold">{answeredCount} preguntas</div>
                    </Card>
                  </div>

                  {currentResult?.status !== "PROCESSED" ? (
                    <div className="inline-flex items-center gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-5 py-3 text-emerald-100">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      {currentResult?.status === "FAILED" ? "Hubo un problema al generar tu análisis CHASIDE." : "Estamos calculando tu análisis CHASIDE..."}
                    </div>
                  ) : null}

                  <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
                    <Button onClick={() => navigate("/dashboard")} className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white">
                      Ir a mi panel
                    </Button>
                    <Button onClick={() => navigate("/results")} variant="outline" className="border-emerald-500/30 text-emerald-200 hover:bg-emerald-500/10">
                      Ver mi resumen
                    </Button>
                    <Button onClick={handleRetake} variant="outline" className="border-emerald-500/30 text-emerald-200 hover:bg-emerald-500/10">
                      Repetir test
                    </Button>
                  </div>
                </motion.div>
              ) : latestChasideResult && !retakeMode ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-500 to-cyan-500">
                    <Sparkles className="h-10 w-10 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-3">Tu CHASIDE está listo</h2>
                  <p className="text-purple-200/70 mb-6 max-w-2xl mx-auto">
                    Aquí solo mostramos el resultado de CHASIDE.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6 text-left">
                    <Card className="bg-slate-800/50 border border-cyan-500/20 p-3.5 rounded-2xl">
                      <div className="text-sm text-cyan-200/70 mb-1">Código CHASIDE</div>
                      <div className="text-white font-semibold break-all">{assessmentId ?? latestChasideResult.id}</div>
                    </Card>
                    <Card className="bg-slate-800/50 border border-cyan-500/20 p-3.5 rounded-2xl">
                      <div className="text-sm text-cyan-200/70 mb-1">Estado</div>
                      <div className="text-white font-semibold">{statusLabel(currentResult?.status ?? latestChasideResult.status)}</div>
                    </Card>
                    <Card className="bg-slate-800/50 border border-cyan-500/20 p-3.5 rounded-2xl">
                      <div className="text-sm text-cyan-200/70 mb-1">Respondidas</div>
                      <div className="text-white font-semibold">{answeredCount} preguntas</div>
                    </Card>
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                    <Button onClick={() => navigate("/dashboard")} className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white">
                      Ir a mi panel
                    </Button>
                    <Button onClick={() => navigate("/results")} variant="outline" className="border-emerald-500/30 text-emerald-200 hover:bg-emerald-500/10">
                      Ver mi resumen
                    </Button>
                    <Button onClick={handleRetake} variant="outline" className="border-emerald-500/30 text-emerald-200 hover:bg-emerald-500/10">
                      Repetir test
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-6 text-sm text-emerald-200/80">
                    <span>
                      Pregunta {currentIndex + 1} de {CHASIDE_QUESTIONS_FULL.length}
                    </span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <Progress value={progress} className="h-2 mb-8" />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentQuestion.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <div className="mb-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-3">
                          {currentQuestion.title}
                        </h2>
                        <p className="text-sm text-purple-200/70 uppercase tracking-widest">
                          {SCORE_LABELS[currentQuestion.category] || currentQuestion.category}
                        </p>
                      </div>

                      <div className="space-y-3 mb-8">
                        {currentQuestion.type === "boolean" ? (
                          <>
                            <button
                              type="button"
                              onClick={() => setSelectedValue(1)}
                              className={`w-full rounded-2xl border p-4 text-left transition-all ${
                                selectedValue === 1
                                  ? "border-emerald-400 bg-emerald-500/15 text-white"
                                  : "border-emerald-500/15 bg-slate-800/50 text-purple-100 hover:border-emerald-500/40 hover:bg-slate-800/70"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-4">
                                <span className="text-base font-medium">Sí</span>
                                <span className="text-xs uppercase tracking-[0.25em] text-emerald-200/60">
                                  Opción 1
                                </span>
                              </div>
                            </button>
                            <button
                              type="button"
                              onClick={() => setSelectedValue(0)}
                              className={`w-full rounded-2xl border p-4 text-left transition-all ${
                                selectedValue === 0
                                  ? "border-emerald-400 bg-emerald-500/15 text-white"
                                  : "border-emerald-500/15 bg-slate-800/50 text-purple-100 hover:border-emerald-500/40 hover:bg-slate-800/70"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-4">
                                <span className="text-base font-medium">No</span>
                                <span className="text-xs uppercase tracking-[0.25em] text-emerald-200/60">
                                  Opción 2
                                </span>
                              </div>
                            </button>
                          </>
                        ) : (
                          // Scale questions (1-5)
                          [1, 2, 3, 4, 5].map((value) => {
                            const labels: Record<number, string> = {
                              1: "Muy poco",
                              2: "Poco",
                              3: "Regular",
                              4: "Bastante",
                              5: "Mucho",
                            };
                            return (
                              <button
                                key={value}
                                type="button"
                                onClick={() => setSelectedValue(value)}
                                className={`w-full rounded-2xl border p-4 text-left transition-all ${
                                  selectedValue === value
                                    ? "border-emerald-400 bg-emerald-500/15 text-white"
                                    : "border-emerald-500/15 bg-slate-800/50 text-purple-100 hover:border-emerald-500/40 hover:bg-slate-800/70"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-4">
                                  <span className="text-base font-medium">{labels[value]}</span>
                                  <span className="text-xs uppercase tracking-[0.25em] text-emerald-200/60">
                                    Opción {value}
                                  </span>
                                </div>
                              </button>
                            );
                          })
                        )}
                      </div>

                      {submitError && (
                        <div className="mb-6 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-200">
                          {submitError}
                        </div>
                      )}

                      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                        <div className="text-sm text-purple-200/60">
                          Vas {answeredCount} de {CHASIDE_QUESTIONS_FULL.length} preguntas.
                        </div>
                        <Button
                          onClick={handleNext}
                          disabled={selectedValue === null || isSubmitting}
                          className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white px-8 py-6 text-lg rounded-2xl"
                        >
                          {currentIndex === CHASIDE_QUESTIONS_FULL.length - 1 ? "Ver resultado" : "Siguiente"}
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </>
              )}
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-4"
          >
            <Card className="bg-slate-900/50 backdrop-blur-xl border-emerald-500/20 p-5 rounded-3xl">
              <h3 className="text-xl font-semibold text-white mb-2">Último CHASIDE</h3>
              <p className="text-sm text-purple-200/70 mb-3">
                Esta pestaña solo muestra información de CHASIDE.
              </p>

              <div className="space-y-3">
                <div className="rounded-2xl border border-cyan-500/15 bg-cyan-500/5 p-4">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="text-sm font-semibold text-cyan-100">CHASIDE</span>
                    <span className="text-xs text-cyan-200/70">Más específico</span>
                  </div>
                  {latestChasideResult ? (
                    <div className="space-y-2 text-sm text-purple-100/80">
                      <div className="flex items-center gap-2 text-cyan-200">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>{statusLabel(latestChasideResult.status)}</span>
                      </div>
                      <p>Fecha: {formatDate(latestChasideResult.createdAt)}</p>
                      <p>{latestChasideSummaryText ?? "Muestra tus carreras sugeridas y el ambiente que más te conviene."}</p>
                    </div>
                  ) : (
                    <p className="text-purple-200/70 text-sm leading-6">
                      {latestChasideAttempt
                        ? `Último intento ${statusLabel(latestChasideAttempt.status).toLowerCase()} del ${formatDate(latestChasideAttempt.createdAt)}.`
                        : "Todavía no hay un CHASIDE guardado."}
                    </p>
                  )}
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="order-2 bg-slate-900/50 backdrop-blur-xl border-emerald-500/20 p-5 rounded-3xl">
                <div className="flex items-center gap-3 mb-4">
                  <Clock3 className="h-5 w-5 text-emerald-300" />
                  <h3 className="text-xl font-semibold text-white">Tus últimos intentos</h3>
                </div>

                {historyLoading ? (
                  <p className="text-purple-200/70">Cargando tus resultados...</p>
                ) : history.length === 0 ? (
                  <p className="text-purple-200/70">Todavía no tienes resultados guardados.</p>
                ) : (
                  <div className="space-y-3">
                    {history.slice(0, 4).map((item) => (
                      <div key={item.id} className="rounded-2xl border border-emerald-500/10 bg-slate-800/40 p-4">
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <span className="text-sm text-white font-semibold">{statusLabel(item.status)}</span>
                          <span className="text-xs text-emerald-200/60">{formatDate(item.createdAt)}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {getHistoryPreview(item.scores).map((label) => (
                            <span key={label} className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-100 border border-emerald-500/20">
                              {label}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>

              <Card className="order-3 bg-slate-900/50 backdrop-blur-xl border-emerald-500/20 p-5 rounded-3xl">
                <div className="flex items-center gap-3 mb-4">
                  <TrendingUp className="h-5 w-5 text-emerald-300" />
                  <h3 className="text-xl font-semibold text-white">Qué mira este test</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(SCORE_LABELS).map(([key, label]) => (
                    <div key={key} className="rounded-2xl border border-emerald-500/10 bg-slate-800/40 p-3">
                      <div className="text-xs text-emerald-200/60 mb-1">{key}</div>
                      <div className="text-sm font-semibold text-white">{label}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

          </motion.div>
        </div>

        {(latestChasideResult || latestChasideAttempt) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 flex flex-col gap-6"
          >
            <Card className="bg-slate-900/50 backdrop-blur-xl border-emerald-500/20 p-8 rounded-3xl">
              <h2 className="text-2xl font-bold text-white mb-4">Tu CHASIDE</h2>
              {latestChasideResult ? (
                <>
                  <div className="mb-4 flex items-center gap-2 text-cyan-200">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{statusLabel(latestChasideResult.status)}</span>
                  </div>
                  <p className="text-sm text-purple-200/70 mb-4">Este bloque muestra el instrumento CHASIDE.</p>
                  {showChasideScoreGrid ? (
                    <div className="grid grid-cols-2 gap-4">
                      {scoreEntries.map(([key, value]) => (
                        <div key={key} className="rounded-2xl border border-emerald-500/10 bg-slate-800/40 p-4">
                          <div className="text-sm text-emerald-200/60 mb-1">{SCORE_LABELS[key] ?? key}</div>
                          <div className="text-2xl font-bold text-white">{formatScoreValue(value)}</div>
                        </div>
                      ))}
                    </div>
                  ) : careerCards.length > 0 ? (
                    <div className="space-y-3">
                      {careerCards.slice(0, 5).map((career, index) => (
                        <div key={`${career.title}-${index}`} className="rounded-2xl border border-emerald-500/10 bg-slate-800/40 p-4">
                          <div className="text-white font-semibold">{career.title}</div>
                          <div className="text-sm text-purple-200/70 mt-1">{career.description}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-purple-200/70">Todavía no hay un resultado completo para mostrar aquí.</p>
                  )}
                </>
              ) : latestChasideAttempt ? (
                <>
                  <div className="mb-4 flex items-center gap-2 text-cyan-200">
                    <Clock3 className="h-4 w-4" />
                    <span>{statusLabel(latestChasideAttempt.status)}</span>
                  </div>
                  <p className="text-sm text-purple-200/70 mb-3">
                    Tu CHASIDE todavía no terminó de procesarse. Cuando salga, aquí te mostraremos el desglose de C, H, A, S, I, D y E.
                  </p>
                  <div className="rounded-2xl border border-cyan-500/10 bg-cyan-500/5 p-4">
                    <div className="text-sm text-cyan-100 mb-1">Último intento</div>
                    <div className="text-white font-semibold">{formatDate(latestChasideAttempt.createdAt)}</div>
                    <div className="text-sm text-purple-200/70 mt-1">
                      Estado actual: {statusLabel(latestChasideAttempt.status)}. En cuanto pase a listo, aparecerá el resultado completo.
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-purple-200/70">Todavía no hay un CHASIDE guardado.</p>
              )}
            </Card>

            <Card className="bg-slate-900/50 backdrop-blur-xl border-emerald-500/20 p-8 rounded-3xl">
              <h2 className="text-2xl font-bold text-white mb-4">Carreras que te pueden gustar</h2>
              <div className="space-y-3">
                {careerCards.slice(0, 5).map((career, index) => (
                  <div key={`${career.title}-${index}`} className="rounded-2xl border border-emerald-500/10 bg-slate-800/40 p-4">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="text-white font-semibold">{career.title}</span>
                    </div>
                    <p className="text-sm text-purple-200/70">{career.description}</p>
                  </div>
                ))}
              </div>
              {idealWorkEnvironment && (
                <div className="mt-6 rounded-2xl border border-emerald-500/10 bg-slate-800/40 p-4">
                  <div className="text-sm text-emerald-200/60 mb-1">Cómo te conviene estudiar o trabajar</div>
                  <p className="text-sm text-purple-100/80">{idealWorkEnvironment}</p>
                </div>
              )}
              {narrativeAnalysis && (
                <div className="mt-6 rounded-2xl border border-emerald-500/10 bg-slate-800/40 p-4">
                  <div className="text-sm text-emerald-200/60 mb-1">Resumen simple</div>
                  <p className="text-sm text-purple-100/80 leading-6">{narrativeAnalysis}</p>
                </div>
              )}
              {notRecommended.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Carreras que quizá no te encajen tanto</h3>
                  <div className="space-y-2">
                    {notRecommended.slice(0, 3).map((item, index) => (
                      <div key={`${item.career ?? index}`} className="rounded-2xl border border-red-500/10 bg-red-500/5 p-3">
                        <div className="text-white font-semibold">{item.career ?? "Carrera"}</div>
                        <div className="text-sm text-red-200/70">{item.reason}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
