import { useNavigate } from "@/components/guidance/react-router-shim";
import { motion } from "@/components/guidance/motion";
import { AppShellHeader } from "@/components/guidance/AppShellHeader";
import { Brain, Target, Lightbulb, TrendingUp, Award, BookOpen, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { Card } from "@/components/guidance/ui/card";
import { Progress } from "@/components/guidance/ui/progress";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

const careerScores = [
  { name: "Ingeniería de Sistemas", score: 82, color: "from-purple-500 to-pink-500" },
  { name: "Diseño UX/UI", score: 75, color: "from-blue-500 to-cyan-500" },
  { name: "Economía", score: 67, color: "from-green-500 to-emerald-500" },
  { name: "Psicología", score: 58, color: "from-yellow-500 to-orange-500" },
  { name: "Marketing", score: 52, color: "from-red-500 to-pink-500" },
];

const strengthsData = [
  { subject: "Pensamiento lógico", value: 90 },
  { subject: "Creatividad", value: 75 },
  { subject: "Comunicación", value: 65 },
  { subject: "Trabajo en equipo", value: 80 },
  { subject: "Liderazgo", value: 70 },
  { subject: "Análisis", value: 85 },
];

const barChartData = careerScores.map(item => ({
  name: item.name.split(" ")[0] + (item.name.split(" ")[1] ? " " + item.name.split(" ")[1] : ""),
  score: item.score,
}));

export function Results() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <AppShellHeader active="results" />

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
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
          <p className="text-xl text-purple-200/70 max-w-2xl mx-auto">
            Hemos analizado tus respuestas y generado recomendaciones personalizadas para ti
          </p>
        </motion.div>

        {/* Career Compatibility Scores */}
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
            {/* Cards */}
            <div className="space-y-4">
              {careerScores.map((career, index) => (
                <motion.div
                  key={index}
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
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Bar Chart */}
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
                    <Bar 
                      dataKey="score" 
                      fill="url(#colorGradient)" 
                      radius={[8, 8, 0, 0]}
                    />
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

        {/* Strengths Detected */}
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
            {/* Radar Chart */}
            <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-6 rounded-2xl">
              <ResponsiveContainer width="100%" height={350}>
                <RadarChart data={strengthsData}>
                  <PolarGrid stroke="#a78bfa40" />
                  <PolarAngleAxis 
                    dataKey="subject" 
                    stroke="#a78bfa" 
                    fontSize={12}
                  />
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

            {/* Strengths List */}
            <div className="space-y-3">
              {strengthsData.map((strength, index) => (
                <motion.div
                  key={index}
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

        {/* Personalized Recommendations */}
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: BookOpen,
                title: "Carreras sugeridas",
                items: [
                  "Ingeniería de Sistemas",
                  "Ciencias de la Computación",
                  "Ingeniería de Software",
                ],
                color: "from-purple-500 to-pink-500",
              },
              {
                icon: Target,
                title: "Próximos pasos",
                items: [
                  "Investiga programas universitarios",
                  "Realiza cursos online en tu área",
                  "Conecta con profesionales del sector",
                ],
                color: "from-blue-500 to-cyan-500",
              },
              {
                icon: Users,
                title: "Áreas de desarrollo",
                items: [
                  "Mejorar habilidades de comunicación",
                  "Practicar trabajo en equipo",
                  "Desarrollar proyectos personales",
                ],
                color: "from-green-500 to-emerald-500",
              },
            ].map((recommendation, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + index * 0.1 }}
              >
                <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-6 rounded-2xl h-full hover:border-purple-500/40 transition-all">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${recommendation.color} flex items-center justify-center mb-4`}>
                    <recommendation.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4">
                    {recommendation.title}
                  </h3>
                  <ul className="space-y-2">
                    {recommendation.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-purple-200/70">
                        <span className="text-purple-400 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Universities Suggestion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-8 h-8 text-purple-400" />
            Universidades recomendadas
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Universidad Tecnológica", program: "Ingeniería de Sistemas", match: 95 },
              { name: "Instituto Superior", program: "Desarrollo de Software", match: 88 },
              { name: "Universidad Nacional", program: "Ciencias de la Computación", match: 82 },
            ].map((university, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 + index * 0.1 }}
              >
                <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-6 rounded-2xl hover:border-purple-500/40 transition-all group">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">
                        {university.name}
                      </h3>
                      <p className="text-sm text-purple-300">{university.program}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-purple-400">
                        {university.match}%
                      </div>
                      <div className="text-xs text-purple-300">Match</div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    className="w-full text-purple-300 hover:text-white group-hover:bg-purple-500/10"
                  >
                    Ver más detalles
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <Card className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-xl border-purple-500/20 p-10 rounded-3xl text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              ¿Quieres más información?
            </h2>
            <p className="text-lg text-purple-200/70 mb-6">
              Guarda estos resultados y accede a análisis más detallados desde tu dashboard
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
                onClick={() => navigate("/dropout-risk")}
                variant="outline"
                className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10 px-8 py-6 text-lg rounded-2xl"
              >
                Ver análisis de riesgo
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}