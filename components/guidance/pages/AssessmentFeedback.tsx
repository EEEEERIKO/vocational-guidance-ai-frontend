"use client";

import { useEffect, useMemo, useState } from "react";
import { AppShellHeader } from "@/components/guidance/AppShellHeader";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageSquare } from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { Card } from "@/components/guidance/ui/card";
import { Textarea } from "@/components/guidance/ui/textarea";
import { getStoredLastAssessment } from "@/lib/assessmentApi";
import { createAssessmentFeedback, recordFeedbackEvent, updateAssessmentFeedback, type AssessmentFeedbackPayload, type FeedbackEvaluatorType } from "@/lib/assessmentFeedbackApi";
import { markFeedbackCompleted } from "@/lib/feedbackEligibility";
import { commonQuestions, disagreementQuestion, evaluatorQuestions, finalQuestion, respondentProfileQuestion, studentQuestions, type FeedbackQuestion } from "@/vocational/feedback/questions";

const VERSION = "FEEDBACK_V1";
const DRAFT_KEY = "orientaai-assessment-feedback-draft";
const numeric = (value: unknown) => typeof value === "string" && /^[1-5]/.test(value) ? Number(value[0]) : value;
function readDraft() { if (typeof window === "undefined") return null; try { return JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null") as { evaluatorType?: FeedbackEvaluatorType; answers?: Record<string, string | string[]>; position?: number; feedbackId?: string | null; idempotencyKey?: string } | null; } catch { return null; } }

export function AssessmentFeedback() {
  const navigate = useNavigate();
  const [evaluatorType, setEvaluatorType] = useState<FeedbackEvaluatorType | null>(() => readDraft()?.evaluatorType ?? null);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>(() => readDraft()?.answers ?? {});
  const [position, setPosition] = useState(() => readDraft()?.position ?? 0);
  const [feedbackId, setFeedbackId] = useState<string | null>(() => readDraft()?.feedbackId ?? null);
  const [idempotencyKey, setIdempotencyKey] = useState(() => readDraft()?.idempotencyKey ?? `feedback-${crypto.randomUUID()}`);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState(false);
  const [showEvaluatorSelection, setShowEvaluatorSelection] = useState(() => !readDraft()?.evaluatorType);
  const [startedAt] = useState(() => new Date().toISOString());

  useEffect(() => { if (evaluatorType) localStorage.setItem(DRAFT_KEY, JSON.stringify({ evaluatorType, answers, position, feedbackId, idempotencyKey, startedAt })); }, [evaluatorType, answers, position, feedbackId, idempotencyKey, startedAt]);
  useEffect(() => { const abandon = () => { if (feedbackId && !completed) void recordFeedbackEvent(feedbackId, "feedback_abandoned", position); }; window.addEventListener("beforeunload", abandon); return () => window.removeEventListener("beforeunload", abandon); }, [feedbackId, completed, position]);

  const questions = useMemo<FeedbackQuestion[]>(() => { if (!evaluatorType) return []; const specific = evaluatorType === "STUDENT_USER" ? studentQuestions : evaluatorQuestions; const alignment = String(answers.selfPerceivedAlignment ?? ""); const conditional = alignment.startsWith("A.") || alignment.startsWith("B.") ? [disagreementQuestion] : []; return [respondentProfileQuestion(evaluatorType), ...commonQuestions, ...specific, ...conditional, finalQuestion(evaluatorType === "STUDENT_USER")]; }, [evaluatorType, answers.selfPerceivedAlignment]);
  const current = questions[position];
  const answer = answers[current?.id];
  const exitFeedback = () => navigate("/dashboard");
  const selectEvaluator = async (type: FeedbackEvaluatorType) => {
    if (evaluatorType === type && feedbackId) {
      setShowEvaluatorSelection(false);
      return;
    }

    const changedEvaluator = evaluatorType !== null && evaluatorType !== type;
    const nextIdempotencyKey = changedEvaluator
      ? `feedback-${crypto.randomUUID()}`
      : idempotencyKey;

    if (changedEvaluator) {
      if (feedbackId) void recordFeedbackEvent(feedbackId, "feedback_abandoned", position);
      setAnswers({});
      setPosition(0);
      setFeedbackId(null);
      setIdempotencyKey(nextIdempotencyKey);
    }

    setEvaluatorType(type);
    setShowEvaluatorSelection(false);
    const stored = getStoredLastAssessment();
    try {
      const record = await createAssessmentFeedback({ idempotencyKey: nextIdempotencyKey, assessmentId: stored?.id ?? null, evaluatorType: type, feedbackContext: "ADAPTIVE_ASSESSMENT", questionnaireVersion: VERSION, status: "DRAFT", startedAt });
      setFeedbackId(record.id);
      void recordFeedbackEvent(record.id, "feedback_started", 0);
    } catch { /* el borrador local queda disponible */ }
  };
  const choose = (value: string) => setAnswers(currentAnswers => ({ ...currentAnswers, [current.id]: value }));
  const toggle = (value: string) => { const currentValues = Array.isArray(answer) ? answer : []; const next = currentValues.includes(value) ? currentValues.filter(item => item !== value) : currentValues.length < (current.maxSelections ?? 2) ? [...currentValues, value] : currentValues; setAnswers(currentAnswers => ({ ...currentAnswers, [current.id]: next })); };
  const submit = async () => { setSending(true); setError(""); const assessment = getStoredLastAssessment(); const payload: AssessmentFeedbackPayload = { assessmentId: assessment?.id ?? null, evaluatorType: evaluatorType!, feedbackContext: "ADAPTIVE_ASSESSMENT", questionnaireVersion: VERSION, status: "COMPLETED", startedAt, questionCountShown: questions.length, lastQuestionReached: questions.length, answers: Object.entries(answers).map(([questionId, value], index) => ({ questionId, responseType: questions.find(question => question.id === questionId)?.type ?? "UNKNOWN", responseValue: Array.isArray(value) ? value : numeric(value), responseText: questions.find(question => question.id === questionId)?.type === "TEXTAREA" ? String(value) : undefined, position: index })), ...Object.fromEntries(Object.entries(answers).map(([key, value]) => [key, Array.isArray(value) ? value : numeric(value)])) }; try { if (feedbackId) await updateAssessmentFeedback(feedbackId, payload); else await createAssessmentFeedback({ ...payload, idempotencyKey }); localStorage.removeItem(DRAFT_KEY); markFeedbackCompleted(); setCompleted(true); } catch { setError("No pudimos guardar tus respuestas. Tu borrador sigue guardado; inténtalo de nuevo."); } finally { setSending(false); } };
  const next = () => { const isEmpty = !answer || (Array.isArray(answer) && answer.length === 0); if (isEmpty && current.type !== "TEXTAREA") return; if (position === questions.length - 1) void submit(); else setPosition(value => value + 1); };
  const previous = () => {
    if (position === 0) {
      setShowEvaluatorSelection(true);
      return;
    }
    setPosition(value => value - 1);
  };

  if (completed) return <div className="min-h-screen"><AppShellHeader active="feedback" minimal /><main className="mx-auto max-w-xl px-6 py-24 text-center"><CheckCircle2 className="mx-auto h-14 w-14 text-emerald-300" /><h1 className="mt-5 text-3xl font-black text-white">Gracias por compartir tu experiencia.</h1><p className="mt-3 text-purple-100/70">Tu respuesta nos ayudará a entender qué funciona y qué necesitamos mejorar.</p><Button onClick={() => navigate("/dashboard")} className="mt-7 bg-cyan-300 text-slate-950">Volver a mi dashboard</Button></main></div>;

  return <div className="relative min-h-screen"><AppShellHeader active="feedback" minimal /><Button type="button" variant="ghost" onClick={exitFeedback} className="absolute left-4 top-20 z-10 text-purple-100/70 hover:bg-white/10 hover:text-white"><ArrowLeft className="mr-2 h-4 w-4" />Salir</Button><main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 md:py-16">{showEvaluatorSelection ? <Card className="border-white/10 bg-white/[0.06] p-7 md:p-10"><MessageSquare className="h-9 w-9 text-cyan-200" /><h1 className="mt-5 text-3xl font-black text-white">¿Qué te llevas de esta evaluación?</h1><p className="mt-3 text-purple-100/70">Tu respuesta nos ayuda a evaluar cómo funciona OrientaAI. No hay respuestas correctas o incorrectas.</p><p className="mt-8 font-semibold text-white">¿Cuál describe mejor tu relación con esta prueba?</p><div className="mt-4 grid gap-3"><Button variant="outline" onClick={() => void selectEvaluator("STUDENT_USER")} className="h-auto justify-start border-white/15 p-4 text-left text-white hover:bg-white/10">Estoy explorando mi propio perfil vocacional.</Button><Button variant="outline" onClick={() => void selectEvaluator("EVALUATOR")} className="h-auto justify-start border-white/15 p-4 text-left text-white hover:bg-white/10">Estoy probando o evaluando la plataforma.</Button></div></Card> : <Card className="border-white/10 bg-white/[0.06] p-6 md:p-9"><div className="mb-8 flex justify-end"><span className="h-2 w-full overflow-hidden rounded-full bg-white/10" aria-label="Progreso del cuestionario"><span className="block h-full rounded-full bg-cyan-300 transition-all" style={{ width: `${((position + 1) / questions.length) * 100}%` }} /></span></div><h1 className="text-2xl font-bold leading-snug text-white md:text-3xl">{current.title}</h1>{current.type === "TEXTAREA" ? <Textarea className="mt-7 min-h-32" value={typeof answer === "string" ? answer : ""} onChange={event => choose(event.target.value)} placeholder="Escribe tu respuesta (opcional)" /> : <div className="mt-7 grid gap-3">{current.options?.map(option => <Button key={option} variant="outline" onClick={() => current.type === "MULTI_SELECT" ? toggle(option) : choose(option)} className={`h-auto justify-start whitespace-normal p-4 text-left ${Array.isArray(answer) && answer.includes(option) || answer === option ? "border-cyan-200 bg-cyan-300/25 text-white ring-2 ring-cyan-300/50 shadow-[0_0_0_1px_rgba(103,232,249,0.35)]" : "border-white/15 text-purple-100/80 transition-all duration-200 hover:border-cyan-200/60 hover:bg-white/10"}`}>{option}</Button>)}</div>}{error && <p className="mt-5 text-sm text-red-200">{error}</p>}<div className="mt-8 flex justify-between"><Button type="button" variant="ghost" onClick={previous} disabled={sending} className="text-purple-100/70"><ArrowLeft className="mr-2 h-4 w-4" />Atrás</Button><Button type="button" onClick={next} disabled={current.type !== "TEXTAREA" && (!answer || (Array.isArray(answer) && answer.length === 0)) || sending} className="bg-cyan-300 text-slate-950">{sending ? "Guardando..." : position === questions.length - 1 ? "Enviar evaluación" : "Continuar"}<ArrowRight className="ml-2 h-4 w-4" /></Button></div></Card>}</main></div>;
}
