import { useNavigate } from "@/components/guidance/react-router-shim";
import { motion } from "@/components/guidance/motion";
import { Brain, Sparkles, ArrowRight, CheckCircle2, Clock, Target } from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { Card } from "@/components/guidance/ui/card";
import { startNewVocationalTest } from "@/components/guidance/pages/Questionnaire";

export function Onboarding() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-20 right-20 w-64 h-64 rounded-full bg-purple-500/30 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-20 left-20 w-64 h-64 rounded-full bg-blue-500/30 blur-3xl"
        />
      </div>

      <div className="max-w-4xl mx-auto relative w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Back button */}
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-6 text-purple-300 hover:text-white"
          >
            ← Volver
          </Button>

          <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-10 md:p-16 rounded-3xl">
            {/* Header with icon */}
            <div className="text-center mb-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 to-blue-500 mb-6"
              >
                <Brain className="w-10 h-10 text-white" />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-4xl md:text-5xl font-bold text-white mb-4"
              >
                Bienvenido a tu evaluación
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-xl text-purple-200/70 max-w-2xl mx-auto"
              >
                Vamos a descubrir tu camino ideal a través de una experiencia personalizada e inteligente
              </motion.p>
            </div>

            {/* What to expect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-10"
            >
              <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-purple-400" />
                Qué esperar
              </h2>
              <div className="space-y-4">
                {[
                  {
                    icon: Target,
                    title: "Preguntas adaptativas",
                    description: "El cuestionario se ajusta a tus respuestas. No hay respuestas correctas o incorrectas.",
                  },
                  {
                    icon: Brain,
                    title: "Análisis inteligente",
                    description: "Nuestra IA analizará tus respuestas en tiempo real para entenderte mejor.",
                  },
                  {
                    icon: Clock,
                    title: "10-15 minutos",
                    description: "Tómate tu tiempo. La calidad de tus respuestas es más importante que la velocidad.",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="flex gap-4 p-4 rounded-2xl bg-slate-800/50 border border-purple-500/10 hover:border-purple-500/30 transition-all"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                      <p className="text-sm text-purple-200/70">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Progress concept */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="mb-10 p-6 rounded-2xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-purple-300">Progreso de la evaluación</span>
                <span className="text-sm text-purple-300">0%</span>
              </div>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "0%" }}
                  className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
                />
              </div>
              <p className="text-sm text-purple-200/60 mt-3">
                Podrás ver tu progreso en todo momento
              </p>
            </motion.div>

            {/* Tips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="mb-10 p-6 rounded-2xl bg-blue-500/5 border border-blue-500/20"
            >
              <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-400" />
                Consejos para mejores resultados
              </h3>
              <ul className="space-y-2 text-sm text-purple-200/70">
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>Responde con sinceridad - esto es sobre ti, no sobre lo que crees que deberías decir</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>Encuentra un lugar tranquilo donde puedas concentrarte</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>No te preocupes por ser perfecto - el sistema se adapta a ti</span>
                </li>
              </ul>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                onClick={() => {
                  startNewVocationalTest();
                  navigate("/questionnaire");
                }}
                className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-6 text-lg rounded-2xl shadow-lg shadow-purple-500/50 group"
              >
                <span>Empezar ahora</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
