"use client";

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { motion } from "@/components/guidance/motion";
import { AppShellHeader } from "@/components/guidance/AppShellHeader";
import {
  Brain,
  Target,
  Lightbulb,
  TrendingUp,
  Award,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { Card } from "@/components/guidance/ui/card";
import { Progress } from "@/components/guidance/ui/progress";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import {
  getAssessmentAnalysis,
  getMyAssessments,
  getStoredLastAssessment,
  parseAssessmentAnalysis,
  type AssessmentRecord,
  type AssessmentAnalysis,
} from "@/lib/assessmentApi";

const formatDate = (value?: string | null) => {
  if (!value) return "Reciente";
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
};

export function Results() {
  const navigate = useNavigate();
  const [assessment, setAssessment] = useState<AssessmentRecord | null>(null);
  const [analysis, setAnalysis] = useState<AssessmentAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadAssessment = async () => {
      try {
        const stored = getStoredLastAssessment();
        if (stored) {
          setAssessment(stored);
          const parsed = parseAssessmentAnalysis(stored);
          if (parsed) {
            setAnalysis(parsed);
          } else {
            const remoteAnalysis = await getAssessmentAnalysis(stored.id);
            setAnalysis(remoteAnalysis);
          }
          return;
        }

        const assessments = await getMyAssessments();
        const latest = assessments[0] ?? null;
        setAssessment(latest);

        if (latest) {
          const parsed = parseAssessmentAnalysis(latest);
          if (parsed) {
            setAnalysis(parsed);
          } else {
            const remoteAnalysis = await getAssessmentAnalysis(latest.id);
            setAnalysis(remoteAnalysis);
          }
        }
      } catch {
        setError("No pudimos cargar tu último resultado vocacional.");
      } finally {
        setLoading(false);
      }
    };

    loadAssessment();
  }, []);

  const topCareers = analysis?.topCareers ?? [];
  const strengthsData = analysis?.strengths ?? [];
  const compatibility = analysis?.compatibility ?? [];

  const barChartData = useMemo(
    () =>
      topCareers.map((career) => ({
        name: career.name,
        score: career.score,
      })),
    [topCareers],
  );

  const topCareer = topCareers[0];

  return (
    <div className="min-h-screen">
      <AppShellHeader active="results" />

      <div className="max-w-7xl mx-auto px-6 py-12">
        {loading ? (
          <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-8 rounded-3xl text-center text-purple-200/70">
            Cargando tu último análisis...
          </Card>
        ) : error ? (
          <Card className="bg-slate-900/50 backdrop-blur-xl border-red-500/20 p-8 rounded-3xl text-center text-red-200">
            {error}
          </Card>
        ) : !analysis ? (
          <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-10 rounded-3xl text-center">
            <Sparkles className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-white mb-3">Todavía no hay resultados disponibles</h1>
            <p className="text-purple-200/70 mb-6">
              Completa tu primera evaluación para generar recomendaciones reales.
            </p>
            <Button
              onClick={() => navigate("/onboarding")}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white"
            >
              Empezar evaluación
            </Button>
          </Card>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 to-blue-500 mb-6">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                Tu perfil vocacional
              </h1>
              <p className="text-xl text-purple-200/70 max-w-3xl mx-auto">
                Última actualización: {formatDate(assessment?.createdAt)}. Tu motor heurístico priorizó {topCareer?.name || "tus carreras principales"}.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
                <Target className="w-8 h-8 text-purple-400" />
                Compatibilidad por carrera
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  {topCareers.map((career, index) => (
                    <motion.div
                      key={career.name}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-6 rounded-2xl hover:border-purple-500/40 transition-all group">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h3 className="text-lg font-semibold text-white">{career.name}</h3>
                            <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                              {career.score}%
                            </div>
                          </div>
                          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${career.color} opacity-20 group-hover:opacity-30 transition-all`} />
                        </div>
                        <Progress value={career.score} className="h-3" />
                        <p className="mt-3 text-sm text-purple-200/70">{career.description}</p>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-6 rounded-2xl h-full">
                    <h3 className="text-lg font-semibold text-white mb-6">Comparativa visual</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={barChartData}>
                        <XAxis
                          dataKey="name"
                          stroke="#a78bfa"
                          fontSize={12}
                          angle={-45}
                          textAnchor="end"
                          height={80}
                        />
                        <YAxis stroke="#a78bfa" fontSize={12} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#1e293b",
                            border: "1px solid #a78bfa40",
                            borderRadius: "12px",
                          }}
                          labelStyle={{ color: "#e9d5ff" }}
                        />
                        <Bar dataKey="score" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
                        <defs>
                          <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#a855f7" />
                            <stop offset="100%" stopColor="#3b82f6" />
                          </linearGradient>
                        </defs>
                      </BarChart>
                    </ResponsiveContainer>
                  </Card>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
                <Brain className="w-8 h-8 text-purple-400" />
                Fortalezas detectadas
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-6 rounded-2xl">
                  <ResponsiveContainer width="100%" height={350}>
                    <RadarChart data={strengthsData}>
                      <PolarGrid stroke="#a78bfa40" />
                      <PolarAngleAxis dataKey="subject" stroke="#a78bfa" fontSize={12} />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#a78bfa40" />
                      <Radar
                        name="Fortalezas"
                        dataKey="value"
                        stroke="#a855f7"
                        fill="#a855f7"
                        fillOpacity={0.5}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </Card>

                <div className="space-y-3">
                  {strengthsData.map((strength, index) => (
                    <motion.div
                      key={strength.subject}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                    >
                      <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-4 rounded-2xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-white font-semibold">{strength.subject}</span>
                          <span className="text-purple-400 font-bold">{strength.value}%</span>
                        </div>
                        <Progress value={strength.value} className="h-2" />
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mb-12"
            >
              <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
                <Lightbulb className="w-8 h-8 text-purple-400" />
                Recomendaciones personalizadas
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {compatibility.slice(0, 4).map((item, index) => (
                  <motion.div
                    key={item.career}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + index * 0.1 }}
                  >
                    <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-6 rounded-2xl h-full hover:border-purple-500/40 transition-all">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-semibold text-white">{item.career}</h3>
                        <span className="text-2xl font-bold text-purple-400">{item.score}%</span>
                      </div>
                      <Progress value={item.score} className="h-2 mb-4" />
                      <ul className="space-y-2">
                        {item.reasons.map((reason) => (
                          <li key={reason} className="flex items-start gap-2 text-purple-200/70">
                            <span className="text-purple-400 mt-1">•</span>
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="mb-12"
            >
              <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-8 rounded-2xl">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <TrendingUp className="w-7 h-7 text-purple-400" />
                  Análisis narrativo
                </h2>
                <p className="text-purple-200/80 leading-relaxed">{analysis.analysis}</p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
            >
              <Card className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border-purple-500/20 p-10 rounded-3xl text-center">
                <h2 className="text-3xl font-bold text-white mb-4">¿Quieres volver a evaluar tu perfil?</h2>
                <p className="text-lg text-purple-200/70 mb-6">
                  Cada nueva respuesta puede cambiar tus resultados, así que el perfil ya no está quemado.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    onClick={() => navigate("/dashboard")}
                    className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-6 text-lg rounded-2xl"
                  >
                    Ir al Dashboard
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  <Button
                    onClick={() => navigate("/onboarding")}
                    variant="outline"
                    className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10 px-8 py-6 text-lg rounded-2xl"
                  >
                    Hacer nueva evaluación
                  </Button>
                </div>
              </Card>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
