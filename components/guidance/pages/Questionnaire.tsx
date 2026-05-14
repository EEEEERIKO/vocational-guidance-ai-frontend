import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { motion, AnimatePresence } from "@/components/guidance/motion";
import { Brain, Sparkles, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { Card } from "@/components/guidance/ui/card";
import { Slider } from "@/components/guidance/ui/slider";
import { Textarea } from "@/components/guidance/ui/textarea";
import { Progress } from "@/components/guidance/ui/progress";
import { createAssessment, storeLastAssessment } from "@/lib/assessmentApi";

type QuestionType = "multiple-choice" | "multi-select" | "slider" | "input";

type QuestionPhase =
  | "Conociendo tu perfil"
  | "Analizando habilidades"
  | "Explorando afinidades"
  | "Profundizando motivación"
  | "IA adaptativa";

type JourneyKey =
  | "tecnologia"
  | "creatividad"
  | "salud"
  | "investigacion"
  | "contaduria"
  | "negocios"
  | "exploratoria";

interface Question {
  id: number;
  phase: QuestionPhase;
  type: QuestionType;
  question: string;
  aiHint?: string;
  options?: string[];
  sliderMin?: number;
  sliderMax?: number;
  sliderLabel?: string;
}

const UNCERTAIN_OPTION = "No sé todavía / prefiero ver ejemplos";

function normalizeAnswerText(value: unknown): string {
  return String(value ?? "").trim().toLowerCase();
}

function isUncertainAnswer(value: unknown): boolean {
  const text = normalizeAnswerText(value);
  return (
    !text ||
    text.includes("no sé") ||
    text.includes("no se") ||
    text.includes("prefiero ver ejemplos") ||
    text.includes("todavía no") ||
    text.includes("no tengo claro")
  );
}

function withUncertainOption(options: string[]): string[] {
  return [...options, UNCERTAIN_OPTION];
}

const PHASE_COPY: Record<QuestionPhase, { title: string; description: string }> = {
  "Conociendo tu perfil": {
    title: "Conociendo tu perfil",
    description: "Primero entendemos quién eres y en qué etapa estás.",
  },
  "Analizando habilidades": {
    title: "Analizando habilidades",
    description: "Ahora la IA identifica cómo piensas y resuelves problemas.",
  },
  "Explorando afinidades": {
    title: "Explorando afinidades",
    description: "Aquí detectamos áreas que realmente te llaman la atención.",
  },
  "Profundizando motivación": {
    title: "Profundizando motivación",
    description: "Le damos contexto a tu estilo de trabajo y a tu constancia.",
  },
  "IA adaptativa": {
    title: "IA adaptativa",
    description: "La IA profundiza en la ruta que mejor encaja contigo.",
  },
};

const BASE_QUESTIONS: Question[] = [
  {
    id: 1,
    phase: "Conociendo tu perfil",
    type: "slider",
    question: "¿Qué edad tienes?",
    sliderMin: 12,
    sliderMax: 30,
    sliderLabel: "12 - 30 años",
    aiHint: "Empezamos por tu contexto personal para interpretar mejor tus respuestas.",
  },
  {
    id: 2,
    phase: "Conociendo tu perfil",
    type: "multiple-choice",
    question: "¿En qué grado o nivel estás actualmente?",
    options: ["Secundaria", "Bachillerato", "Técnico o tecnólogo", "Universidad", "Ya egresé", "No estoy seguro"],
  },
  {
    id: 3,
    phase: "Conociendo tu perfil",
    type: "multi-select",
    question: "¿Qué intereses te llaman más la atención?",
    options: [
      "Tecnología",
      "Ciencias",
      "Arte y diseño",
      "Negocios",
      "Salud",
      "Deportes",
      "Idiomas",
      "Investigación",
      "Ayudar a otras personas",
      "Emprendimiento",
      "No tengo uno claro todavía",
    ],
    aiHint: "Tus intereses ayudan a detectar rutas vocacionales más precisas.",
  },
  {
    id: 4,
    phase: "Conociendo tu perfil",
    type: "multi-select",
    question: "¿Qué materias te gustan más?",
    options: [
      "Matemáticas",
      "Lengua y literatura",
      "Física",
      "Biología",
      "Historia",
      "Programación",
      "Economía",
      "Arte",
      "Educación física",
      "No tengo materias favoritas claras",
    ],
  },
  {
    id: 5,
    phase: "Conociendo tu perfil",
    type: "multi-select",
    question: "¿Qué hobbies o actividades disfrutas fuera del estudio?",
    options: [
      "Leer",
      "Programar",
      "Dibujar",
      "Jugar videojuegos",
      "Hacer deporte",
      "Escuchar música",
      "Ayudar a otras personas",
      "Emprender proyectos",
      "Investigar cosas nuevas",
      "No tengo hobbies definidos",
    ],
  },
  {
    id: 6,
    phase: "Conociendo tu perfil",
    type: "input",
    question: "¿Cuál es tu meta principal para los próximos 3 años?",
    aiHint: "Tu meta nos permite entender hacia dónde quieres dirigir tu perfil.",
  },
];

const JOURNEY_CONTENT: Record<
  JourneyKey,
  Record<number, { question: string; type?: QuestionType; options?: string[]; aiHint?: string; sliderLabel?: string }>
> = {
  tecnologia: {
    7: {
      question: "Veo señales tecnológicas en tu perfil. ¿Qué te interesa más profundizar?",
      options: withUncertainOption(["Programación", "Datos y análisis", "Ciberseguridad", "Inteligencia artificial"]),
      aiHint: "La IA está separando si tu interés va más por software, datos o seguridad.",
    },
    8: {
      question: "Cuando piensas en tecnología, ¿qué te resulta más atractivo?",
      options: withUncertainOption(["Resolver problemas con código", "Crear aplicaciones", "Analizar información", "Automatizar tareas"]),
    },
    9: {
      question: "¿Qué entorno te haría sentir más cómodo en un camino tecnológico?",
      options: withUncertainOption(["Equipo técnico", "Trabajo autónomo", "Proyectos innovadores", "Aprendizaje continuo"]),
    },
    10: {
      question: "Si probaras una semana real de tecnología, ¿qué te gustaría tocar primero?",
      options: withUncertainOption(["Construir una app", "Analizar datos", "Probar seguridad", "Usar IA"]),
    },
    11: {
      question: "Cuando algo técnico falla, ¿cómo reaccionas?",
      type: "slider",
      sliderLabel: "Me frustro rápido - Insisto hasta resolverlo",
    },
    12: {
      question: "La ruta tecnológica sigue fuerte. ¿Qué quieres explorar al final?",
      options: withUncertainOption(["Programación", "Datos", "IA", "Ciberseguridad"]),
      aiHint: "La IA afina entre software, análisis o especialización técnica.",
    },
  },
  creatividad: {
    7: {
      question: "Veo una veta creativa. ¿Qué te gustaría explorar primero?",
      options: withUncertainOption(["Diseño UX/UI", "Branding", "Contenido audiovisual", "Ilustración"]),
      aiHint: "La IA está midiendo si tu creatividad va más a lo visual, lo narrativo o lo digital.",
    },
    8: {
      question: "¿Qué te emociona más cuando creas algo?",
      options: withUncertainOption(["Que se vea bonito", "Que comunique una idea", "Que sea útil", "Probar estilos nuevos"]),
    },
    9: {
      question: "¿Con qué tipo de trabajo creativo te identificas más?",
      options: withUncertainOption(["Diseño digital", "Edición de video", "Dibujo", "Identidad de marca"]),
    },
    10: {
      question: "Si tuvieras un proyecto creativo real, ¿qué preferirías?",
      options: withUncertainOption(["Diseñar una app", "Crear una campaña", "Ilustrar una idea", "Producir contenido"]),
    },
    11: {
      question: "Cuando una idea creativa no sale, ¿qué tan fácil te recuperas?",
      type: "slider",
      sliderLabel: "Me bloqueo - Sigo probando hasta que funcione",
    },
    12: {
      question: "La ruta creativa se ve fuerte. ¿Qué te gustaría explorar más?",
      options: withUncertainOption(["Diseño UX/UI", "Branding", "Contenido audiovisual", "Ilustración"]),
      aiHint: "La IA ajusta la recomendación entre comunicación visual y experiencia digital.",
    },
  },
  salud: {
    7: {
      question: "Veo un interés por ayudar a otras personas. ¿Qué te interesa más?",
      options: withUncertainOption(["Psicología", "Bienestar y acompañamiento", "Salud comunitaria", "Educación para la salud"]),
      aiHint: "La IA está afinando si tu perfil se acerca más al acompañamiento, prevención o educación.",
    },
    8: {
      question: "¿Qué te resulta más natural cuando acompañas a alguien?",
      options: withUncertainOption(["Escuchar", "Orientar", "Contener", "Explicar con claridad"]),
    },
    9: {
      question: "¿Qué entorno te gustaría más si trabajas con personas?",
      options: withUncertainOption(["Consulta", "Colegio", "Comunidad", "Equipo interdisciplinario"]),
    },
    10: {
      question: "¿Qué te gustaría aprender de un camino humano o social?",
      options: withUncertainOption(["Salud mental", "Desarrollo humano", "Prevención", "Acompañamiento"]),
    },
    11: {
      question: "Si un caso personal se complica, ¿cómo sostienes la calma?",
      type: "slider",
      sliderLabel: "Me desbordo fácil - Mantengo la calma y avanzo",
    },
    12: {
      question: "La ruta de acompañamiento sigue siendo fuerte. ¿Qué quieres explorar más?",
      options: withUncertainOption(["Psicología", "Bienestar", "Salud comunitaria", "Educación para la salud"]),
      aiHint: "La IA está separando entre intervención, prevención y apoyo humano.",
    },
  },
  investigacion: {
    7: {
      question: "Veo curiosidad investigativa. ¿Qué te gustaría explorar primero?",
      options: withUncertainOption(["Experimentos", "Análisis de datos", "Laboratorio", "Divulgación científica"]),
      aiHint: "La IA está viendo si te inclinas más por laboratorio, análisis o explicación científica.",
    },
    8: {
      question: "¿Qué te entusiasma más al investigar?",
      options: withUncertainOption(["Encontrar patrones", "Probar hipótesis", "Comparar información", "Explicar hallazgos"]),
    },
    9: {
      question: "¿Dónde te imaginas mejor trabajando?",
      options: withUncertainOption(["Universidad", "Laboratorio", "Campo", "Centro de análisis"]),
    },
    10: {
      question: "Si investigaras un tema por una semana, ¿qué preferirías?",
      options: withUncertainOption(["Recolectar datos", "Hacer experimentos", "Leer y resumir", "Presentar resultados"]),
    },
    11: {
      question: "Cuando algo no sale como esperabas, ¿qué tan persistente eres?",
      type: "slider",
      sliderLabel: "Me frustro rápido - Sigo hasta entenderlo",
    },
    12: {
      question: "La ruta investigativa sigue en juego. ¿Qué quieres explorar más?",
      options: withUncertainOption(["Datos", "Laboratorio", "Divulgación científica", "Experimentos"]),
      aiHint: "La IA afina entre ciencia aplicada, análisis o comunicación científica.",
    },
  },
  contaduria: {
    7: {
      question: "Veo señales claras de contabilidad y finanzas. ¿Qué te interesa más?",
      options: withUncertainOption(["Contabilidad", "Finanzas", "Impuestos", "Control y auditoría"]),
      aiHint: "La IA está comprobando si tu perfil realmente va por un camino contable.",
    },
    8: {
      question: "¿Qué parte del trabajo contable te atrae más?",
      options: withUncertainOption(["Orden y precisión", "Manejar números", "Detectar errores", "Analizar estados financieros"]),
    },
    9: {
      question: "¿Qué entorno te encaja mejor en contaduría?",
      options: withUncertainOption(["Oficina organizada", "Trabajo con empresas", "Asesoría a personas o negocios", "Herramientas digitales"]),
    },
    10: {
      question: "Si vieras un caso real de contaduría, ¿qué te interesaría más?",
      options: withUncertainOption(["Revisar cuentas", "Preparar informes", "Gestionar impuestos", "Controlar presupuesto"]),
    },
    11: {
      question: "Cuando un detalle numérico no cuadra, ¿cómo reaccionas?",
      type: "slider",
      sliderLabel: "Me desespero - Me enfoco hasta cuadrarlo",
    },
    12: {
      question: "La ruta contable sigue siendo la más sólida. ¿Qué quieres explorar al final?",
      options: withUncertainOption(["Contabilidad", "Finanzas", "Impuestos", "Auditoría"]),
      aiHint: "La IA está refinando entre contabilidad, análisis financiero y control.",
    },
  },
  negocios: {
    7: {
      question: "Veo señales de negocio y gestión. ¿Qué te llama más la atención?",
      options: withUncertainOption(["Emprendimiento", "Marketing", "Gestión de proyectos", "Ventas"]),
      aiHint: "La IA está validando si te interesa crear, vender o gestionar.",
    },
    8: {
      question: "¿Qué te motiva más en un entorno de negocios?",
      options: withUncertainOption(["Liderar ideas", "Mover clientes", "Organizar procesos", "Hacer crecer un proyecto"]),
    },
    9: {
      question: "¿Dónde te ves más cómodo?",
      options: withUncertainOption(["Startups", "Empresa formal", "Ventas", "Marketing digital"]),
    },
    10: {
      question: "¿Qué te gustaría practicar si eliges esta ruta?",
      options: withUncertainOption(["Negociar", "Crear estrategias", "Gestionar equipos", "Vender soluciones"]),
    },
    11: {
      question: "Cuando tienes muchas tareas a la vez, ¿cómo respondes?",
      type: "slider",
      sliderLabel: "Me desordeno - Organizo y avanzo",
    },
    12: {
      question: "La ruta de negocios sigue fuerte. ¿Qué quieres explorar más?",
      options: withUncertainOption(["Emprendimiento", "Marketing", "Gestión de proyectos", "Ventas"]),
      aiHint: "La IA afina entre crear, vender o liderar procesos.",
    },
  },
  exploratoria: {
    7: {
      question: "Aún no veo una ruta dominante. ¿Qué te gustaría probar primero?",
      options: withUncertainOption(["Tecnología", "Contabilidad", "Diseño", "Salud"]),
      aiHint: "La IA cambia a una exploración abierta para evitar forzarte una sola ruta.",
    },
    8: {
      question: "Si pudieras hacer una prueba breve, ¿qué tipo de actividad te gustaría más?",
      options: withUncertainOption(["Resolver problemas", "Hablar con personas", "Crear algo visual", "Manejar números"]),
    },
    9: {
      question: "¿Qué te daría más curiosidad ver en la vida real?",
      options: withUncertainOption(["Una empresa", "Un consultorio", "Un laboratorio", "Una agencia creativa"]),
    },
    10: {
      question: "¿Qué te gustaría entender mejor antes de decidir?",
      options: withUncertainOption(["Qué materias me van mejor", "Qué trabajo hago mejor", "Qué ambiente me gusta", "Qué carrera tiene más sentido"]),
    },
    11: {
      question: "Cuando no tienes claridad, ¿cómo te sientes al explorar opciones?",
      type: "slider",
      sliderLabel: "Me confundo - Me gusta explorar con calma",
    },
    12: {
      question: "No pasa nada si todavía no lo tienes claro. ¿Qué quieres mirar al final?",
      options: withUncertainOption(["Tecnología", "Contabilidad", "Diseño", "Salud", "Negocios"]),
      aiHint: "La IA mantiene la exploración abierta hasta encontrar una señal más confiable.",
    },
  },
};

function getJourneyFromText(value: unknown, fallback: JourneyKey): JourneyKey {
  const text = normalizeAnswerText(value);

  if (!text || isUncertainAnswer(text)) {
    return "exploratoria";
  }

  if (text.includes("contab") || text.includes("finanz") || text.includes("impu") || text.includes("auditor")) {
    return "contaduria";
  }
  if (text.includes("tecnolog") || text.includes("program") || text.includes("datos") || text.includes("ciber") || text.includes("ia")) {
    return "tecnologia";
  }
  if (text.includes("diseñ") || text.includes("arte") || text.includes("branding") || text.includes("ilustr") || text.includes("audiovis")) {
    return "creatividad";
  }
  if (text.includes("salud") || text.includes("psic") || text.includes("acompañ") || text.includes("bienestar") || text.includes("educación para la salud")) {
    return "salud";
  }
  if (text.includes("investig") || text.includes("ciencia") || text.includes("laborat") || text.includes("datos")) {
    return "investigacion";
  }
  if (text.includes("negocio") || text.includes("emprend") || text.includes("marketing") || text.includes("ventas") || text.includes("gestión")) {
    return "negocios";
  }

  return fallback;
}

function detectAdaptiveRoute(answers: Record<number, unknown>, questionId: number): JourneyKey {
  const interests = new Set((answers[3] as string[] | undefined) ?? []);
  const subjects = new Set((answers[4] as string[] | undefined) ?? []);
  const hobbies = new Set((answers[5] as string[] | undefined) ?? []);
  const profileText = [answers[6], answers[9], answers[10]].map(normalizeAnswerText).join(" ");

  const accountingSignal =
    interests.has("Contaduría") ||
    interests.has("Contabilidad") ||
    interests.has("Finanzas") ||
    interests.has("Números") ||
    interests.has("Impuestos") ||
    subjects.has("Contabilidad") ||
    subjects.has("Economía") ||
    hobbies.has("Analizar gastos") ||
    hobbies.has("Presupuestar") ||
    profileText.includes("contab") ||
    profileText.includes("finanz") ||
    profileText.includes("impu");

  const techSignal =
    interests.has("Tecnología") ||
    subjects.has("Programación") ||
    hobbies.has("Programar") ||
    profileText.includes("tecnolog") ||
    profileText.includes("program") ||
    profileText.includes("datos");

  const creativeSignal =
    interests.has("Arte y diseño") ||
    subjects.has("Arte") ||
    hobbies.has("Dibujar") ||
    profileText.includes("diseñ") ||
    profileText.includes("arte") ||
    profileText.includes("branding");

  const healthSignal =
    interests.has("Salud") ||
    interests.has("Ayudar a otras personas") ||
    profileText.includes("salud") ||
    profileText.includes("psic") ||
    profileText.includes("acompañ");

  const researchSignal =
    interests.has("Investigación") ||
    subjects.has("Física") ||
    hobbies.has("Investigar cosas nuevas") ||
    profileText.includes("investig") ||
    profileText.includes("ciencia");

  const businessSignal =
    interests.has("Negocios") ||
    interests.has("Emprendimiento") ||
    subjects.has("Economía") ||
    profileText.includes("negocio") ||
    profileText.includes("emprend") ||
    profileText.includes("marketing");

  if (questionId <= 6) {
    if (accountingSignal) return "contaduria";
    if (techSignal) return "tecnologia";
    if (creativeSignal) return "creatividad";
    if (healthSignal) return "salud";
    if (researchSignal) return "investigacion";
    if (businessSignal) return "negocios";
    return "exploratoria";
  }

  const routedFromAnswer = getJourneyFromText(answers[7], detectAdaptiveRoute(answers, 6));
  return routedFromAnswer === "exploratoria" ? detectAdaptiveRoute(answers, 6) : routedFromAnswer;
}

function getQuestionLabel(questionId: number): QuestionPhase {
  if (questionId <= 6) {
    return BASE_QUESTIONS[questionId - 1]?.phase ?? "Conociendo tu perfil";
  }

  if (questionId <= 8) return "Analizando habilidades";
  if (questionId <= 10) return "Explorando afinidades";
  if (questionId === 11) return "Profundizando motivación";
  return "IA adaptativa";
}

function buildAdaptiveQuestion(questionId: number, answers: Record<number, unknown>): Question {
  const baseQuestion = BASE_QUESTIONS[questionId - 1] ?? BASE_QUESTIONS[0];

  if (questionId <= 6) {
    return baseQuestion;
  }

  const route = detectAdaptiveRoute(answers, questionId);
  const routeContent = JOURNEY_CONTENT[route]?.[questionId];

  return {
    ...baseQuestion,
    phase: getQuestionLabel(questionId),
    type: routeContent?.type ?? baseQuestion.type,
    question: routeContent?.question ?? baseQuestion.question,
    options: routeContent?.options ?? baseQuestion.options,
    aiHint: routeContent?.aiHint ?? baseQuestion.aiHint,
    sliderLabel: routeContent?.sliderLabel ?? baseQuestion.sliderLabel,
  };
}

export function Questionnaire() {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, unknown>>({});
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [isFinalizing, setIsFinalizing] = useState(false);
  const [showAiHint, setShowAiHint] = useState(false);
  const [sliderValue, setSliderValue] = useState([18]);
  const [inputValue, setInputValue] = useState("");
  const [multiSelectValue, setMultiSelectValue] = useState<string[]>([]);
  const [submissionError, setSubmissionError] = useState("");

  const safeQuestionIndex = Math.min(currentQuestionIndex, BASE_QUESTIONS.length - 1);
  const baseQuestion = BASE_QUESTIONS[safeQuestionIndex] ?? BASE_QUESTIONS[0];
  const currentQuestion = useMemo(
    () => buildAdaptiveQuestion(safeQuestionIndex + 1, answers),
    [answers, safeQuestionIndex],
  );

  const phaseOrder: QuestionPhase[] = [
    "Conociendo tu perfil",
    "Analizando habilidades",
    "Explorando afinidades",
    "Profundizando motivación",
    "IA adaptativa",
  ];
  const phase = currentQuestion?.phase ?? "Conociendo tu perfil";
  const phaseIndex = phaseOrder.indexOf(phase);
  const phaseInfo = PHASE_COPY[phase] ?? PHASE_COPY["Conociendo tu perfil"];
  const progress = ((currentQuestionIndex + 1) / BASE_QUESTIONS.length) * 100;

  useEffect(() => {
    setShowAiHint(false);
    setInputValue("");
    setMultiSelectValue([]);
    setSliderValue([currentQuestion.type === "slider" ? currentQuestion.sliderMin ?? 3 : 3]);
  }, [currentQuestionIndex, currentQuestion.type, currentQuestion.sliderMin]);

  useEffect(() => {
    if (currentQuestion.aiHint) {
      const timer = setTimeout(() => {
        setShowAiHint(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
    setShowAiHint(false);
  }, [currentQuestionIndex, currentQuestion.aiHint]);

  const advanceWithAnswer = (answer: unknown) => {
    const updatedAnswers = { ...answers, [currentQuestion.id]: answer };
    setAnswers(updatedAnswers);
    setSubmissionError("");
    setIsAiThinking(true);

    setTimeout(async () => {
      if (currentQuestionIndex < BASE_QUESTIONS.length - 1) {
        setIsAiThinking(false);
        setCurrentQuestionIndex((index) => index + 1);
        return;
      }

        try {
        setIsFinalizing(true);
        const assessment = await createAssessment(updatedAnswers);
        storeLastAssessment(assessment);
        try {
          const storageKey = 'appFeedbackPromptShown';
          if (!window.localStorage.getItem(storageKey)) {
            window.dispatchEvent(new CustomEvent('app:show-feedback-prompt', { detail: { source: 'CHASIDE' } }));
            window.localStorage.setItem(storageKey, '1');
          }
        } catch (e) {
          // noop
        }
        navigate("/results");
      } catch {
        setSubmissionError("No pudimos guardar tu evaluación. Intenta nuevamente.");
        setIsAiThinking(false);
      } finally {
        setIsFinalizing(false);
      }
    }, 1400);
  };

  const toggleMultiSelect = (option: string) => {
    if (isAiThinking || isFinalizing) return;

    if (option === UNCERTAIN_OPTION) {
      setMultiSelectValue((current) => (current.includes(option) ? [] : [option]));
      return;
    }

    setMultiSelectValue((current) =>
      current.includes(UNCERTAIN_OPTION)
        ? [option]
        : current.includes(option)
          ? current.filter((item) => item !== option)
          : [...current, option],
    );
  };

  const canContinueMultiSelect = multiSelectValue.length > 0;
  const canContinueInput = inputValue.trim().length > 0 || isUncertainAnswer(inputValue);

  return (
    <div className="min-h-screen flex flex-col">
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
            <Button variant="ghost" onClick={() => navigate("/")} className="text-purple-300 hover:text-white">
              Salir
            </Button>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <div className="flex flex-col">
                <span className="text-purple-300">
                  Bloque {phaseIndex + 1} de {phaseOrder.length} · {phaseInfo.title}
                </span>
                <span className="text-purple-300/70 text-xs">{phaseInfo.description}</span>
              </div>
              <span className="text-purple-300">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </motion.div>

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
                  <h2 className="text-2xl font-semibold text-white mb-3">Analizando tu respuesta...</h2>
                  <p className="text-purple-200/70">La IA está conectando tus respuestas para ajustar el recorrido.</p>
                  <div className="flex items-center justify-center gap-2 mt-6">
                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.8, repeat: Infinity, delay: 0 }} className="w-2 h-2 rounded-full bg-purple-400" />
                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }} className="w-2 h-2 rounded-full bg-purple-400" />
                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }} className="w-2 h-2 rounded-full bg-purple-400" />
                  </div>
                  {submissionError && <p className="mt-6 text-sm text-red-300">{submissionError}</p>}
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
                            <div className="text-sm font-semibold text-purple-300 mb-1">IA adaptándose</div>
                            <p className="text-sm text-purple-200/70">{currentQuestion.aiHint}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <div className="mb-3 text-xs uppercase tracking-[0.35em] text-purple-300/70">{currentQuestion.phase}</div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight">{currentQuestion.question}</h2>
                  </motion.div>

                  <div className="space-y-4">
                    {currentQuestion.type === "multiple-choice" && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="space-y-3">
                        {currentQuestion.options?.map((option, index) => (
                          <motion.button
                            key={option}
                            type="button"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 + index * 0.1 }}
                            onClick={() => advanceWithAnswer(option)}
                            disabled={isAiThinking || isFinalizing}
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

                    {currentQuestion.type === "multi-select" && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {currentQuestion.options?.map((option, index) => {
                            const isSelected = multiSelectValue.includes(option);

                            return (
                              <motion.button
                                key={option}
                                type="button"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.35 + index * 0.05 }}
                                onClick={() => toggleMultiSelect(option)}
                                disabled={isAiThinking || isFinalizing}
                                className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
                                  isSelected
                                    ? "border-purple-400 bg-purple-500/20 text-white"
                                    : "border-purple-500/20 bg-slate-800/50 text-purple-100 hover:border-purple-500/50 hover:bg-slate-800/70"
                                }`}
                              >
                                <span className="text-base">{option}</span>
                                <span className={`flex h-6 w-6 items-center justify-center rounded-full border ${isSelected ? "border-purple-300 bg-purple-300 text-slate-950" : "border-purple-400/40 text-transparent"}`}>
                                  <Check className="h-4 w-4" />
                                </span>
                              </motion.button>
                            );
                          })}
                        </div>
                        <div className="flex items-center justify-between text-sm text-purple-300/70">
                          <span>{multiSelectValue.length} seleccionadas</span>
                          <span>Puedes elegir varias opciones</span>
                        </div>
                        <Button
                          type="button"
                          onClick={() => advanceWithAnswer(multiSelectValue)}
                          disabled={!canContinueMultiSelect || isAiThinking || isFinalizing}
                          className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white py-6 text-lg rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Continuar
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                      </motion.div>
                    )}

                    {currentQuestion.type === "slider" && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="space-y-6">
                        <div className="p-6 rounded-2xl bg-slate-800/50 border border-purple-500/20">
                          <div className="mb-6">
                            <Slider value={sliderValue} onValueChange={setSliderValue} min={currentQuestion.sliderMin} max={currentQuestion.sliderMax} step={1} className="mb-4" />
                            <div className="flex justify-between text-sm text-purple-300">
                              {currentQuestion.sliderLabel?.split(" - ").map((label, i) => (
                                <span key={label + i}>{label}</span>
                              ))}
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-4xl font-bold text-purple-400 mb-2">{sliderValue[0]}</div>
                            <div className="text-sm text-purple-300">Valor seleccionado</div>
                          </div>
                        </div>
                        <Button
                          type="button"
                          onClick={() => advanceWithAnswer(sliderValue[0])}
                          disabled={isAiThinking || isFinalizing}
                          className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white py-6 text-lg rounded-2xl"
                        >
                          Continuar
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                      </motion.div>
                    )}

                    {currentQuestion.type === "input" && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="space-y-4">
                        <div className="p-6 rounded-2xl bg-slate-800/50 border border-purple-500/20">
                          <Textarea
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Escribe tu respuesta aquí o responde 'No sé' si aún no lo tienes claro..."
                            className="w-full bg-slate-900/50 border-purple-500/20 text-white placeholder:text-purple-300/50 min-h-[120px] text-lg p-4 rounded-xl"
                            autoFocus
                          />
                          <div className="text-sm text-purple-300/70 mt-2">{inputValue.length} caracteres</div>
                        </div>
                        <Button
                          type="button"
                          onClick={() => advanceWithAnswer(inputValue)}
                          disabled={!canContinueInput || isAiThinking || isFinalizing}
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
