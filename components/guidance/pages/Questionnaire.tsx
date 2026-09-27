// frontend/components/guidance/pages/Questionnaire.tsx

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { recordUserActivity } from "@/lib/feedbackEligibility";
import { motion, AnimatePresence } from "@/components/guidance/motion";
import {
  Brain,
  Sparkles,
  ArrowRight,
  Check,
} from "lucide-react";

import { Slider } from "@/components/guidance/ui/slider";
import { Button } from "@/components/guidance/ui/button";
import { Card } from "@/components/guidance/ui/card";
import { Progress } from "@/components/guidance/ui/progress";

import {
  getInitialQuestion,
  getNextQuestion,
  submitAnswer,
} from "@/vocational/engine";
import { createAssessment, finalizeVocationalAssessment, getMyAssessments, saveAssessmentAnswer, saveAssessmentEvent, startVocationalAssessment, storeLastAssessment, updateAssessmentProgress } from "@/lib/assessmentApi";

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

  const [submissionError, setSubmissionError] =
    useState("");

  const [showAiHint, setShowAiHint] =
    useState(false);

    const [sliderValue, setSliderValue] = useState([1]);
  

  const [inputValue, setInputValue] =
    useState("");

  const [multiSelectValue, setMultiSelectValue] =
    useState<string[]>([]);

  const [isHydrated, setIsHydrated] = useState(false);
  const [assessmentId, setAssessmentId] = useState<string | null>(null);
  const pendingWrites = useRef<Promise<unknown>[]>([]);
  const progressWriteChain = useRef<Promise<void>>(Promise.resolve());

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
            setProfile(profile);
            setCurrentQuestion(persisted.currentQuestion);
            setAssessmentId(persisted.assessmentId ?? null);
            restored = Boolean(persisted.assessmentId);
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
              assessment.vocationalProfile,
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

            setProfile(restoredProfile);
            setCurrentQuestion(
              restoredProfile.answeredQuestionIds.length > 0
                ? getNextQuestion(restoredProfile)
                : getInitialQuestion(),
            );
            setAssessmentId(persisted.id);
            restored = true;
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
    if (!isHydrated) return;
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
    PHASE_COPY[phase] ??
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
  const phaseFraction = Math.min(
    (answeredInPhase + (currentQuestion ? 1 : 0)) / phaseCapacity,
    1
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

        setIsAiThinking(false);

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
        navigate("/results");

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

    } finally {

      setIsFinalizing(false);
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
  currentQuestion?.ordered
    ? multiSelectValue.length === (
        currentQuestion.maxSelections ?? 3
      )
    : multiSelectValue.length > 0;

  const canContinueInput =
    inputValue.trim().length > 0;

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

    <div className="min-h-screen flex flex-col">


      {/* ======================================================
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
        className="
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
                text-purple-300
                hover:text-white
              "
            >
              Salir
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

      </motion.div>


      {/* ======================================================
          CONTENIDO
      ====================================================== */}

      <div className="
        flex-1
        flex
        items-center
        justify-center
        px-6
        py-12
      ">

        <div className="max-w-3xl w-full">

          <AnimatePresence mode="wait">


            {/* ==================================================
                PROCESANDO
            ================================================== */}

            {isAiThinking || isFinalizing ? (

              <motion.div
                key="thinking"
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.9,
                }}
              >

                <Card className="
                  bg-slate-900/50
                  backdrop-blur-xl
                  border-purple-500/20
                  p-12
                  rounded-3xl
                  text-center
                ">

                  <motion.div
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="
                      inline-flex
                      items-center
                      justify-center
                      w-20
                      h-20
                      rounded-full
                      bg-gradient-to-br
                      from-purple-500/20
                      to-blue-500/20
                      mb-6
                    "
                  >

                    <Sparkles
                      className="
                        w-10
                        h-10
                        text-purple-400
                      "
                    />

                  </motion.div>


                  <h2 className="
                    text-2xl
                    font-semibold
                    text-white
                    mb-3
                  ">
                    {isFinalizing
                      ? "Preparando tus resultados..."
                      : "Analizando tu respuesta..."}
                  </h2>


                  <p className="
                    text-purple-200/70
                  ">
                    {isFinalizing
                      ? "Estamos organizando tu perfil vocacional."
                      : "Estamos identificando qué información necesitamos conocer a continuación."}
                  </p>


                  <div className="
                    flex
                    items-center
                    justify-center
                    gap-2
                    mt-6
                  ">

                    {[0, 1, 2].map(
                      (item) => (

                        <motion.div
                          key={item}
                          animate={{
                            scale: [
                              1,
                              1.2,
                              1,
                            ],
                          }}
                          transition={{
                            duration: 0.8,
                            repeat: Infinity,
                            delay:
                              item * 0.2,
                          }}
                          className="
                            w-2
                            h-2
                            rounded-full
                            bg-purple-400
                          "
                        />

                      )
                    )}

                  </div>


                  {submissionError && (

                    <p className="
                      mt-6
                      text-sm
                      text-red-300
                    ">
                      {submissionError}
                    </p>

                  )}

                </Card>

              </motion.div>

            ) : (


              /* =================================================
                 PREGUNTA
              ================================================= */

              <motion.div
                key={`question-${currentQuestion.id}`}
                initial={{
                  opacity: 0,
                  x: 100,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                exit={{
                  opacity: 0,
                  x: -100,
                }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                }}
              >

                <Card className="
                  bg-slate-900/50
                  backdrop-blur-xl
                  border-purple-500/20
                  p-8
                  md:p-12
                  rounded-3xl
                ">


                  {/* ==========================================
                      FASE
                  ========================================== */}

                  <motion.div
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

                    <div className="
                      mb-3
                      text-xs
                      uppercase
                      tracking-[0.35em]
                      text-purple-300/70
                    ">
                      {currentQuestion.phase}
                    </div>


                    <h2 className="
                      text-3xl
                      md:text-4xl
                      font-bold
                      text-white
                      mb-8
                      leading-tight
                    ">
                      {currentQuestion.question}
                    </h2>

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
                        className="space-y-3"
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

                              className="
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

                                <span className="text-lg">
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

                    

                    {currentQuestion.type === "slider" && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-6"
                      >
                        <div className="p-6 rounded-2xl bg-slate-800/50 border border-purple-500/20">

                          <Slider
                            value={sliderValue}
                            onValueChange={setSliderValue}
                            min={currentQuestion.sliderMin ?? 1}
                            max={currentQuestion.sliderMax ?? 3}
                            step={1}
                            className="mb-4"
                          />

                          {currentQuestion.sliderLabel && (
                            <div className="flex justify-between text-sm text-purple-300">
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
                            <div className="text-4xl font-bold text-purple-400 mb-2">
                              {sliderValue[0]}
                            </div>

                            <div className="text-sm text-purple-300">
                              Valor seleccionado
                            </div>
                          </div>
                        </div>

                        <Button
                          type="button"
                          onClick={() => advanceWithAnswer(sliderValue[0])}
                          disabled={isAiThinking || isFinalizing}
                          className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-6 text-lg rounded-2xl"
                        >
                          Continuar
                          <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                      </motion.div>
                    )}


                    {/* ========================================
                        MULTI SELECT
                    ======================================== */}

                    {currentQuestion.type ===
                      "multi-select" && (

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
                            className="rounded-2xl border-2 border-purple-300/50 bg-purple-500/15 p-5 shadow-lg shadow-purple-950/20"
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

                        <div className="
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

                          <span>
                            {currentQuestion.ordered
                              ? "Selecciona en orden de importancia"
                              : "Puedes elegir varias opciones"}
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

    </div>
  );
}
