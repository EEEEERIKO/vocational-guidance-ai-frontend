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
  Download,
  Eye
} from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { Card } from "@/components/guidance/ui/card";
import { Progress } from "@/components/guidance/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/guidance/ui/tabs";

const testHistory = [
  {
    id: 1,
    type: "Orientación Vocacional",
    date: "15 Mar 2026",
    status: "completed",
    topCareer: "Ingeniería de Sistemas",
    score: 82,
  },
  {
    id: 2,
    type: "Análisis de Riesgo",
    date: "20 Mar 2026",
    status: "completed",
    riskLevel: "medium",
    successRate: 68,
  },
  {
    id: 3,
    type: "Orientación Vocacional",
    date: "10 Feb 2026",
    status: "completed",
    topCareer: "Diseño UX/UI",
    score: 75,
  },
];

const progressMetrics = [
  { label: "Tests completados", value: 3, icon: FileText, color: "from-purple-500 to-pink-500" },
  { label: "Horas de análisis", value: 2.5, icon: Brain, color: "from-blue-500 to-cyan-500" },
  { label: "Carreras exploradas", value: 12, icon: Target, color: "from-green-500 to-emerald-500" },
  { label: "Días consecutivos", value: 5, icon: Calendar, color: "from-yellow-500 to-orange-500" },
];

const savedResults = [
  {
    title: "Ingeniería de Sistemas",
    compatibility: 82,
    date: "15 Mar 2026",
    status: "Top Match",
  },
  {
    title: "Diseño UX/UI",
    compatibility: 75,
    date: "15 Mar 2026",
    status: "High Match",
  },
  {
    title: "Economía",
    compatibility: 67,
    date: "15 Mar 2026",
    status: "Good Match",
  },
];

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <AppShellHeader active="dashboard" />

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Bienvenida de nuevo, María 👋
          </h1>
          <p className="text-xl text-purple-200/70">
            Aquí está tu progreso y resultados recientes
          </p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {progressMetrics.map((metric, index) => (
            <motion.div
              key={index}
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
                <div className="text-3xl font-bold text-white mb-1">{metric.value}</div>
                <div className="text-sm text-purple-300">{metric.label}</div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          <Card className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl border-purple-500/30 p-8 rounded-2xl hover:border-purple-500/50 transition-all cursor-pointer group"
            onClick={() => navigate("/onboarding")}
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Plus className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Nueva evaluación</h3>
            <p className="text-sm text-purple-200/70 mb-4">
              Realiza una nueva evaluación para obtener resultados actualizados
            </p>
            <div className="flex items-center text-purple-300 group-hover:text-white transition-colors">
              <span className="text-sm font-semibold">Comenzar</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-xl border-blue-500/30 p-8 rounded-2xl hover:border-blue-500/50 transition-all cursor-pointer group"
            onClick={() => navigate("/results")}
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Eye className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Ver resultados</h3>
            <p className="text-sm text-purple-200/70 mb-4">
              Revisa tus resultados más recientes y recomendaciones
            </p>
            <div className="flex items-center text-blue-300 group-hover:text-white transition-colors">
              <span className="text-sm font-semibold">Ver ahora</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-xl border-yellow-500/30 p-8 rounded-2xl hover:border-yellow-500/50 transition-all cursor-pointer group"
            onClick={() => navigate("/dropout-risk")}
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Análisis de riesgo</h3>
            <p className="text-sm text-purple-200/70 mb-4">
              Revisa tu análisis de riesgo académico más reciente
            </p>
            <div className="flex items-center text-yellow-300 group-hover:text-white transition-colors">
              <span className="text-sm font-semibold">Ver análisis</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </Card>
        </motion.div>

        {/* Main Content - Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Tabs defaultValue="history" className="w-full">
            <TabsList className="bg-slate-900/50 border border-purple-500/20 p-1 rounded-2xl mb-8">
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

            {/* History Tab */}
            <TabsContent value="history" className="space-y-4">
              <h2 className="text-2xl font-bold text-white mb-6">Historial de evaluaciones</h2>
              {testHistory.map((test, index) => (
                <motion.div
                  key={test.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-6 rounded-2xl hover:border-purple-500/40 transition-all group cursor-pointer">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center flex-shrink-0">
                          {test.type === "Orientación Vocacional" ? (
                            <Target className="w-7 h-7 text-purple-400" />
                          ) : (
                            <AlertTriangle className="w-7 h-7 text-yellow-400" />
                          )}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white mb-1">
                            {test.type}
                          </h3>
                          <div className="flex items-center gap-4 text-sm text-purple-300">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {test.date}
                            </span>
                            {test.topCareer && (
                              <span className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30">
                                {test.topCareer}
                              </span>
                            )}
                            {test.riskLevel && (
                              <span className={`px-3 py-1 rounded-full ${
                                test.riskLevel === "low" 
                                  ? "bg-green-500/20 border border-green-500/30 text-green-400"
                                  : test.riskLevel === "medium"
                                  ? "bg-yellow-500/20 border border-yellow-500/30 text-yellow-400"
                                  : "bg-red-500/20 border border-red-500/30 text-red-400"
                              }`}>
                                Riesgo {test.riskLevel === "low" ? "Bajo" : test.riskLevel === "medium" ? "Medio" : "Alto"}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {test.score && (
                          <div className="text-right">
                            <div className="text-2xl font-bold text-purple-400">{test.score}%</div>
                            <div className="text-xs text-purple-300">Compatibilidad</div>
                          </div>
                        )}
                        {test.successRate && (
                          <div className="text-right">
                            <div className="text-2xl font-bold text-purple-400">{test.successRate}%</div>
                            <div className="text-xs text-purple-300">Éxito previsto</div>
                          </div>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-purple-300 hover:text-white"
                          onClick={() => test.type === "Orientación Vocacional" 
                            ? navigate("/results") 
                            : navigate("/dropout-risk")
                          }
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          Ver detalles
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-purple-300 hover:text-white"
                        >
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>

            {/* Saved Results Tab */}
            <TabsContent value="saved" className="space-y-4">
              <h2 className="text-2xl font-bold text-white mb-6">Carreras guardadas</h2>
              {savedResults.map((result, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-6 rounded-2xl hover:border-purple-500/40 transition-all">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-2">{result.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-purple-300">
                          <span>{result.date}</span>
                          <span className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30">
                            {result.status}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div>
                          <div className="text-sm text-purple-300 mb-1">Compatibilidad</div>
                          <div className="w-32">
                            <Progress value={result.compatibility} className="h-2 mb-2" />
                            <div className="text-right text-lg font-bold text-purple-400">
                              {result.compatibility}%
                            </div>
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
              ))}
            </TabsContent>

            {/* Progress Tab */}
            <TabsContent value="progress">
              <h2 className="text-2xl font-bold text-white mb-6">Tu progreso</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-8 rounded-2xl">
                  <h3 className="text-xl font-semibold text-white mb-6">Resumen de actividad</h3>
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-purple-300">Tests completados</span>
                        <span className="text-white font-semibold">3 / 5</span>
                      </div>
                      <Progress value={60} className="h-2" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-purple-300">Carreras exploradas</span>
                        <span className="text-white font-semibold">12 / 20</span>
                      </div>
                      <Progress value={60} className="h-2" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-purple-300">Perfil completado</span>
                        <span className="text-white font-semibold">85%</span>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>
                  </div>
                </Card>

                <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-8 rounded-2xl">
                  <h3 className="text-xl font-semibold text-white mb-6">Logros desbloqueados</h3>
                  <div className="space-y-4">
                    {[
                      { title: "Primera evaluación", icon: Target, unlocked: true },
                      { title: "Explorador de carreras", icon: Brain, unlocked: true },
                      { title: "Analista dedicado", icon: Award, unlocked: true },
                      { title: "5 días consecutivos", icon: TrendingUp, unlocked: true },
                      { title: "Perfil completo", icon: FileText, unlocked: false },
                    ].map((achievement, index) => (
                      <div
                        key={index}
                        className={`flex items-center gap-4 p-4 rounded-xl ${
                          achievement.unlocked
                            ? "bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-500/30"
                            : "bg-slate-800/30 border border-slate-700/30 opacity-50"
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          achievement.unlocked
                            ? "bg-gradient-to-br from-purple-500 to-blue-500"
                            : "bg-slate-700"
                        }`}>
                          <achievement.icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-white font-semibold">{achievement.title}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12"
        >
          <Card className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border-purple-500/20 p-10 rounded-3xl text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              ¿Listo para tu próxima evaluación?
            </h2>
            <p className="text-lg text-purple-200/70 mb-6">
              Mantén tu perfil actualizado para obtener las mejores recomendaciones
            </p>
            <Button
              onClick={() => navigate("/onboarding")}
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-6 text-lg rounded-2xl"
            >
              <Plus className="w-5 h-5 mr-2" />
              Nueva evaluación
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
