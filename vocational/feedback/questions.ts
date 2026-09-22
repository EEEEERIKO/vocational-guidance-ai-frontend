export type FeedbackQuestion = { id: string; type: "LIKERT" | "SINGLE_SELECT" | "MULTI_SELECT" | "TEXTAREA"; title: string; options?: string[]; maxSelections?: number; field?: string };
const scale = ["1 — Nada", "2 — Poco", "3 — Algo", "4 — Bastante", "5 — Mucho"];
export const respondentProfileQuestion = (evaluatorType: "STUDENT_USER" | "EVALUATOR"): FeedbackQuestion => ({
  id: "respondentProfile",
  field: "respondentProfile",
  type: "SINGLE_SELECT",
  title: evaluatorType === "STUDENT_USER"
    ? "¿Cuál de estas opciones describe mejor tu situación vocacional actual?"
    : "¿Cuál es tu principal relación con la orientación vocacional o con el sistema?",
  options: evaluatorType === "STUDENT_USER"
    ? [
        "Estoy estudiando secundaria o bachillerato y todavía no he elegido una carrera.",
        "Estoy estudiando secundaria o bachillerato y ya tengo una carrera en mente.",
        "Estoy en la universidad y sigo explorando opciones.",
        "Estoy en la universidad y tengo una carrera definida.",
        "Estoy considerando cambiar de carrera.",
        "Otra situación",
      ]
    : [
        "Orientador/a vocacional",
        "Docente",
        "Estudiante universitario/a",
        "Profesional con experiencia laboral",
        "Investigador/a o evaluador/a",
        "Familiar o acompañante",
        "Otra relación",
      ],
});
export const commonQuestions: FeedbackQuestion[] = [
  { id: "clarityGain", field: "clarityGain", type: "LIKERT", title: "Después de completar la evaluación, ¿qué tan claro tienes qué áreas vocacionales podrían encajar contigo?", options: ["1 — Nada claro", "2 — Poco claro", "3 — Moderadamente claro", "4 — Bastante claro", "5 — Muy claro"] },
  { id: "perceivedUtility", field: "perceivedUtility", type: "LIKERT", title: "¿Qué tan útil te pareció el resultado para pensar en tu orientación vocacional?", options: ["1 — Nada útil", "2 — Poco útil", "3 — Moderadamente útil", "4 — Bastante útil", "5 — Muy útil"] },
  { id: "selfPerceivedAlignment", field: "selfPerceivedAlignment", type: "SINGLE_SELECT", title: "¿Qué tan bien representa el resultado lo que tú sabes sobre tus propios intereses y capacidades?", options: ["A. No me representa", "B. Me representa poco", "C. Me representa parcialmente", "D. Me representa bastante", "E. Me representa mucho"] },
  { id: "discoveryEffect", field: "discoveryEffect", type: "SINGLE_SELECT", title: "Después de ver tu resultado, ¿qué ocurrió principalmente?", options: ["A. Confirmó exactamente lo que ya pensaba.", "B. Confirmó algunas ideas, pero también me hizo pensar en otras posibilidades.", "C. Me mostró posibilidades que no había considerado.", "D. El resultado no coincidió mucho con lo que pensaba.", "E. No estoy seguro/a."] },
  { id: "recommendationRelevance", field: "recommendationRelevance", type: "LIKERT", title: "¿Qué tan pertinentes te parecieron las áreas que aparecieron como principales en tu resultado?", options: ["1 — Nada pertinentes", "2 — Poco pertinentes", "3 — Parcialmente pertinentes", "4 — Bastante pertinentes", "5 — Muy pertinentes"] },
  { id: "adaptiveLogicPerception", field: "adaptiveLogicPerception", type: "LIKERT", title: "¿Sentiste que las preguntas se fueron adaptando de manera lógica según tus respuestas?", options: scale },
  { id: "questionRelevance", field: "questionRelevance", type: "SINGLE_SELECT", title: "¿Cómo percibiste las preguntas que te fueron presentando?", options: ["A. Muchas no parecían relevantes.", "B. Algunas fueron relevantes y otras no.", "C. En general fueron relevantes.", "D. La mayoría parecían estar muy relacionadas con mi perfil.", "E. Sentí que el sistema realmente estaba profundizando en lo que respondía."] },
  { id: "actionIntent", field: "actionIntent", type: "SINGLE_SELECT", title: "Después de realizar la evaluación, ¿qué tan probable es que hagas algo con la información obtenida?", options: ["A. Nada", "B. Poco", "C. Tal vez", "D. Probablemente", "E. Definitivamente"] },
];
export const studentQuestions: FeedbackQuestion[] = [
  { id: "preTestClarity", field: "preTestClarity", type: "SINGLE_SELECT", title: "Antes de realizar la evaluación, ¿qué tan claro tenías qué tipo de áreas vocacionales podían encajar contigo?", options: ["A. Nada claro", "B. Poco claro", "C. Más o menos claro", "D. Bastante claro", "E. Muy claro"] },
  { id: "studentOutcome", field: "studentOutcome", type: "SINGLE_SELECT", title: "Después de ver tu resultado, ¿qué sientes que te aportó principalmente la evaluación?", options: ["A. Confirmó algo que ya sabía.", "B. Me ayudó a organizar mejor mis ideas.", "C. Me mostró áreas que quiero investigar.", "D. Me hizo cuestionar algunas ideas que tenía.", "E. No me aportó información nueva."] },
  { id: "studentPerceivedBenefits", field: "studentPerceivedBenefits", type: "MULTI_SELECT", maxSelections: 2, title: "¿En qué te ayudó más el resultado?", options: ["Entender mejor mis intereses", "Identificar áreas que podría explorar", "Comparar diferentes posibilidades", "Confirmar una dirección que ya tenía", "Descubrir posibilidades nuevas", "Entender mejor mis fortalezas", "No me ayudó especialmente"] },
];
export const evaluatorQuestions: FeedbackQuestion[] = [
  { id: "systemResultCoherence", field: "systemResultCoherence", type: "LIKERT", title: "Desde una perspectiva de evaluación del sistema, ¿qué tan coherentes te parecen las áreas identificadas con las respuestas observadas?", options: ["1 — Nada coherentes", "2 — Poco coherentes", "3 — Parcialmente coherentes", "4 — Bastante coherentes", "5 — Muy coherentes"] },
  { id: "adaptiveMethodologyPerception", field: "adaptiveMethodologyPerception", type: "LIKERT", title: "¿Qué tan razonable te parece que el sistema seleccione preguntas diferentes según las respuestas anteriores?", options: ["1 — Nada razonable", "2 — Poco razonable", "3 — Moderadamente razonable", "4 — Bastante razonable", "5 — Muy razonable"] },
  { id: "educationalPotential", field: "educationalPotential", type: "SINGLE_SELECT", title: "¿Qué potencial ves para utilizarlo como apoyo en procesos de orientación con estudiantes?", options: ["A. Poco o ningún potencial actualmente.", "B. Tiene potencial, pero necesita mejoras importantes.", "C. Tiene un potencial moderado.", "D. Tiene buen potencial con algunos ajustes.", "E. Tiene un potencial alto como herramienta de apoyo."] },
];
export const finalQuestion = (student: boolean): FeedbackQuestion => ({ id: "openFeedback", field: "openFeedback", type: "TEXTAREA", title: student ? "¿Hubo algo en tu resultado que te haya hecho pensar de una manera diferente sobre tus opciones vocacionales?" : "Si pudieras cambiar una sola cosa del sistema antes de utilizarlo con más estudiantes, ¿qué cambiarías y por qué?" });
export const disagreementQuestion: FeedbackQuestion = { id: "disagreementReason", field: "disagreementReason", type: "SINGLE_SELECT", title: "¿Qué fue lo que menos coincidió con tu percepción?", options: ["A. El área principal.", "B. Las áreas secundarias.", "C. Las fortalezas o señales.", "D. La explicación del resultado.", "E. Las recomendaciones.", "F. Otro."] };
