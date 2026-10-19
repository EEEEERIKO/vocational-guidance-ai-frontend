import { useNavigate } from "@/components/guidance/react-router-shim";
import { motion } from "@/components/guidance/motion";
import { AppShellHeader } from "@/components/guidance/AppShellHeader";
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  HeartHandshake,
  Lightbulb,
  MessageCircle,
  Users,
} from "lucide-react";
import { Button } from "@/components/guidance/ui/button";

const commonCases = [
  { title: "La carga académica se vuelve inmanejable", description: "Varias materias difíciles, entregas acumuladas o vacíos de bases pueden hacer que el estudiante sienta que ya no puede ponerse al día.", action: "Pedir tutoría y priorizar las materias más urgentes.", icon: BookOpen, tone: "purple" },
  { title: "La carrera deja de sentirse propia", description: "A veces el problema no es falta de capacidad, sino una diferencia entre lo que se esperaba de la carrera y la experiencia real del programa.", action: "Hablar con orientación y explorar alternativas antes de abandonar.", icon: Lightbulb, tone: "sand" },
  { title: "Aparecen dificultades económicas", description: "Transporte, materiales, alimentación, conectividad o la necesidad de trabajar pueden reducir el tiempo y la energía disponibles para estudiar.", action: "Consultar becas, financiación, apoyos y opciones de horario.", icon: BriefcaseBusiness, tone: "green" },
  { title: "El bienestar empieza a deteriorarse", description: "Estrés constante, agotamiento, ansiedad o aislamiento pueden afectar la concentración y hacer que pedir ayuda parezca más difícil.", action: "Buscar apoyo psicológico o de bienestar cuanto antes.", icon: HeartHandshake, tone: "blue" },
];

const earlySignals = [
  "Dejar de asistir o entregar trabajos durante varias semanas.",
  "Sentir que no se entiende lo básico y evitar preguntar por vergüenza.",
  "Pensar con frecuencia en retirarse, aunque todavía no se haya tomado una decisión.",
  "Alejarse del grupo, perder rutinas de sueño o estudiar siempre al límite.",
];

const preventionActions = [
  { title: "Habla antes de llegar al límite", description: "Acércate a un docente, tutor, coordinación o persona de confianza cuando notes una señal. Pedir ayuda temprano abre más opciones.", icon: MessageCircle },
  { title: "Divide el problema en pasos", description: "Haz una lista breve: qué materia necesita atención, qué entrega es más urgente y qué apoyo concreto vas a solicitar.", icon: CheckCircle2 },
  { title: "Construye una red", description: "Estudiar con compañeros, participar en grupos y mantener contacto con la comunidad ayuda a no afrontar las dificultades en soledad.", icon: Users },
  { title: "Revisa tus opciones", description: "Una pausa, menos materias, un cambio de horario o una orientación vocacional pueden ser decisiones de cuidado, no un fracaso.", icon: ArrowRight },
];

export function DropoutRisk() {
  const navigate = useNavigate();

  return <div className="dropout-risk-page">
    <AppShellHeader active="risk" />
    <main className="dropout-risk-content dropout-information-page">
      <section className="dropout-risk-hero">
        <div className="dropout-risk-hero-art" aria-hidden="true"><HeartHandshake size={34} /></div>
        <span className="overline">Información para prevenir a tiempo</span>
        <h1>Continuar también<br /><em>se construye.</em></h1>
        <p>La deserción universitaria casi nunca ocurre por una sola razón. Reconocer las señales y encontrar apoyo temprano puede cambiar el rumbo.</p>
      </section>

      <motion.section className="dropout-notice dropout-information-intro" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
        <div className="dropout-notice-icon"><AlertCircle size={19} /></div>
        <div><span className="dropout-eyebrow">Una mirada general</span><h2>No es una etiqueta ni un diagnóstico</h2><p>Esta página reúne situaciones frecuentes y formas de prevención. Cada estudiante vive una combinación distinta de factores; tener una dificultad no significa que vaya a abandonar sus estudios.</p></div>
      </motion.section>

      <section className="dropout-information-highlights" aria-label="Ideas principales">
        <article><strong>01</strong><span>Detectar temprano</span><p>Las señales pequeñas también merecen atención.</p></article>
        <article><strong>02</strong><span>Pedir apoyo</span><p>No es necesario resolverlo todo a solas.</p></article>
        <article><strong>03</strong><span>Tomar decisiones</span><p>Hay más opciones antes de abandonar.</p></article>
      </section>

      <motion.section className="dropout-section dropout-information-section" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}>
        <div className="dropout-section-heading"><span className="dropout-section-icon"><Users size={19} /></span><div><span className="overline">Situaciones frecuentes</span><h2>¿Qué puede llevar a una persona a desconectarse?</h2></div></div>
        <div className="dropout-case-grid">{commonCases.map((item) => { const Icon = item.icon; return <article className={`dropout-case-card ${item.tone}`} key={item.title}><div className="dropout-case-icon"><Icon size={20} /></div><h3>{item.title}</h3><p>{item.description}</p><span><ArrowRight size={14} /> {item.action}</span></article>; })}</div>
      </motion.section>

      <motion.section className="dropout-section dropout-signals-section" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }}>
        <div className="dropout-section-heading"><span className="dropout-section-icon"><AlertCircle size={19} /></span><div><span className="overline">Señales tempranas</span><h2>Presta atención a estos cambios</h2></div></div>
        <div className="dropout-signals-card"><div className="dropout-signals-illustration" aria-hidden="true"><span>¿</span><i /><i /><i /></div><div><p className="dropout-signals-lead">Una señal aislada no define la situación. Varias señales sostenidas sí pueden indicar que es momento de conversar con alguien.</p><ul>{earlySignals.map((signal) => <li key={signal}><CheckCircle2 size={16} /><span>{signal}</span></li>)}</ul></div></div>
      </motion.section>

      <motion.section className="dropout-section dropout-information-section" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 }}>
        <div className="dropout-section-heading"><span className="dropout-section-icon"><Lightbulb size={19} /></span><div><span className="overline">Acciones de prevención</span><h2>Pequeños pasos que pueden ayudar</h2></div></div>
        <div className="dropout-prevention-grid">{preventionActions.map((item, index) => { const Icon = item.icon; return <article key={item.title}><div className="dropout-prevention-number">0{index + 1}</div><div className="dropout-prevention-icon"><Icon size={19} /></div><h3>{item.title}</h3><p>{item.description}</p></article>; })}</div>
      </motion.section>

      <motion.section className="dropout-help-route" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .4 }}>
        <div><span className="overline">Si te está pasando ahora</span><h2>Empieza por una conversación concreta.</h2><p>Puedes decir: “Estoy teniendo dificultades para continuar y necesito revisar mis opciones”. Esa frase ya es un primer paso.</p></div>
        <div className="dropout-help-route-steps"><span><b>1</b> Reconoce lo que cambió</span><span><b>2</b> Cuenta con alguien</span><span><b>3</b> Acuerden el siguiente paso</span></div>
      </motion.section>

      <motion.section className="dropout-final-card" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .5 }}>
        <span className="overline">Tu recorrido merece acompañamiento</span><h2>Revisa tu mapa y tus próximos pasos</h2><p>El dashboard puede ayudarte a organizar tus señales, explorar tu dirección vocacional y encontrar una acción concreta para seguir avanzando.</p><Button onClick={() => navigate("/dashboard")} className="dropout-primary-button">Ver Dashboard <ArrowRight size={17} /></Button>
      </motion.section>
    </main>
  </div>;
}
