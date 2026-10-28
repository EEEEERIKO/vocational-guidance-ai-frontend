// frontend/components/guidance/pages/Questionnaire.tsx

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { recordUserActivity } from "@/lib/feedbackEligibility";
import { motion, AnimatePresence } from "@/components/guidance/motion";
import {
  Activity,
  Brain,
  BrainCircuit,
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Compass,
  CircleDollarSign,
  CircleDashed,
  ChartBar,
  ChartLine,
  ChartNoAxesColumn,
  ChartSpline,
  Code2,
  Cog,
  Component,
  Construction,
  ContactRound,
  Database,
  DraftingCompass,
  Flower2,
  FlaskConical,
  GraduationCap,
  GitCompare,
  GitBranch,
  Gem,
  Globe,
  Gavel,
  Handshake,
  Hand,
  Hammer,
  HardHat,
  Heart,
  HeartHandshake,
  HeartPulse,
  Leaf,
  LifeBuoy,
  Library,
  LibraryBig,
  LineChart,
  Lightbulb,
  LucideIcon,
  Megaphone,
  MessageCircle,
  Mic,
  Microscope,
  Network,
  Notebook,
  BookMarked,
  Binoculars,
  Beaker,
  Brush,
  Building,
  Flag,
  Image,
  Landmark,
  Layers,
  Mail,
  Mountain,
  Palette,
  PenLine,
  PieChart,
  Pencil,
  PersonStanding,
  Phone,
  Paintbrush,
  Puzzle,
  Search,
  School,
  Scale,
  Radio,
  Rocket,
  Ruler,
  Send,
  ShieldCheck,
  Shapes,
  Sprout,
  Stethoscope,
  Target,
  Telescope,
  TestTube,
  Trees,
  Toolbox,
  TreePine,
  UserRound,
  Sparkles,
  Volume2,
  VolumeX,
  ArrowRight,
  Check,
  Users,
  Accessibility,
  Wrench,
  Workflow,
  WandSparkles,
  Waves,
} from "lucide-react";

import { Slider } from "@/components/guidance/ui/slider";
import { Button } from "@/components/guidance/ui/button";
import { Card } from "@/components/guidance/ui/card";
import { Progress } from "@/components/guidance/ui/progress";
import { AgeWheelPicker } from "@/components/guidance/AgeWheelPicker";
import { QuestionAchievementTransition, type AchievementEffect } from "@/components/guidance/QuestionAchievementTransition";
import { useAnimationInfrastructure } from "@/components/animation/AnimationInfrastructureProvider";
import { CardSorting, type CardClassification } from "@/components/guidance/CardSorting";
import { playAgeTick } from "@/lib/animation/tickSound";
import { isCelebrationSoundMuted, playCelebrationSound, selectCelebrationPreset, setCelebrationSoundMuted, type CelebrationMilestone } from "@/lib/animation/celebrationEngine";

import {
  getInitialQuestion,
  getNextQuestion,
  submitAnswer,
} from "@/vocational/engine";
import { clearPendingVocationalCompletion, createAssessment, finalizeVocationalAssessment, getMyAssessments, saveAssessmentAnswer, saveAssessmentEvent, startVocationalAssessment, storeLastAssessment, storePendingVocationalCompletion, updateAssessmentProgress } from "@/lib/assessmentApi";

import {
  createInitialProfile
} from "@/vocational/profile";

import { BASE_QUESTIONS } from "@/vocational/questions/base";
import { EXPLORATION_QUESTIONS } from "@/vocational/questions/exploration";
import { CONTRAST_QUESTIONS } from "@/vocational/questions/contrast";
import { CONFIRMATION_QUESTIONS } from "@/vocational/questions/confirmation";
import { DISCARD_QUESTIONS } from "@/vocational/questions/discard";

import type {
  ProfileState,
  Question,
  QuestionPhase,
} from "@/vocational/types";

const newId = () => typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;

const INITIAL_INTEREST_ICONS: Record<string, LucideIcon> = {
  "Tecnología, programación y sistemas": Code2,
  "Ciencia, investigación y descubrimientos": FlaskConical,
  "Salud, cuerpo y bienestar": HeartPulse,
  "Mente, emociones y comportamiento": Brain,
  "Empresas, negocios y emprendimiento": BriefcaseBusiness,
  "Dinero, economía y mercados": CircleDollarSign,
  "Comunicación, medios y marketing": Megaphone,
  "Arte, diseño y creatividad": Palette,
  "Educación, aprendizaje y desarrollo personal": GraduationCap,
  "Sociedad, leyes e instituciones": Scale,
  "Ingeniería, construcción y espacios": Building2,
  "Naturaleza, animales y medio ambiente": Leaf,
};

type FollowupIconFamily =
  | "systems"
  | "health"
  | "data"
  | "people"
  | "social"
  | "communication"
  | "creative"
  | "learning"
  | "research"
  | "technical"
  | "ideas"
  | "nature";

const FOLLOWUP_ICON_FAMILIES: Record<FollowupIconFamily, LucideIcon[]> = {
  systems: [Network, Workflow, Component, BrainCircuit, GitBranch, Cog, Layers],
  health: [Stethoscope, Activity, HeartPulse, Heart, HeartHandshake, LifeBuoy, ShieldCheck],
  data: [BarChart3, ChartLine, PieChart, ChartBar, ChartNoAxesColumn, ChartSpline, LineChart],
  people: [Users, Handshake, UserRound, ContactRound, Hand, Accessibility, PersonStanding],
  social: [GitCompare, Scale, Landmark, Gavel, Building, Flag, Globe],
  communication: [MessageCircle, Megaphone, Radio, Send, Mail, Phone, Mic],
  creative: [PenLine, Palette, Brush, Pencil, Shapes, Paintbrush, Image],
  learning: [BookOpen, GraduationCap, Library, Notebook, BookMarked, School, LibraryBig],
  research: [Microscope, Search, Telescope, FlaskConical, TestTube, Beaker, Binoculars],
  technical: [Wrench, Construction, Hammer, Toolbox, HardHat, DraftingCompass, Ruler],
  ideas: [Lightbulb, Sparkles, Rocket, WandSparkles, Target, Puzzle, Gem],
  nature: [Sprout, Leaf, Trees, TreePine, Mountain, Flower2, Waves],
};

const FOLLOWUP_FALLBACK_ICONS: LucideIcon[] = [
  Network, Wrench, Stethoscope, BarChart3, Users, GitCompare,
  MessageCircle, PenLine, BookOpen, Microscope, Lightbulb, Sprout,
];

const CARD_SORT_QUESTION_IDS = new Set(["base_04", "base_06", "base_08"]);

function getOptionIconFamily(option: string): FollowupIconFamily | null {
  const text = option
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  if (/salud|bienestar|cuerpo|sintoma/.test(text)) return "health";
  if (/naturaleza|natural|seres vivos|entorno|espacios abiertos/.test(text)) return "nature";
  if (/sistema|estructura|ordenar|organizar|partes/.test(text)) return "systems";
  if (/datos|informacion|patrones|cifras|numeros|resultados|evidencia|probabilidades|recursos/.test(text)) return "data";
  if (/persona|personas|emocion|conducta|comportamiento|experiencia|acompanar|necesidades/.test(text)) return "people";
  if (/comunidad|sociedad|social|posiciones|argumentos|leyes|decisiones colectivas/.test(text)) return "social";
  if (/comunicar|presentar|atencion|influir|llegue|despertar|respuesta/.test(text)) return "communication";
  if (/diseno|visual|creativ|forma propia|identidad/.test(text)) return "creative";
  if (/aprender|ensenar|explicar|comprender algo|desarrollo personal/.test(text)) return "learning";
  if (/investigar|descubrir|fenomeno|evidencias|explicacion/.test(text)) return "research";
  if (/herramienta|tecnic|sistema|construir|solucion|maquina|funcionar/.test(text)) return "technical";
  if (/idea|proyecto|oportunidad|iniciativa|posibilidad/.test(text)) return "ideas";

  return null;
}

function getQuestionVariantIndex(questionId: string): number {
  const tokens = questionId.split("_");
  const dimension = tokens[1];
  const orderedDimensions = [
    "interests", "skills", "thinking", "activities", "environment", "motivation", "values",
    "situation", "problem", "process", "result", "decision", "context", "difficulty",
  ];
  const dimensionIndex = orderedDimensions.indexOf(dimension);

  if (dimensionIndex >= 0) return dimensionIndex % 7;

  const numericPart = Number(tokens.at(-1));
  if (Number.isFinite(numericPart) && numericPart > 0) return (numericPart - 1) % 7;

  return Array.from(questionId).reduce((value, character) => value + character.charCodeAt(0), 0) % 7;
}

function getFollowupOptionIcon(option: string, index: number, questionId: string): LucideIcon {
  const family = getOptionIconFamily(option);
  if (!family) return FOLLOWUP_FALLBACK_ICONS[index % FOLLOWUP_FALLBACK_ICONS.length];

  const variants = FOLLOWUP_ICON_FAMILIES[family];
  const questionVariantIndex = getQuestionVariantIndex(questionId);

  return variants[(questionVariantIndex + index) % variants.length] ?? CircleDashed;
}

function getUniqueFollowupOptionIcons(options: string[], questionId: string): LucideIcon[] {
  const used = new Set<LucideIcon>();

  return options.map((option, index) => {
    const preferred = getFollowupOptionIcon(option, index, questionId);
    const icon = used.has(preferred)
      ? FOLLOWUP_FALLBACK_ICONS.find((candidate) => !used.has(candidate)) ?? CircleDashed
      : preferred;

    used.add(icon);
    return icon;
  });
}


// ============================================================
// CONFIGURACIÓN DE FASES
// ============================================================

const PHASE_COPY: Record<
  string,
  {
    title: string;
    description: string;
  }
> = {

  Base: {
    title: "Conociendo tu perfil",
    description:
      "Comenzamos identificando tus principales características.",
  },

  Exploración: {
    title: "Exploración vocacional",
    description:
      "Profundizamos en las áreas que empiezan a destacar.",
  },

  Contraste: {
    title: "Contraste",
    description:
      "Comparamos las áreas que presentan mayor afinidad.",
  },

  Confirmación: {
    title: "Confirmación",
    description:
      "Comprobamos si la principal hipótesis se mantiene consistente.",
  },

  Descarte: {
    title: "Descarte",
    description:
      "Comprobamos qué áreas presentan menor compatibilidad.",
  },
};


function TrailHiker({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke="#173f37" strokeWidth="7" strokeLinecap="round"><path d="M10 32c-3 2-5 6-5 11v17c0 5 3 8 8 8h6V39c0-5-4-8-9-7Z" fill="#7453a6" stroke="none" /><path d="M13 35v28M17 38c3 2 5 5 5 9" fill="none" stroke="#d7a565" strokeWidth="2.5" /><circle cx="20" cy="10" r="10" fill="#d7a565" stroke="none" /><path d="M20 23v35m0-20L4 48m16-10 17 11M20 58 7 81m13-23 16 23" /><path d="M10 31c7 0 10 5 10 13" fill="none" stroke="#7453a6" strokeWidth="4" /></g>;
}

function QuestionLandscape({ phase }: { phase: number }) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layerRoot = scene.parentElement;
    if (!layerRoot) return;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    const update = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      layerRoot.style.setProperty("--parallax-x", `${currentX.toFixed(2)}px`);
      layerRoot.style.setProperty("--parallax-y", `${currentY.toFixed(2)}px`);
      frame = requestAnimationFrame(update);
    };
    const onPointerMove = (event: PointerEvent) => {
      targetX = Math.max(-1, Math.min(1, event.clientX / window.innerWidth * 2 - 1)) * 3;
      targetY = Math.max(-1, Math.min(1, event.clientY / window.innerHeight * 2 - 1)) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    frame = requestAnimationFrame(update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      layerRoot.style.removeProperty("--parallax-x");
      layerRoot.style.removeProperty("--parallax-y");
    };
  }, []);

  const scenes = [
    { mountain: "M0 189 151 92l91 67 126-106 137 123 114-81 120 86 122-69 145 84 133-72 201 96v100H0V189Z", ground: "M0 235c218-50 393 5 561-24 190-33 368-11 879 26v83H0v-85Z", path: "M720 330c-1-39-27-52-23-86", label: "INICIO" },
    { mountain: "M0 177 138 68l99 84L373 35l145 139 112-101 133 103 118-85 159 101 118-89 282 113v104H0V177Z", ground: "M0 226c204-57 352 7 526-16 231-31 431-1 914 29v81H0v-94Z", path: "M727 330c-12-45 37-54 8-91-20-25-9-42 10-57", label: "EXPLORAR" },
    { mountain: "M0 181 150 54l103 96L388 22l151 142 121-119 143 129 126-105 156 118 127-101 228 127v107H0V181Z", ground: "M0 214c221-41 365 11 541-9 219-25 429-1 899 31v84H0V214Z", path: "M720 330c0-64-57-73-50-107", label: "CRUCE" },
    { mountain: "M0 204 174 56l113 107L451 8l156 157L762 15l170 158 139-119 170 143 90-68 109 75v116H0V204Z", ground: "M0 264c189-47 358-20 529-43 204-28 392 4 911 45v54H0v-56Z", path: "M688 330c4-48 76-43 64-82-10-34-71-23-45-65 20-32 75-21 91-55", label: "ASCENSO" },
    { mountain: "M0 216 128 137l75 47 102-92 112 103 89-64 96 70 101-85 112 81 91-57 108 65 116-76 110 77v114H0V216Z", ground: "M0 293c213-25 399 12 573-4 181-17 324-8 486 3 135 9 237-9 381-13v41H0v-27Z", path: "M610 320c30-22 66-28 114-27", label: "MIRADOR" },
  ];
  const scene = scenes[Math.min(Math.max(phase, 0), scenes.length - 1)];
  return <div ref={sceneRef} className={`question-landscape landscape-phase-${phase + 1}`} aria-hidden="true"><div className="question-landscape__light" /><svg className="question-landscape__art" viewBox="0 0 1440 320" preserveAspectRatio="xMidYMid slice"><circle cx="1110" cy="57" r="46" fill="#f4dca1" /><path d={scene.mountain} fill={phase === 0 ? "#aebfaf" : phase === 4 ? "#638579" : "#789689"} /><path d={scene.ground} fill={phase === 4 ? "#315e51" : "#dfe3c7"} /><path d={scene.path} fill="none" stroke="#e7c98d" strokeWidth={phase === 2 ? "38" : "46"} strokeLinecap="round" /><path d={scene.path} fill="none" stroke="#f3dca8" strokeWidth={phase === 2 ? "25" : "24"} strokeLinecap="round" /><TrailHiker x={phase === 3 ? 739 : phase === 2 ? 659 : phase === 1 ? 725 : 691} y={phase === 3 ? 215 : phase === 2 ? 192 : phase === 1 ? 206 : 219} scale={1.08} /><g transform={`translate(${phase === 0 ? 630 : 805} ${phase === 3 ? 80 : 192})`}><path d="M0 48V0" stroke="#70503b" strokeWidth="5" /><path d="M3 3h78L67 16l14 14H3V3Z" fill={phase === 4 ? "#7453a6" : "#fffaf0"} stroke="#c8bfa9" /><text x="37" y="19" textAnchor="middle" fill={phase === 4 ? "#fff" : "#7453a6"} fontSize="8" fontWeight="700">{scene.label}</text></g></svg></div>;
}

function QuestionFoliage() {
  return <div className="question-foliage" aria-hidden="true">
    <svg className="question-foliage__cluster question-foliage__cluster--left" viewBox="0 0 280 250" role="presentation">
      <g className="question-foliage__plant question-foliage__plant--left">
        <path className="question-foliage__stem" d="M26 253C42 196 76 145 124 91" />
        <path className="question-foliage__stem question-foliage__stem--fine" d="M62 231C82 184 143 151 190 129M92 181c-7-40-1-79 12-119M121 145c43-25 76-28 112-20" />
        <g className="question-foliage__leaf question-foliage__leaf--one"><path d="M121 95C83 80 57 47 63 13c35 5 65 30 58 82Z" /><path className="question-foliage__vein" d="M119 91C99 69 83 46 65 16" /></g>
        <g className="question-foliage__leaf question-foliage__leaf--two"><path d="M124 145C77 151 37 135 18 101c38-13 78 0 106 44Z" /><path className="question-foliage__vein" d="M119 143C83 133 52 119 21 103" /></g>
        <g className="question-foliage__leaf question-foliage__leaf--three"><path d="M157 136c9-46 40-78 81-87 8 39-20 78-81 87Z" /><path className="question-foliage__vein" d="M162 132c25-30 48-55 73-79" /></g>
        <g className="question-foliage__leaf question-foliage__leaf--four"><path d="M77 213c-45-4-73-29-77-66 37-5 70 17 77 66Z" /><path className="question-foliage__vein" d="M72 207C46 185 25 162 3 149" /></g>
        <g className="question-foliage__leaf question-foliage__leaf--five"><path d="M66 228c35-38 75-48 112-29-18 34-58 47-112 29Z" /><path className="question-foliage__vein" d="M72 224c34-13 65-20 101-22" /></g>
      </g>
    </svg>
    <svg className="question-foliage__cluster question-foliage__cluster--right" viewBox="0 0 300 270" role="presentation">
      <g className="question-foliage__plant question-foliage__plant--right">
        <path className="question-foliage__stem" d="M274 272C254 210 220 149 164 89" />
        <path className="question-foliage__stem question-foliage__stem--fine" d="M240 244c-30-51-74-87-126-117M215 204c7-46 3-91-13-132M181 143c-39-26-76-34-121-24" />
        <g className="question-foliage__leaf question-foliage__leaf--one"><path d="M166 96c42-20 72-54 68-92-38 3-70 30-68 92Z" /><path className="question-foliage__vein" d="M168 91c21-25 42-50 64-83" /></g>
        <g className="question-foliage__leaf question-foliage__leaf--two"><path d="M164 142c50 5 90-14 108-49-40-14-82-1-108 49Z" /><path className="question-foliage__vein" d="M169 139c37-12 69-27 98-44" /></g>
        <g className="question-foliage__leaf question-foliage__leaf--three"><path d="M132 130c-7-48-37-80-77-91-10 40 18 79 77 91Z" /><path className="question-foliage__vein" d="M127 126C103 96 80 70 56 45" /></g>
        <g className="question-foliage__leaf question-foliage__leaf--four"><path d="M225 226c45-5 72-32 75-70-37-4-69 19-75 70Z" /><path className="question-foliage__vein" d="M230 219c25-24 45-47 66-65" /></g>
        <g className="question-foliage__leaf question-foliage__leaf--five"><path d="M232 244c-35-39-74-51-113-33 18 36 59 51 113 33Z" /><path className="question-foliage__vein" d="M226 239c-34-14-66-23-102-25" /></g>
      </g>
    </svg>
  </div>;
}

function QuestionnaireBrand() {
  return <div className="questionnaire-brand"><span className="brand-mark"><Compass size={25} /></span><span><strong>Brújula</strong><small>Tu orientación vocacional</small></span></div>;
}

function JourneyNav({ active, phaseProgress = 0, compact = false }: { active: number; phaseProgress?: number; compact?: boolean }) {
  const labels = ["Partida", "Exploración", "Contraste", "Confirmación", "Claridad"];
  return <div className={`questionnaire-journey ${compact ? "is-compact" : ""}`} aria-label="Progreso del recorrido"><div className="questionnaire-journey-line">{labels.slice(0, -1).map((_, index) => { const segmentProgress = index < active ? 100 : index === active ? phaseProgress * 100 : 0; return <span className="questionnaire-journey-segment" key={index}><i style={{ width: `${segmentProgress}%` }} /></span>; })}</div>{labels.map((label, index) => <span className={`questionnaire-journey-stop ${index <= active ? "is-active" : ""}`} key={label}><i>{index < active ? <Check size={13} /> : index + 1}</i><small>{label}</small></span>)}</div>;
}

function QuestionnaireShell({ step, phaseProgress, onHome, soundMuted, onToggleSound }: { step: number; phaseProgress: number; onHome: () => void; soundMuted: boolean; onToggleSound: () => void }) {
  return <nav className="experience-nav questionnaire-experience-nav"><button type="button" className="questionnaire-brand-button" onClick={onHome}><QuestionnaireBrand /></button><div className="questionnaire-nav-progress"><span>Tu recorrido</span><JourneyNav active={step} phaseProgress={phaseProgress} compact /></div><div className="questionnaire-nav-actions"><button type="button" className="questionnaire-sound-toggle" onClick={onToggleSound} aria-label={soundMuted ? "Activar sonidos de celebración" : "Silenciar sonidos de celebración"} title={soundMuted ? "Activar sonidos" : "Silenciar sonidos"}>{soundMuted ? <VolumeX size={17} aria-hidden="true" /> : <Volume2 size={17} aria-hidden="true" />}</button><button type="button" className="close-button" onClick={onHome}>Salir</button></div></nav>;
}

function Processing({ onDone, ready }: { onDone: () => void; ready: boolean }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!ready) return;

    const a = window.setTimeout(() => setPhase(1), 900);
    const b = window.setTimeout(() => setPhase(2), 1800);
    const c = window.setTimeout(onDone, 3000);

    return () => [a, b, c].forEach(window.clearTimeout);
  }, [onDone, ready]);

  const status = ["Reconociendo tus preferencias…", "Descubriendo conexiones…", "Trazando posibles rutas…"];

  return <section className="processing-screen">
    <div className="lookout-animation">
      <svg viewBox="0 0 620 430" aria-hidden="true">
        <path d="M0 282 126 151l72 72 86-121 102 135 81-98 153 146v145H0V282Z" fill="#bfd0bd" />
        <path d="M0 328 117 230l89 75 91-99 93 96 86-69 144 107v90H0V328Z" fill="#52796d" />
        <path d="M0 385c110-63 205-13 289-45 94-36 175-7 331 27v63H0v-45Z" fill="#e6e3c6" />
        <path className="processing-path" d="M201 430c-8-44 14-74 72-88 46-11 61-38 54-70" fill="none" stroke="#e5bb77" strokeWidth="28" strokeLinecap="round" />
        <g className="route-dots" fill="#7352a3"><circle cx="328" cy="269" r="9" /><circle cx="375" cy="232" r="6" /><circle cx="415" cy="197" r="5" /></g>
        <g transform="translate(300 239)"><circle cx="28" cy="28" r="27" fill="#fff" /><circle cx="28" cy="28" r="11" fill="#7352a3" /></g>
      </svg>
    </div>
    <div className="processing-copy">
      <span className="overline">Primera cima alcanzada</span>
      <h1>Llegaste al<br /><em>primer mirador.</em></h1>
      <p>Estamos organizando tus elecciones para ayudarte a observar tu recorrido con mayor claridad.</p>
      <div className="status-line"><span><i style={{ width: `${ready ? (phase + 1) * 33.33 : 0}%` }} /></span><small>{ready ? status[phase] : "Preparando tu recorrido…"}</small></div>
    </div>
  </section>;
}


// ============================================================
// ORDEN DE FASES
// ============================================================

const PHASE_ORDER = [
  "Base",
  "Exploración",
  "Contraste",
  "Confirmación",
  "Descarte",
];

const PHASE_QUESTION_COUNTS = {
  Base: BASE_QUESTIONS.length,
  Exploración: EXPLORATION_QUESTIONS.length,
  Contraste: CONTRAST_QUESTIONS.length,
  Confirmación: CONFIRMATION_QUESTIONS.length,
  Descarte: DISCARD_QUESTIONS.length,
} as const;

function getPhaseQuestionProgress(answered: number, capacity: number) {
  if (answered <= 0 || capacity <= 0) return 0;
  const decay = 0.72;
  const totalWeight = Array.from({ length: capacity }, (_, index) => decay ** index)
    .reduce((sum, weight) => sum + weight, 0);
  const completedWeight = Array.from({ length: Math.min(answered, capacity) }, (_, index) => decay ** index)
    .reduce((sum, weight) => sum + weight, 0);
  return Math.min(1, completedWeight / totalWeight);
}

type ProgressPhase = keyof typeof PHASE_QUESTION_COUNTS;

function toProgressPhase(phase: QuestionPhase): ProgressPhase {
  return phase === "Perfil inicial" ? "Base" : phase;
}

function questionProgressPhase(questionId: string): ProgressPhase | null {
  if (questionId.startsWith("base_")) return "Base";
  if (questionId.startsWith("exploration_")) return "Exploración";
  if (questionId.startsWith("contrast_")) return "Contraste";
  if (questionId.startsWith("confirmation_")) return "Confirmación";
  if (questionId.startsWith("discard_")) return "Descarte";
  return null;
}

const IN_PROGRESS_TEST_KEY = "vocationalTestInProgress";

type PersistedTestState = {
  sessionId: string;
  assessmentId?: string | null;
  profile: ProfileState;
  currentQuestion: Question | null;
};

function inferEvidencePhase(questionId: string): QuestionPhase {
  if (questionId.startsWith("exploration_")) return "Exploración";
  if (questionId.startsWith("contrast_")) return "Contraste";
  if (questionId.startsWith("confirmation_")) return "Confirmación";
  if (questionId.startsWith("discard_")) return "Descarte";
  return "Perfil inicial";
}

export function startNewVocationalTest(): void {
  if (typeof window !== "undefined") {
    window.sessionStorage.removeItem(IN_PROGRESS_TEST_KEY);
  }
}


// ============================================================
// COMPONENTE
// ============================================================

export function Questionnaire() {

  const navigate = useNavigate();
  const { reducedMotion } = useAnimationInfrastructure();


  // ==========================================================
  // ESTADO DEL MOTOR
  // ==========================================================

  const [profile, setProfile] =
    useState<ProfileState>(
      () => createInitialProfile()
    );


  const [currentQuestion, setCurrentQuestion] =
    useState<Question | null>(
      () => getInitialQuestion()
    );


  // ==========================================================
  // ESTADO DE UI
  // ==========================================================

  const [isAiThinking, setIsAiThinking] =
    useState(false);

  const [isFinalizing, setIsFinalizing] =
    useState(false);

  const [achievementEffect, setAchievementEffect] = useState<{ effect: AchievementEffect; phaseChange: boolean } | null>(null);

  const [celebrationSoundMuted, setCelebrationSoundMutedState] = useState(isCelebrationSoundMuted);

  const [resultsReady, setResultsReady] =
    useState(false);

  const [submissionError, setSubmissionError] =
    useState("");

  const [showAiHint, setShowAiHint] =
    useState(false);

    const [sliderValue, setSliderValue] = useState([1]);
  

  const [inputValue, setInputValue] =
    useState("");

  const [multiSelectValue, setMultiSelectValue] =
    useState<string[]>([]);

  const [cardSortNoInterestValue, setCardSortNoInterestValue] =
    useState<string[]>([]);

  const isAgeQuestion = currentQuestion?.id === "base_01";
  const isCardSortQuestion = currentQuestion
    ? CARD_SORT_QUESTION_IDS.has(currentQuestion.id)
    : false;

  const [isHydrated, setIsHydrated] = useState(false);
  const [assessmentId, setAssessmentId] = useState<string | null>(null);
  const pendingWrites = useRef<Promise<unknown>[]>([]);
  const progressWriteChain = useRef<Promise<void>>(Promise.resolve());
  const completedRef = useRef(false);

  useEffect(() => {
    const restore = async () => {
      let restored = false;

      try {
        const raw = sessionStorage.getItem(IN_PROGRESS_TEST_KEY);
        if (raw) {
          const persisted = JSON.parse(raw) as PersistedTestState;
          if (persisted.profile?.answeredQuestionIds && persisted.profile?.phase) {
            const profile: ProfileState = {
              ...persisted.profile,
              evidence: persisted.profile.evidence.map(evidence => ({
                ...evidence,
                phase: evidence.phase ?? inferEvidencePhase(evidence.questionId),
              })),
              rankingHistory: persisted.profile.rankingHistory ?? [],
            };
            const nextQuestion = persisted.currentQuestion && !profile.answeredQuestionIds.includes(persisted.currentQuestion.id)
              ? persisted.currentQuestion
              : getNextQuestion(profile);
            if (!nextQuestion) {
              sessionStorage.removeItem(IN_PROGRESS_TEST_KEY);
            }
            if (nextQuestion) {
              setProfile(profile);
              setCurrentQuestion(nextQuestion);
              setAssessmentId(persisted.assessmentId ?? null);
              restored = Boolean(persisted.assessmentId);
            }
          }
        }
      } catch {
        sessionStorage.removeItem(IN_PROGRESS_TEST_KEY);
      }

      if (!restored) {
        try {
          const assessments = await getMyAssessments();
          const persisted = assessments.find(
            assessment => assessment.assessmentType === "VOCATIONAL_AREAS" &&
              assessment.status.toUpperCase() === "IN_PROGRESS" &&
              assessment.vocationalProfile &&
              !(Array.isArray(assessment.vocationalResults) && assessment.vocationalResults.length > 0),
          );

          if (persisted?.vocationalProfile) {
            const restoredProfile: ProfileState = {
              ...persisted.vocationalProfile,
              evidence: persisted.vocationalProfile.evidence.map(evidence => ({
                ...evidence,
                phase: evidence.phase ?? inferEvidencePhase(evidence.questionId),
              })),
              rankingHistory: persisted.vocationalProfile.rankingHistory ?? [],
            };

            const nextQuestion = restoredProfile.answeredQuestionIds.length > 0
              ? getNextQuestion(restoredProfile)
              : getInitialQuestion();
            if (nextQuestion) {
              setProfile(restoredProfile);
              setCurrentQuestion(nextQuestion);
              setAssessmentId(persisted.id);
              restored = true;
            }
          }
        } catch (error) {
          console.error("No se pudo recuperar la evaluación en progreso", error);
        }
      }

      setIsHydrated(true);
    };
    void restore();
  }, []);

  useEffect(() => {
    if (!isHydrated || assessmentId) return;
    startVocationalAssessment().then((assessment) => {
      setAssessmentId(assessment.id);
      void saveAssessmentEvent(assessment.id, {
        id: newId(), eventId: newId(), phase: "Perfil inicial", eventType: "phase_started",
      });
    }).catch((error) => {
      console.error("No se pudo iniciar la persistencia incremental", error);
    });
  }, [assessmentId, isHydrated]);

  useEffect(() => {
    if (!isHydrated || completedRef.current) return;
    try {
      sessionStorage.setItem(IN_PROGRESS_TEST_KEY, JSON.stringify({
        sessionId: "current",
        assessmentId,
        profile,
        currentQuestion,
      } satisfies PersistedTestState));
    } catch {
      // La sesión puede continuar aunque el storage no esté disponible.
    }
  }, [assessmentId, currentQuestion, isHydrated, profile]);


  // ==========================================================
  // RESET DE UI AL CAMBIAR DE PREGUNTA
  // ==========================================================

  useEffect(() => {

    if (!currentQuestion) {
      return;
    }

    setShowAiHint(false);

    setInputValue("");

    setMultiSelectValue([]);
    setCardSortNoInterestValue([]);

    

  }, [
    currentQuestion?.id,
    currentQuestion?.type,
    
  ]);


  

    useEffect(() => {
    if (!currentQuestion) return;

    setMultiSelectValue([]);

    if (currentQuestion.type === "slider") {
      setSliderValue([
        currentQuestion.sliderMin ?? 1,
      ]);
    }

    setInputValue(currentQuestion.id === "base_01"
      ? String(currentQuestion.sliderMin ?? 12)
      : "");
  }, [currentQuestion]);

  


  // ==========================================================
  // INFORMACIÓN DE FASE
  // ==========================================================

  const phase =
    currentQuestion?.phase ??
    profile.phase;

  const progressPhase = toProgressPhase(phase);

  const phaseIndex =
    PHASE_ORDER.indexOf(progressPhase);

  const phaseInfo =
    PHASE_COPY[progressPhase] ??
    {
      title: phase,
      description:
        "El motor está analizando tu perfil.",
    };


  // ==========================================================
  // PROGRESO
  // ==========================================================

  /*
   * El test no tiene una longitud fija: el motor puede cerrar cada fase
   * antes de utilizar todo su banco de preguntas. Por eso el progreso se
   * calcula con la fase actual y la capacidad real de esa fase, en lugar
   * de dividir por un número fijo de preguntas.
   *
   * Mientras haya una pregunta activa nunca mostramos 100%; ese valor queda
   * reservado para el estado terminado, que navega a la pantalla de resultados.
   */
  const answeredInPhase = profile.answeredQuestionIds.filter(
    questionId => questionProgressPhase(questionId) === progressPhase
  ).length;
  const phaseCapacity = PHASE_QUESTION_COUNTS[progressPhase];
  const phaseProgress = getPhaseQuestionProgress(answeredInPhase, phaseCapacity);
  const phaseFraction = getPhaseQuestionProgress(
    answeredInPhase + (currentQuestion ? 1 : 0),
    phaseCapacity,
  );
  const estimatedProgress =
    ((Math.max(phaseIndex, 0) + phaseFraction) / PHASE_ORDER.length) * 100;
  const progress = currentQuestion
    ? Math.min(99, estimatedProgress)
    : 0;


  // ==========================================================
  // RESPONDER
  // ==========================================================

  const advanceWithAnswer = async (
    value: string | string[] | number
  ) => {

    if (!currentQuestion) {
      return;
    }

    if (
      isAiThinking ||
      isFinalizing ||
      !isHydrated
    ) {
      return;
    }

    if (isAgeQuestion) {
      const age = typeof value === "number" ? value : Number(value);
      const minimumAge = currentQuestion.sliderMin ?? 12;
      const maximumAge = currentQuestion.sliderMax ?? 120;
      if (!Number.isInteger(age) || age < minimumAge || age > maximumAge) {
        setSubmissionError(`Escribe una edad entre ${minimumAge} y ${maximumAge} años.`);
        return;
      }
      value = age;
    }

    if (isCardSortQuestion) {
      const expected = new Set(currentQuestion.options ?? []);
      const selected = Array.isArray(value) ? value : multiSelectValue;
      const classified = new Set([...selected, ...cardSortNoInterestValue]);
      const isComplete = expected.size === 12
        && classified.size === expected.size
        && [...classified].every(option => expected.has(option));

      if (!isComplete) {
        setSubmissionError("Clasifica las 12 actividades antes de continuar.");
        return;
      }

      // El backend sigue recibiendo únicamente las opciones positivas,
      // exactamente como antes de esta presentación en dos grupos.
      value = selected;
    }


    // --------------------------------------------------------
    // ESTADO DE UI
    // --------------------------------------------------------

    setSubmissionError("");

    setIsAiThinking(true);


    try {

      /*
       * Pequeña pausa visual para conservar
       * la sensación de procesamiento adaptativo.
       */

      await new Promise(
        (resolve) =>
          setTimeout(resolve, 500)
      );


      // ------------------------------------------------------
      // MOTOR
      // ------------------------------------------------------

      const result =
        submitAnswer(
          profile,
          currentQuestion,
          value
        );

      console.log(
        "🚦 RESULTADO DEL MOTOR EN QUESTIONNAIRE:",
        {
          finished: result.finished,

          nextQuestionId:
            result.nextQuestion?.id ?? null,

          nextQuestionPhase:
            result.nextQuestion?.phase ?? null,

          currentQuestionId:
            currentQuestion.id,

          currentQuestionPhase:
            currentQuestion.phase,

          profileQuestionCount:
            result.profile.questionCount,

          answeredQuestionIds:
            result.profile.answeredQuestionIds,

          coverage:
            Object.values(
              result.profile.dimensions
            ).filter(
              dimension =>
                dimension.evidenceCount > 0
            ).length / 7,
        }
      );
      // ------------------------------------------------------
      // ACTUALIZAR PERFIL
      // ------------------------------------------------------

      setProfile(
        result.profile
      );

      if (assessmentId) {
        const answerWrite = saveAssessmentAnswer(assessmentId, {
          id: newId(),
          questionId: currentQuestion.id,
          phase: currentQuestion.phase,
          answerValue: value,
          position: result.profile.questionCount,
          questionText: currentQuestion.question,
          questionType: currentQuestion.type,
          options: currentQuestion.options,
        }).catch(error => console.error("No se pudo persistir la respuesta", error));
        pendingWrites.current.push(answerWrite);
        const eventWrite = saveAssessmentEvent(assessmentId, {
          id: newId(), eventId: newId(), phase: currentQuestion.phase, eventType: "question_answered",
          questionId: currentQuestion.id,
          metadata: { position: result.profile.questionCount },
        }).catch(error => console.error("No se pudo persistir el evento", error));
        pendingWrites.current.push(eventWrite);
        const progressWrite = progressWriteChain.current
          .catch(() => undefined)
          .then(() => updateAssessmentProgress(assessmentId, result.profile));
        progressWriteChain.current = progressWrite.catch(error => {
          console.error("No se pudo guardar el progreso del perfil", error);
        });
        pendingWrites.current.push(progressWrite);

        if (result.nextQuestion) {
          const nextPhase = result.nextQuestion.phase;
          if (nextPhase !== currentQuestion.phase) {
            pendingWrites.current.push(saveAssessmentEvent(assessmentId, {
              id: newId(), eventId: newId(), phase: currentQuestion.phase, eventType: "phase_completed",
              questionId: currentQuestion.id, metadata: { nextPhase },
            }).catch(error => console.error("No se pudo persistir el cierre de fase", error)));
            pendingWrites.current.push(saveAssessmentEvent(assessmentId, {
              id: newId(), eventId: newId(), phase: nextPhase, eventType: "phase_started",
              questionId: result.nextQuestion.id,
            }).catch(error => console.error("No se pudo persistir el inicio de fase", error)));
          }
          pendingWrites.current.push(saveAssessmentEvent(assessmentId, {
            id: newId(), eventId: newId(), phase: nextPhase, eventType: "question_selected",
            questionId: result.nextQuestion.id,
          }).catch(error => console.error("No se pudo persistir la selección de pregunta", error)));
        } else if (result.finished) {
          pendingWrites.current.push(saveAssessmentEvent(assessmentId, {
            id: newId(), eventId: newId(), phase: currentQuestion.phase, eventType: "test_completed",
            questionId: currentQuestion.id, metadata: { questionCount: result.profile.questionCount },
          }).catch(error => console.error("No se pudo persistir el cierre del test", error)));
        }
      }


      // ------------------------------------------------------
      // TERMINACIÓN
      // ------------------------------------------------------

      if (result.finished) {

        completedRef.current = true;

        const finalEffect = selectCelebrationPreset("final");
        setAchievementEffect({ effect: finalEffect, phaseChange: true });
        playCelebrationSound(finalEffect, "final");
        window.setTimeout(() => setAchievementEffect(null), 1320);

        setIsAiThinking(false);

        setResultsReady(false);
        setIsFinalizing(true);


        /*
         * Los resultados ya fueron calculados
         * por el engine.
         *
         * Aquí posteriormente podemos enviarlos
         * directamente al sistema de resultados.
         */

        if (result.results) {

          try {

            sessionStorage.setItem(
              "vocationalResults",
              JSON.stringify(
                result.results
              )
            );

              sessionStorage.setItem(
              "vocationalProfile",
              JSON.stringify(
                result.profile
              )
            );

            try {
              if (assessmentId) {
                storePendingVocationalCompletion({
                  assessmentId,
                  rawAnswers: Object.fromEntries(result.profile.answers.map(answer => [answer.questionId, answer.value])),
                  vocationalResults: result.results,
                  vocationalProfile: result.profile,
                });
              }
              if (assessmentId) {
                await Promise.allSettled(pendingWrites.current);
              }
              const persisted = assessmentId
                ? await finalizeVocationalAssessment(
                  assessmentId,
                  Object.fromEntries(result.profile.answers.map(answer => [answer.questionId, answer.value])),
                  result.results,
                  result.profile,
                )
                : await createAssessment(
                  Object.fromEntries(result.profile.answers.map(answer => [answer.questionId, answer.value])),
                  result.results,
                  result.profile,
                );
              if (persisted) {
                storeLastAssessment(persisted);
                clearPendingVocationalCompletion();
              }
            } catch (persistenceError) {
              console.error("No se pudo persistir el resultado vocacional en el backend", persistenceError);
            }

          } catch {
            // No bloquear el flujo si storage falla.
          }
        }

        sessionStorage.removeItem(IN_PROGRESS_TEST_KEY);


        recordUserActivity("ADAPTIVE_ASSESSMENT_COMPLETED");
        setResultsReady(true);

        return;
      }


      // ------------------------------------------------------
      // SIGUIENTE PREGUNTA
      // ------------------------------------------------------

      if (!result.nextQuestion) {

        setSubmissionError(
          "No se encontró una siguiente pregunta."
        );

        setIsAiThinking(false);

        return;
      }


      // ------------------------------------------------------
      // ACTUALIZAR PREGUNTA
      // ------------------------------------------------------

      const phaseChange = result.nextQuestion.phase !== currentQuestion.phase;
      const milestone: CelebrationMilestone = phaseChange ? "phase" : null;
      const effect = selectCelebrationPreset(milestone);
      setAchievementEffect({ effect, phaseChange });
      playCelebrationSound(effect, milestone);
      await new Promise(resolve => setTimeout(resolve, reducedMotion ? 180 : phaseChange ? 1050 : 900));
      setAchievementEffect(null);

      setCurrentQuestion(
        result.nextQuestion
      );

      setIsAiThinking(false);

    } catch (error) {

      console.error(
        "Error procesando respuesta:",
        error
      );

      setSubmissionError(
        "No pudimos procesar tu respuesta. Intenta nuevamente."
      );

      setIsAiThinking(false);

    }
  };


  // ==========================================================
  // MULTI SELECT
  // ==========================================================

  const toggleMultiSelect = (
  option: string
) => {

  if (
    isAiThinking ||
    isFinalizing
  ) {
    return;
  }

  setMultiSelectValue(
    (current) => {

      // ========================================================
      // 1. DESELECCIONAR
      // ========================================================

      if (current.includes(option)) {

        return current.filter(
          (item) =>
            item !== option
        );
      }


      // ========================================================
      // 2. LÍMITE DE SELECCIONES
      // ========================================================

      const maxSelections =
        currentQuestion?.maxSelections ?? Infinity;

      if (
        maxSelections !== undefined &&
        current.length >= maxSelections
      ) {
        return current;
      }


      // ========================================================
      // 3. AGREGAR AL FINAL
      //
      // El orden del array representa:
      //
      // [0] = 1.º → 1.0
      // [1] = 2.º → 0.7
      // [2] = 3.º → 0.4
      // ========================================================

      return [
        ...current,
        option,
      ];
    }
  );
};


  // ==========================================================
  // VALIDACIÓN
  // ==========================================================

  const canContinueMultiSelect =
    isCardSortQuestion
      ? (() => {
          const expected = new Set(currentQuestion?.options ?? []);
          const classified = new Set([...multiSelectValue, ...cardSortNoInterestValue]);
          return expected.size === 12
            && classified.size === expected.size
            && [...classified].every(option => expected.has(option));
        })()
      : currentQuestion?.ordered
    ? multiSelectValue.length === (
        currentQuestion.maxSelections ?? 3
      )
    : multiSelectValue.length > 0;

  const canContinueInput =
    inputValue.trim().length > 0;

  const ageValue = Number(inputValue);
  const canContinueAge = isAgeQuestion
    && Number.isInteger(ageValue)
    && ageValue >= (currentQuestion?.sliderMin ?? 12)
    && ageValue <= (currentQuestion?.sliderMax ?? 120);

  const classifyCard = (option: string, classification: CardClassification | null) => {
    if (!isCardSortQuestion || isAiThinking || isFinalizing) return;

    if (classification === "interested") {
      setMultiSelectValue(current => [...current.filter(item => item !== option), option]);
      setCardSortNoInterestValue(current => current.filter(item => item !== option));
      return;
    }

    if (classification === "not-interested") {
      setMultiSelectValue(current => current.filter(item => item !== option));
      setCardSortNoInterestValue(current => [...current.filter(item => item !== option), option]);
      return;
    }

    setMultiSelectValue(current => current.filter(item => item !== option));
    setCardSortNoInterestValue(current => current.filter(item => item !== option));
  };

  const multiSelectDisplayOptions = useMemo(() => {
    const options = currentQuestion?.options ?? [];
    const shouldRandomize =
      currentQuestion?.phase === "Perfil inicial" &&
      currentQuestion.type === "multi-select" &&
      !currentQuestion.ordered;

    if (!shouldRandomize) return options;

    // El orden se aleatoriza únicamente en la UI. Las respuestas siguen
    // viajando como textos y el motor las resuelve contra question.options.
    // Usamos una semilla estable para que la lista no cambie al seleccionar.
    let seed = Array.from(currentQuestion.id).reduce(
      (value, character) => value + character.charCodeAt(0),
      0
    );
    const shuffled = [...options];

    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      seed = (seed * 9301 + 49297) % 233280;
      const swapIndex = Math.floor((seed / 233280) * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [
        shuffled[swapIndex],
        shuffled[index],
      ];
    }

    return shuffled;
  }, [currentQuestion]);

  const multiSelectOptions = multiSelectDisplayOptions
    ?.map((option, index) => ({ option, index }))
    .sort((left, right) => {
      if (!currentQuestion?.ordered) return left.index - right.index;

      const leftSelectionIndex = multiSelectValue.indexOf(left.option);
      const rightSelectionIndex = multiSelectValue.indexOf(right.option);
      const leftSelected = leftSelectionIndex !== -1;
      const rightSelected = rightSelectionIndex !== -1;

      if (leftSelected && rightSelected) {
        return leftSelectionIndex - rightSelectionIndex;
      }

      if (leftSelected !== rightSelected) {
        return leftSelected ? -1 : 1;
      }

      return left.index - right.index;
    });

  const questionOptionIcons = useMemo(
    () => getUniqueFollowupOptionIcons(currentQuestion?.options ?? [], currentQuestion?.id ?? "question"),
    [currentQuestion],
  );
  const displayedOptionIcons = useMemo(
    () => getUniqueFollowupOptionIcons(multiSelectDisplayOptions ?? [], currentQuestion?.id ?? "question"),
    [currentQuestion?.id, multiSelectDisplayOptions],
  );

  const questionOptionCount = currentQuestion?.options?.length ?? 0;


  // ==========================================================
  // SIN PREGUNTA
  // ==========================================================

  if (!currentQuestion) {

    return (
      <div className="min-h-screen flex items-center justify-center">

        <Card className="bg-slate-900/50 border-purple-500/20 p-12 text-center">

          <h2 className="text-2xl font-semibold text-white mb-4">
            No hay preguntas disponibles
          </h2>

          <p className="text-purple-200/70">
            El motor no encontró una pregunta para continuar.
          </p>

        </Card>

      </div>
    );
  }


  // ==========================================================
  // UI
  // ==========================================================

  return (

    <main className={`questionnaire-reference experience questionnaire-options-${questionOptionCount} phase-${phaseIndex + 1} min-h-screen flex flex-col`}>

      <QuestionnaireShell
        step={isFinalizing ? 4 : phaseIndex}
        phaseProgress={isFinalizing ? 1 : phaseProgress}
        onHome={() => navigate("/")}
        soundMuted={celebrationSoundMuted}
        onToggleSound={() => {
          const nextMuted = !celebrationSoundMuted;
          setCelebrationSoundMutedState(nextMuted);
          setCelebrationSoundMuted(nextMuted);
        }}
      />
      <section className={`question-screen phase-${phaseIndex + 1}`}>
      <AnimatePresence>
        {achievementEffect && (
          <QuestionAchievementTransition
            effect={achievementEffect.effect}
            phaseChange={achievementEffect.phaseChange}
            reducedMotion={reducedMotion}
          />
        )}
      </AnimatePresence>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`question-landscape-${phaseIndex}`}
          className="question-landscape-transition"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
        >
          <QuestionLandscape phase={phaseIndex} />
        </motion.div>
      </AnimatePresence>
      {phaseIndex === 0 && <div className="question-clouds" aria-hidden="true"><span className="question-cloud cloud-one" /><span className="question-cloud cloud-two" /><span className="question-cloud cloud-three" /></div>}
      <QuestionFoliage />
      <div className="question-lower-symbols" aria-hidden="true">
        <span className="background-symbol lower-symbol-one">✦</span>
        <span className="background-symbol lower-symbol-two">◌</span>
        <span className="background-symbol lower-symbol-three">＋</span>
        <span className="background-symbol lower-symbol-four">✧</span>
        <span className="background-symbol lower-symbol-five">•</span>
        <span className="background-symbol lower-symbol-six">⌁</span>
        <span className="background-symbol lower-symbol-seven">✺</span>
        <span className="background-symbol lower-symbol-eight">◇</span>
        <span className="background-symbol lower-symbol-nine">·</span>
        <span className="background-symbol lower-symbol-ten">✣</span>
        <span className="background-symbol lower-symbol-eleven">○</span>
        <span className="background-symbol lower-symbol-twelve">⋰</span>
        <span className="background-symbol lower-symbol-thirteen">✧</span>
        <span className="background-symbol lower-symbol-fourteen">△</span>
        <span className="background-symbol lower-symbol-fifteen">⊹</span>
        <span className="background-symbol lower-symbol-sixteen">✦</span>
        <span className="background-symbol lower-symbol-seventeen">□</span>
        <span className="background-symbol lower-symbol-eighteen">∿</span>
        <span className="background-symbol lower-symbol-nineteen">✤</span>
        <span className="background-symbol lower-symbol-twenty">∘</span>
        <span className="background-symbol lower-symbol-twenty-one">⋆</span>
        <span className="background-symbol lower-symbol-twenty-two">⌇</span>
        <span className="background-symbol lower-symbol-twenty-three">◇</span>
        <span className="background-symbol lower-symbol-twenty-four">·</span>
        <span className="background-symbol lower-symbol-twenty-five">✳</span>
        <span className="background-symbol lower-symbol-twenty-six">◐</span>
        <span className="background-symbol lower-symbol-twenty-seven">⋄</span>
        <span className="background-symbol lower-symbol-twenty-eight">✥</span>
        <span className="background-symbol lower-symbol-twenty-nine">∴</span>
        <span className="background-symbol lower-symbol-thirty">⊙</span>
        <span className="background-symbol lower-symbol-thirty-one">✢</span>
        <span className="background-symbol lower-symbol-thirty-two">△</span>
        <span className="background-symbol lower-symbol-thirty-three">✻</span>
        <span className="background-symbol lower-symbol-thirty-four">◇</span>
        <span className="background-symbol lower-symbol-thirty-five">⊹</span>
        <span className="background-symbol lower-symbol-thirty-six">·</span>
      </div>


      {false && (<> {/* ======================================================
          HEADER
      ====================================================== */}

      <motion.div
        initial={{
          y: -20,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        className="questionnaire-header
          sticky
          top-0
          z-50
          backdrop-blur-xl
          bg-slate-950/70
          border-b
          border-purple-500/20
          p-6
        "
      >

        <div className="max-w-3xl mx-auto">

          <div className="flex items-center justify-between mb-4">

            <div className="flex items-center gap-2">

              <Brain className="w-6 h-6 text-purple-400" />

              <span className="text-white font-semibold">
                OrientaAI
              </span>

            </div>


            <Button
              variant="ghost"
              onClick={() =>
                navigate("/")
              }
              className="
                back-button
                text-purple-300
                hover:text-white
              "
            >
              Volver
            </Button>

          </div>


          <div className="space-y-2">

            <div className="flex items-center justify-between text-sm">

              <div className="flex flex-col">

                <span className="text-purple-300">

                  Bloque{" "}
                  {phaseIndex >= 0
                    ? phaseIndex + 1
                    : 1}{" "}
                  de{" "}
                  {PHASE_ORDER.length}
                  {" · "}
                  {phaseInfo.title}

                </span>


                <span className="
                  text-purple-300/70
                  text-xs
                ">
                  {phaseInfo.description}
                </span>

              </div>


              <span className="text-purple-300">

                {Math.round(progress)}%

              </span>

            </div>


            <Progress
              value={progress}
              className="h-2"
            />

          </div>

        </div>

      </motion.div></>)}


      {/* ======================================================
          CONTENIDO
      ====================================================== */}

      <div className="question-content
        flex-1
        flex
        items-center
        justify-center
        px-6
        py-12
      ">

        <div className="question-main-container max-w-3xl w-full">

          <AnimatePresence mode="wait">


            {/* ==================================================
                PROCESANDO
            ================================================== */}

            {isFinalizing ? (

              <Processing
                ready={resultsReady}
                onDone={() => {
                  setIsFinalizing(false);
                  navigate("/results");
                }}
              />

            ) : (


              /* =================================================
                 PREGUNTA
              ================================================= */

              <motion.div
                key={`question-${currentQuestion.id}`}
                initial={{
                  opacity: 0,
                  y: 16,
                  scale: 0.985,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: -12,
                  scale: 0.99,
                }}
                transition={{
                  duration: 0.42,
                  ease: "easeOut",
                }}
              >

                <Card className="question-card
                  bg-slate-900/50
                  border-purple-500/20
                  p-8
                  md:p-12
                  rounded-3xl
                ">


                  {/* ==========================================
                      FASE
                  ========================================== */}

                  <motion.div
                    className="question-title"
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay: 0.2,
                    }}
                  >

                    <div className="question-overline
                      mb-3
                      text-xs
                      uppercase
                      tracking-[0.35em]
                      text-purple-300/70
                    ">
                      {currentQuestion.phase}
                    </div>


                    <h1 className="
                      text-3xl
                      md:text-4xl
                      font-bold
                      text-white
                      mb-8
                      leading-tight
                    ">
                      {currentQuestion.question}
                    </h1>

                    {!isCardSortQuestion && (
                      <p className="question-guidance">
                        {currentQuestion.type === "multi-select"
                          ? currentQuestion.ordered
                            ? "Puedes elegir varias opciones en orden de importancia."
                            : "Puedes elegir varias opciones."
                          : currentQuestion.type === "slider"
                            ? currentQuestion.id === "base_01"
                              ? "Escribe tu edad para continuar."
                              : "Desliza para indicar tu respuesta."
                            : "Elige la opción que más se parezca a ti."}
                      </p>
                    )}

                  </motion.div>


                  {/* ==========================================
                      OPCIONES
                  ========================================== */}

                  <div className="space-y-4">


                    {/* ========================================
                        MULTIPLE CHOICE
                    ======================================== */}

                    {currentQuestion.type ===
                      "multiple-choice" && (

                      <motion.div
                        initial={{
                          opacity: 0,
                        }}
                        animate={{
                          opacity: 1,
                        }}
                        transition={{
                          delay: 0.3,
                        }}
                        className="fork-choices question-options space-y-3"
                      >

                        {currentQuestion.options?.map(
                          (
                            option,
                            index
                          ) => (

                            <motion.button
                              key={option}
                              type="button"

                              initial={{
                                opacity: 0,
                                x: -20,
                              }}

                              animate={{
                                opacity: 1,
                                x: 0,
                              }}

                              transition={{
                                delay:
                                  0.4 +
                                  index * 0.05,
                              }}

                              onClick={() =>
                                advanceWithAnswer(
                                  option
                                )
                              }

                              disabled={
                                isAiThinking ||
                                isFinalizing
                              }

                              className="path-card
                                w-full
                                p-5
                                rounded-2xl
                                bg-slate-800/50
                                border
                                border-purple-500/20
                                hover:border-purple-500/50
                                hover:bg-slate-800/70
                                text-left
                                text-white
                                transition-all
                                group
                              "
                            >

                              <div className="
                                flex
                                items-center
                                justify-between
                              ">

                                <span className="question-option-label text-lg">
                                  {currentQuestion.id !== "base_03" && (() => {
                                    const OptionIcon = questionOptionIcons[index];
                                    return <OptionIcon aria-hidden="true" className="question-option-icon h-6 w-6 shrink-0 text-purple-500" />;
                                  })()}
                                  {option}
                                </span>


                                <ArrowRight className="
                                  w-5
                                  h-5
                                  text-purple-400
                                  opacity-0
                                  group-hover:opacity-100
                                  group-hover:translate-x-1
                                  transition-all
                                " />

                              </div>

                            </motion.button>

                          )
                        )}

                      </motion.div>
                    )}

                    

                    {currentQuestion.type === "slider" && isAgeQuestion && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-6"
                      >
                        <div className="question-slider-panel rounded-2xl border border-purple-500/20 bg-slate-800/50 p-6">
                          <p className="mb-3 text-center text-sm font-medium text-purple-200">
                            Desliza para elegir tu edad
                          </p>
                          <AgeWheelPicker
                            value={ageValue}
                            min={currentQuestion.sliderMin ?? 12}
                            max={currentQuestion.sliderMax ?? 120}
                            onChange={(age) => {
                              setInputValue(String(age));
                              setSubmissionError("");
                            }}
                            onTick={playAgeTick}
                          />
                          <p id="age-answer-help" className="mt-3 text-center text-sm text-purple-300">
                            Debes tener al menos {currentQuestion.sliderMin ?? 12} años.
                          </p>
                        </div>

                        <Button
                          type="button"
                          onClick={() => advanceWithAnswer(ageValue)}
                          disabled={!canContinueAge || isAiThinking || isFinalizing}
                          className="question-continue-button w-full rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 py-6 text-lg text-white"
                        >
                          Continuar
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </motion.div>
                    )}

                    {currentQuestion.type === "slider" && !isAgeQuestion && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-6"
                      >
                        <div className="question-slider-panel p-6 rounded-2xl bg-slate-800/50 border border-purple-500/20">

                          <Slider
                            value={sliderValue}
                            onValueChange={setSliderValue}
                            min={currentQuestion.sliderMin ?? 1}
                            max={currentQuestion.sliderMax ?? 3}
                            step={1}
                            className="mb-4"
                          />

                          {currentQuestion.sliderLabel && (
                            <div className="question-slider-labels flex justify-between text-sm text-purple-300">
                              {currentQuestion.sliderLabel
                                .split(" - ")
                                .map((label, i) => (
                                  <span key={label + i}>
                                    {label}
                                  </span>
                                ))}
                            </div>
                          )}

                          <div className="text-center mt-6">
                            <div className="question-slider-value text-4xl font-bold text-purple-400 mb-2">
                              {sliderValue[0]}
                            </div>

                            <div className="question-slider-caption text-sm text-purple-300">
                              Valor seleccionado
                            </div>
                          </div>
                        </div>

                        <Button
                          type="button"
                          onClick={() => advanceWithAnswer(sliderValue[0])}
                          disabled={isAiThinking || isFinalizing}
                          className="question-continue-button w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-6 text-lg rounded-2xl"
                        >
                          Continuar
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                      </motion.div>
                    )}


                    {/* ========================================
                        MULTI SELECT
                    ======================================== */}

                    {currentQuestion.type === "multi-select" && isCardSortQuestion && (
                      <motion.div className="space-y-5">
                        <CardSorting
                          options={currentQuestion.options ?? []}
                          interested={multiSelectValue}
                          notInterested={cardSortNoInterestValue}
                          icons={Object.fromEntries(
                            (currentQuestion.options ?? []).map((option, index) => [option, questionOptionIcons[index]])
                          )}
                          onClassify={classifyCard}
                        />
                        {canContinueMultiSelect && (
                          <Button
                            type="button"
                            onClick={() => advanceWithAnswer(multiSelectValue)}
                            disabled={isAiThinking || isFinalizing}
                            className="w-full rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 py-6 text-lg text-white"
                          >
                            Continuar
                            <ArrowRight className="ml-2 h-5 w-5" />
                          </Button>
                        )}
                      </motion.div>
                    )}

                    {currentQuestion.type === "multi-select" && !isCardSortQuestion && (

                      <motion.div
                        initial={{
                          opacity: 0,
                        }}
                        animate={{
                          opacity: 1,
                        }}
                        transition={{
                          delay: 0.3,
                        }}
                        className="space-y-5"
                      >

                        {currentQuestion.ordered && (
                          <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="question-order-note rounded-2xl border-2 border-purple-300/50 bg-purple-500/15 p-5 shadow-lg shadow-purple-950/20"
                            role="note"
                          >
                            <div className="flex items-start gap-3">
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-purple-300 text-lg font-black text-slate-950">
                                !
                              </span>

                              <div className="space-y-1">
                                <p className="text-lg font-bold text-white">
                                  Selecciona {currentQuestion.maxSelections ?? 3} opciones en orden de importancia
                                </p>
                                <p className="text-base leading-relaxed text-purple-100/90">
                                  La primera que elijas será la número 1, la segunda la número 2 y la tercera la número 3.
                                </p>
                              </div>
                            </div>

                            <div className="mt-4 flex flex-wrap gap-2 text-sm font-semibold text-purple-100">
                              {[1, 2, 3].map((number) => (
                                <span
                                  key={number}
                                  className={`rounded-full border px-3 py-1.5 ${
                                    multiSelectValue[number - 1]
                                      ? "border-purple-200 bg-purple-200 text-slate-950"
                                      : "border-purple-300/30 bg-slate-950/30 text-purple-200/70"
                                  }`}
                                >
                                  {number}. {multiSelectValue[number - 1] ? "Elegida" : "Pendiente"}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        )}

                        <div className="question-options
                          grid
                          grid-cols-1
                          md:grid-cols-2
                          gap-3
                        ">

                          {multiSelectOptions?.map(
                            (
                            { option, index }
                            ) => {

                              const selectionIndex =
                                multiSelectValue.indexOf(option);

                              const isSelected =
                                selectionIndex !== -1;

                              const OptionIcon =
                                currentQuestion.id === "base_03"
                                  ? INITIAL_INTEREST_ICONS[option]
                                  : displayedOptionIcons[index];

                              return (

                                <motion.button
                                  key={option}
                                  type="button"

                                  initial={{
                                    opacity: 0,
                                    x: -20,
                                  }}

                                  animate={{
                                    opacity: 1,
                                    x: 0,
                                  }}

                                  transition={{
                                    layout: {
                                      duration: 0.28,
                                      ease: [0.22, 1, 0.36, 1],
                                    },
                                    default: {
                                      duration: 0.18,
                                    },
                                  }}

                                  layout="position"

                                  onClick={() =>
                                    toggleMultiSelect(
                                      option
                                    )
                                  }

                                  disabled={
                                    isAiThinking ||
                                    isFinalizing
                                  }

                                  className={`
                                    flex
                                    items-center
                                    justify-between
                                    gap-3
                                    rounded-2xl
                                    border
                                    p-4
                                    text-left
                                    transition-colors
                                    ${
                                      isSelected
                                    ? "border-purple-300 bg-purple-500/30 text-white shadow-lg shadow-purple-950/20"
                                        : "border-purple-500/20 bg-slate-800/50 text-purple-100 hover:border-purple-500/50 hover:bg-slate-800/70"
                                    }
                                  `}
                                >

                                  <div className="flex items-center gap-3">
                                    {currentQuestion.ordered && (
                                      <span
                                        aria-hidden={!isSelected}
                                        className={`
                                          flex
                                          h-7
                                          w-7
                                          shrink-0
                                          items-center
                                          justify-center
                                          rounded-full
                                          text-sm
                                          font-bold
                                          transition-colors
                                          ${
                                            isSelected
                                              ? "bg-purple-400 text-slate-950"
                                              : "border border-transparent text-transparent"
                                          }
                                        `}
                                      >
                                        {isSelected ? selectionIndex + 1 : ""}
                                      </span>
                                    )}

                                    {OptionIcon && (
                                      <OptionIcon
                                        aria-hidden="true"
                                        className="question-option-icon h-6 w-6 shrink-0 text-purple-500"
                                      />
                                    )}

                                    <span className="text-base">
                                      {option}
                                    </span>

                                  </div>


                                  <span className={`
                                    flex
                                    h-6
                                    w-6
                                    min-w-6
                                    shrink-0
                                    items-center
                                    justify-center
                                    rounded-full
                                    border
                                    ${
                                      isSelected
                                        ? "border-purple-300 bg-purple-300 text-slate-950"
                                        : "border-purple-400/40 text-transparent"
                                    }
                                  `}>

                                    <Check className="h-4 w-4" />

                                  </span>

                                </motion.button>

                              );
                            }
                          )}

                        </div>


                        <div
                          className="
                            flex
                            items-center
                            justify-between
                            text-sm
                            text-purple-300/70
                          "
                        >
                          <span>
                            {multiSelectValue.length}
                            {currentQuestion.maxSelections
                              ? ` de ${currentQuestion.maxSelections}`
                              : ""}
                            {" "}
                            seleccionadas
                          </span>

                        </div>


                        <Button
                          type="button"

                          onClick={() =>
                            advanceWithAnswer(
                              multiSelectValue
                            )
                          }

                          disabled={
                            !canContinueMultiSelect ||
                            isAiThinking ||
                            isFinalizing
                          }

                          className="
                            w-full
                            bg-gradient-to-r
                            from-purple-500
                            to-blue-500
                            text-white
                            py-6
                            text-lg
                            rounded-2xl
                          "
                        >
                          Continuar

                          <ArrowRight className="
                            w-5
                            h-5
                            ml-2
                          " />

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
      </section>
    </main>
  );
}
