import { useNavigate } from "@/components/guidance/react-router-shim";
import { motion } from "@/components/guidance/motion";
import { AppShellHeader } from "@/components/guidance/AppShellHeader";
import { 
  Brain,
  AlertTriangle, 
  TrendingDown, 
  BookOpen, 
  Users, 
  Target, 
  Lightbulb,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { Card } from "@/components/guidance/ui/card";
import { Progress } from "@/components/guidance/ui/progress";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

const performanceData = [
  { month: "Ene", score: 85 },
  { month: "Feb", score: 82 },
  { month: "Mar", score: 78 },
  { month: "Abr", score: 75 },
  { month: "May", score: 72 },
  { month: "Jun", score: 70 },
];

const riskFactors = [
  { factor: "Rendimiento académico", level: "medium", score: 65, icon: BookOpen },
  { factor: "Motivación y compromiso", level: "high", score: 45, icon: Target },
  { factor: "Apoyo social y familiar", level: "low", score: 85, icon: Users },
  { factor: "Integración universitaria", level: "medium", score: 60, icon: CheckCircle2 },
];

const riskLevel = "medium"; // Can be "low", "medium", or "high"

const getRiskColor = (level: string) => {
  switch (level) {
    case "low":
      return {
        bg: "from-green-500/20 to-emerald-500/20",
        border: "border-green-500/30",
        text: "text-green-400",
        label: "Bajo",
      };
    case "medium":
      return {
        bg: "from-yellow-500/20 to-orange-500/20",
        border: "border-yellow-500/30",
        text: "text-yellow-400",
        label: "Medio",
      };
    case "high":
      return {
        bg: "from-red-500/20 to-pink-500/20",
        border: "border-red-500/30",
        text: "text-red-400",
        label: "Alto",
      };
    default:
      return {
        bg: "from-purple-500/20 to-blue-500/20",
        border: "border-purple-500/30",
        text: "text-purple-400",
        label: "Desconocido",
      };
  }
};

const getRiskIcon = (level: string) => {
  switch (level) {
    case "low":
      return CheckCircle2;
    case "medium":
      return AlertCircle;
    case "high":
      return XCircle;
    default:
      return AlertTriangle;
  }
};

export function DropoutRisk() {
  const navigate = useNavigate();
  const risk = getRiskColor(riskLevel);
  const RiskIcon = getRiskIcon(riskLevel);

  return (
    <div className="min-h-screen">
      <AppShellHeader active="risk" />

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 to-blue-500 mb-6">
            <AlertTriangle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Análisis de riesgo académico
          </h1>
          <p className="text-xl text-purple-200/70 max-w-2xl mx-auto">
            Identificamos factores de riesgo temprano para ayudarte a tener éxito en tu carrera universitaria
          </p>
        </motion.div>

        {/* Development notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <Card className="border border-amber-400/20 bg-amber-500/10 p-6 rounded-3xl backdrop-blur-xl">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-300">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
                    En desarrollo
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-white">
                    Esta sección todavía no usa datos reales
                  </h2>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-purple-100/80">
                    Los resultados mostrados aquí son solo de demostración. Aún no están conectados con datos reales del usuario ni con un modelo final de análisis, así que no deben interpretarse como un diagnóstico definitivo.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-amber-300/20 bg-black/10 px-4 py-3 text-sm text-amber-100/90">
                Información provisional
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Risk Level Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <Card className={`bg-gradient-to-br ${risk.bg} backdrop-blur-xl ${risk.border} border-2 p-10 rounded-3xl`}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${risk.bg} flex items-center justify-center`}>
                  <RiskIcon className={`w-10 h-10 ${risk.text}`} />
                </div>
                <div>
                  <div className="text-sm text-purple-300 mb-1">Nivel de riesgo de abandono</div>
                  <div className={`text-5xl font-bold ${risk.text}`}>{risk.label}</div>
                </div>
              </div>
              <div className="text-center md:text-right">
                <div className="text-sm text-purple-300 mb-2">Probabilidad de éxito</div>
                <div className="text-4xl font-bold text-white mb-3">68%</div>
                <Progress value={68} className="w-64 h-3" />
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Performance Trend */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
            <TrendingDown className="w-8 h-8 text-purple-400" />
            Tendencia de rendimiento académico
          </h2>

          <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-8 rounded-3xl">
            <div className="mb-6">
              <p className="text-purple-200/70">
                Tu rendimiento ha mostrado una tendencia descendente en los últimos meses. 
                Es importante tomar acción preventiva.
              </p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#a78bfa" />
                <YAxis domain={[0, 100]} stroke="#a78bfa" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #a78bfa40",
                    borderRadius: "12px",
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#a855f7" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorScore)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Risk Factors */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
            <AlertTriangle className="w-8 h-8 text-purple-400" />
            Factores de riesgo detectados
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {riskFactors.map((item, index) => {
              const factorRisk = getRiskColor(item.level);
              const FactorIcon = item.icon;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-6 rounded-2xl hover:border-purple-500/40 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-3">
                        <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${factorRisk.bg} flex items-center justify-center`}>
                          <FactorIcon className={`w-6 h-6 ${factorRisk.text}`} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white mb-1">
                            {item.factor}
                          </h3>
                          <span className={`text-sm ${factorRisk.text} font-semibold`}>
                            Riesgo {factorRisk.label}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`text-2xl font-bold ${factorRisk.text}`}>
                          {item.score}%
                        </div>
                      </div>
                    </div>
                    <Progress value={item.score} className="h-2" />
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Insights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
            <Brain className="w-8 h-8 text-purple-400" />
            Insights detectados
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Desmotivación creciente",
                description: "Tus respuestas indican una disminución en la motivación hacia tus estudios actuales.",
                severity: "high",
              },
              {
                title: "Falta de conexión social",
                description: "Puede que no te sientas completamente integrado en tu comunidad universitaria.",
                severity: "medium",
              },
              {
                title: "Buena base familiar",
                description: "Tienes un fuerte apoyo familiar que es un factor protector importante.",
                severity: "low",
              },
            ].map((insight, index) => {
              const insightRisk = getRiskColor(insight.severity);
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  <Card className={`bg-gradient-to-br ${insightRisk.bg} backdrop-blur-xl ${insightRisk.border} p-6 rounded-2xl h-full`}>
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 mb-4`}>
                      <span className={`text-xs font-semibold ${insightRisk.text}`}>
                        {insightRisk.label}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {insight.title}
                    </h3>
                    <p className="text-sm text-purple-200/70">
                      {insight.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Recommendations */}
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
            {[
              {
                title: "Estrategias de estudio",
                icon: BookOpen,
                recommendations: [
                  "Implementa la técnica Pomodoro (25 min estudio, 5 min descanso)",
                  "Crea un horario de estudio consistente",
                  "Busca grupos de estudio en tu universidad",
                  "Utiliza recursos de apoyo académico disponibles",
                ],
                color: "from-purple-500 to-pink-500",
              },
              {
                title: "Apoyo académico",
                icon: Users,
                recommendations: [
                  "Agenda una reunión con tu tutor académico",
                  "Visita el centro de asesoramiento universitario",
                  "Únete a clubes relacionados con tu carrera",
                  "Participa en talleres de desarrollo de habilidades",
                ],
                color: "from-blue-500 to-cyan-500",
              },
              {
                title: "Bienestar personal",
                icon: Target,
                recommendations: [
                  "Practica técnicas de manejo del estrés",
                  "Mantén una rutina de sueño regular",
                  "Haz ejercicio regularmente",
                  "Conecta con servicios de salud mental si es necesario",
                ],
                color: "from-green-500 to-emerald-500",
              },
              {
                title: "Motivación y metas",
                icon: CheckCircle2,
                recommendations: [
                  "Establece metas SMART (específicas, medibles, alcanzables)",
                  "Reflexiona sobre tus razones para estudiar esta carrera",
                  "Celebra pequeños logros en tu camino",
                  "Visualiza tu futuro profesional",
                ],
                color: "from-yellow-500 to-orange-500",
              },
            ].map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
              >
                <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-6 rounded-2xl h-full hover:border-purple-500/40 transition-all">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4">
                    {category.title}
                  </h3>
                  <ul className="space-y-2">
                    {category.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-purple-200/70">
                        <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <Card className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border-purple-500/20 p-10 rounded-3xl text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              ¿Necesitas más apoyo?
            </h2>
            <p className="text-lg text-purple-200/70 mb-6 max-w-2xl mx-auto">
              Recuerda que detectar estos factores temprano es el primer paso para superarlos. 
              Nuestro equipo está aquí para ayudarte en tu camino al éxito académico.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => navigate("/dashboard")}
                className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-6 text-lg rounded-2xl"
              >
                Ver Dashboard completo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                variant="outline"
                className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10 px-8 py-6 text-lg rounded-2xl"
              >
                Contactar asesor
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
