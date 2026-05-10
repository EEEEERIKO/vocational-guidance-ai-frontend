import { useState, useEffect } from "react";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { motion, AnimatePresence } from "@/components/guidance/motion";
import { Brain, Sparkles, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { Card } from "@/components/guidance/ui/card";
import { Slider } from "@/components/guidance/ui/slider";
import { Textarea } from "@/components/guidance/ui/textarea";
import { Progress } from "@/components/guidance/ui/progress";

interface Question {
  id: number;
  type: "multiple-choice" | "slider" | "input";
  question: string;
  aiHint?: string;
  options?: string[];
  sliderMin?: number;
  sliderMax?: number;
  sliderLabel?: string;
}

const questions: Question[] = [
  {
    id: 1,
    type: "multiple-choice",
    question: "¿Qué tipo de actividades disfrutas más en tu tiempo libre?",
    options: [
      "Resolver problemas y acertijos",
      "Crear arte o contenido",
      "Socializar y conocer gente",
      "Deportes y actividades físicas",
    ],
  },
  {
    id: 2,
    type: "slider",
    question: "¿Qué tan cómodo te sientes trabajando con tecnología?",
    sliderMin: 1,
    sliderMax: 5,
    sliderLabel: "Nada cómodo - Muy cómodo",
    aiHint: "Basado en tu respuesta anterior, exploraremos tus habilidades técnicas",
  },
  {
    id: 3,
    type: "multiple-choice",
    question: "¿Qué te motiva más en una carrera profesional?",
    options: [
      "Ayudar a otros y generar impacto social",
      "Ganar bien y tener estabilidad económica",
      "Ser creativo e innovador",
      "Alcanzar posiciones de liderazgo",
    ],
  },
  {
    id: 4,
    type: "input",
    question: "Describe brevemente una situación en la que te sentiste orgulloso de un logro",
    aiHint: "Esta información nos ayuda a entender tus fortalezas personales",
  },
  {
    id: 5,
    type: "slider",
    question: "¿Prefieres trabajar solo o en equipo?",
    sliderMin: 1,
    sliderMax: 5,
    sliderLabel: "Solo - En equipo",
  },
  {
    id: 6,
    type: "multiple-choice",
    question: "¿Qué área de estudio te parece más interesante?",
    options: [
      "Ciencias exactas (matemáticas, física)",
      "Humanidades (historia, literatura)",
      "Ciencias sociales (psicología, sociología)",
      "Artes y diseño",
    ],
    aiHint: "Estamos ajustando las preguntas para profundizar en tus intereses",
  },
];

export function Questionnaire() {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [showAiHint, setShowAiHint] = useState(false);
  const [sliderValue, setSliderValue] = useState([3]);
  const [inputValue, setInputValue] = useState("");

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  useEffect(() => {
    // Show AI hint after a delay
    if (currentQuestion.aiHint) {
      const timer = setTimeout(() => {
        setShowAiHint(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
    setShowAiHint(false);
  }, [currentQuestionIndex, currentQuestion.aiHint]);

  const handleAnswer = (answer: any) => {
    setAnswers({ ...answers, [currentQuestion.id]: answer });

    // Show AI thinking state
    setIsAiThinking(true);

    setTimeout(() => {
      setIsAiThinking(false);

      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSliderValue([3]);
        setInputValue("");
      } else {
        // Navigate to results
        navigate("/results");
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header with progress */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-purple-500/20 p-6"
      >
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Brain className="w-6 h-6 text-purple-400" />
              <span className="text-white font-semibold">OrientaAI</span>
            </div>
            <Button
              variant="ghost"
              onClick={() => navigate("/")}
              className="text-purple-300 hover:text-white"
            >
              Salir
            </Button>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-purple-300">
                Pregunta {currentQuestionIndex + 1} de {questions.length}
              </span>
              <span className="text-purple-300">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-3xl w-full">
          <AnimatePresence mode="wait">
            {isAiThinking ? (
              <motion.div
                key="thinking"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-12 rounded-3xl text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 mb-6"
                  >
                    <Sparkles className="w-10 h-10 text-purple-400" />
                  </motion.div>
                  <h2 className="text-2xl font-semibold text-white mb-3">
                    Analizando tu respuesta...
                  </h2>
                  <p className="text-purple-200/70">
                    Estamos ajustando las preguntas para ti
                  </p>
                  <div className="flex items-center justify-center gap-2 mt-6">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: 0 }}
                      className="w-2 h-2 rounded-full bg-purple-400"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
                      className="w-2 h-2 rounded-full bg-purple-400"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}
                      className="w-2 h-2 rounded-full bg-purple-400"
                    />
                  </div>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key={`question-${currentQuestion.id}`}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ type: "spring", stiffness: 100 }}
              >
                <Card className="bg-slate-900/50 backdrop-blur-xl border-purple-500/20 p-8 md:p-12 rounded-3xl">
                  {/* AI Hint */}
                  <AnimatePresence>
                    {showAiHint && currentQuestion.aiHint && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20"
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                            <Brain className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-purple-300 mb-1">
                              IA adaptándose
                            </div>
                            <p className="text-sm text-purple-200/70">
                              {currentQuestion.aiHint}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Question */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight">
                      {currentQuestion.question}
                    </h2>
                  </motion.div>

                  {/* Answer options based on question type */}
                  <div className="space-y-4">
                    {currentQuestion.type === "multiple-choice" && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-3"
                      >
                        {currentQuestion.options?.map((option, index) => (
                          <motion.button
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 + index * 0.1 }}
                            onClick={() => handleAnswer(option)}
                            className="w-full p-5 rounded-2xl bg-slate-800/50 border border-purple-500/20 hover:border-purple-500/50 hover:bg-slate-800/70 text-left text-white transition-all group"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-lg">{option}</span>
                              <ArrowRight className="w-5 h-5 text-purple-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                            </div>
                          </motion.button>
                        ))}
                      </motion.div>
                    )}

                    {currentQuestion.type === "slider" && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-6"
                      >
                        <div className="p-6 rounded-2xl bg-slate-800/50 border border-purple-500/20">
                          <div className="mb-6">
                            <Slider
                              value={sliderValue}
                              onValueChange={setSliderValue}
                              min={currentQuestion.sliderMin}
                              max={currentQuestion.sliderMax}
                              step={1}
                              className="mb-4"
                            />
                            <div className="flex justify-between text-sm text-purple-300">
                              {currentQuestion.sliderLabel?.split(" - ").map((label, i) => (
                                <span key={i}>{label}</span>
                              ))}
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-4xl font-bold text-purple-400 mb-2">
                              {sliderValue[0]}
                            </div>
                            <div className="text-sm text-purple-300">Valor seleccionado</div>
                          </div>
                        </div>
                        <Button
                          onClick={() => handleAnswer(sliderValue[0])}
                          className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white py-6 text-lg rounded-2xl"
                        >
                          Continuar
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                      </motion.div>
                    )}

                    {currentQuestion.type === "input" && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-4"
                      >
                        <div className="p-6 rounded-2xl bg-slate-800/50 border border-purple-500/20">
                          <Textarea
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Escribe tu respuesta aquí..."
                            className="w-full bg-slate-900/50 border-purple-500/20 text-white placeholder:text-purple-300/50 min-h-[120px] text-lg p-4 rounded-xl"
                            autoFocus
                          />
                          <div className="text-sm text-purple-300/70 mt-2">
                            {inputValue.length} caracteres
                          </div>
                        </div>
                        <Button
                          onClick={() => handleAnswer(inputValue)}
                          disabled={!inputValue.trim()}
                          className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white py-6 text-lg rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Continuar
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                      </motion.div>
                    )}
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}