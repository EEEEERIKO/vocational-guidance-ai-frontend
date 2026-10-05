import { useNavigate } from "@/components/guidance/react-router-shim";
import { motion } from "@/components/guidance/motion";
import { AppShellHeader } from "@/components/guidance/AppShellHeader";
import { AlertCircle, AlertTriangle, ArrowRight, BookOpen, Brain, CheckCircle2, Lightbulb, Target, TrendingDown, Users, XCircle } from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const performanceData = [
  { month: "Ene", score: 85 }, { month: "Feb", score: 82 }, { month: "Mar", score: 78 },
  { month: "Abr", score: 75 }, { month: "May", score: 72 }, { month: "Jun", score: 70 },
];
const riskFactors = [
  { factor: "Rendimiento académico", level: "medium", score: 65, icon: BookOpen },
  { factor: "Motivación y compromiso", level: "high", score: 45, icon: Target },
  { factor: "Apoyo social y familiar", level: "low", score: 85, icon: Users },
  { factor: "Integración universitaria", level: "medium", score: 60, icon: CheckCircle2 },
];
const recommendations = [
  { title: "Estrategias de estudio", icon: BookOpen, tone: "purple", recommendations: ["Implementa la técnica Pomodoro (25 min estudio, 5 min descanso)", "Crea un horario de estudio consistente", "Busca grupos de estudio en tu universidad", "Utiliza recursos de apoyo académico disponibles"] },
  { title: "Apoyo académico", icon: Users, tone: "green", recommendations: ["Agenda una reunión con tu tutor académico", "Visita el centro de asesoramiento universitario", "Únete a clubes relacionados con tu carrera", "Participa en talleres de desarrollo de habilidades"] },
  { title: "Bienestar personal", icon: Target, tone: "sand", recommendations: ["Practica técnicas de manejo del estrés", "Mantén una rutina de sueño regular", "Haz ejercicio regularmente", "Conecta con servicios de salud mental si es necesario"] },
  { title: "Motivación y metas", icon: CheckCircle2, tone: "blue", recommendations: ["Establece metas SMART (específicas, medibles, alcanzables)", "Reflexiona sobre tus razones para estudiar esta carrera", "Celebra pequeños logros en tu camino", "Visualiza tu futuro profesional"] },
];
type RiskLevel = "low" | "medium" | "high";
function riskLabel(level: string) { return level === "low" ? "Bajo" : level === "high" ? "Alto" : "Medio"; }
function riskIcon(level: string) { return level === "low" ? CheckCircle2 : level === "high" ? XCircle : AlertCircle; }
function RiskBadge({ level }: { level: string }) { const Icon = riskIcon(level); return <span className={`dropout-risk-badge ${level}`}><Icon size={13} /> Riesgo {riskLabel(level)}</span>; }

export function DropoutRisk() {
  const navigate = useNavigate();
  const riskLevel: RiskLevel = "medium";
  const RiskIcon = riskIcon(riskLevel);
  return <div className="dropout-risk-page">
    <AppShellHeader active="risk" />
    <main className="dropout-risk-content">
      <section className="dropout-risk-hero"><div className="dropout-risk-hero-art" aria-hidden="true"><AlertTriangle size={34} /></div><span className="overline">Señales para acompañarte mejor</span><h1>Tu recorrido también<br /><em>merece apoyo.</em></h1><p>Observamos algunos factores que pueden influir en tu continuidad académica para ayudarte a tomar decisiones a tiempo.</p></section>
      <motion.section className="dropout-notice" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}><div className="dropout-notice-icon"><AlertTriangle size={19} /></div><div><span className="dropout-eyebrow">Información provisional</span><h2>Esta sección todavía no usa datos reales</h2><p>Los resultados mostrados aquí son solo de demostración. Aún no están conectados con datos reales del usuario ni con un modelo final de análisis, así que no deben interpretarse como un diagnóstico definitivo.</p></div></motion.section>
      <motion.section className={`dropout-summary ${riskLevel}`} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}><div className="dropout-summary-main"><div className="dropout-summary-icon"><RiskIcon size={30} /></div><div><span className="dropout-eyebrow">Nivel de riesgo de abandono</span><strong>{riskLabel(riskLevel)}</strong></div></div><div className="dropout-success"><span>Probabilidad de éxito</span><strong>68%</strong><div className="dropout-progress"><i style={{ width: "68%" }} /></div></div></motion.section>
      <motion.section className="dropout-section" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }}><div className="dropout-section-heading"><span className="dropout-section-icon"><TrendingDown size={19} /></span><div><span className="overline">Una señal a observar</span><h2>Tendencia de rendimiento académico</h2></div></div><div className="dropout-chart-card"><p>Tu rendimiento ha mostrado una tendencia descendente en los últimos meses. Es importante tomar acción preventiva.</p><div className="dropout-chart"><ResponsiveContainer width="100%" height={280}><AreaChart data={performanceData} margin={{ top: 12, right: 8, left: -24, bottom: 0 }}><defs><linearGradient id="dropoutScoreFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#7453a6" stopOpacity={.3} /><stop offset="95%" stopColor="#7453a6" stopOpacity={0} /></linearGradient></defs><XAxis dataKey="month" tick={{ fill: "#6c8178", fontSize: 10 }} axisLine={false} tickLine={false} /><YAxis domain={[0, 100]} tick={{ fill: "#6c8178", fontSize: 10 }} axisLine={false} tickLine={false} /><Tooltip contentStyle={{ background: "#fffdf7", border: "1px solid rgba(23,63,55,.14)", borderRadius: "8px", color: "#173f37" }} /><Area type="monotone" dataKey="score" stroke="#7453a6" strokeWidth={3} fill="url(#dropoutScoreFill)" /></AreaChart></ResponsiveContainer></div></div></motion.section>
      <motion.section className="dropout-section" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 }}><div className="dropout-section-heading"><span className="dropout-section-icon"><AlertTriangle size={19} /></span><div><span className="overline">Dónde poner atención</span><h2>Factores de riesgo detectados</h2></div></div><div className="dropout-factor-grid">{riskFactors.map((item) => { const FactorIcon = item.icon; return <article className="dropout-factor-card" key={item.factor}><div className={`dropout-factor-icon ${item.level}`}><FactorIcon size={20} /></div><div className="dropout-factor-copy"><h3>{item.factor}</h3><RiskBadge level={item.level} /></div><strong>{item.score}%</strong><div className="dropout-progress"><i className={item.level} style={{ width: `${item.score}%` }} /></div></article>; })}</div></motion.section>
      <motion.section className="dropout-section" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .4 }}><div className="dropout-section-heading"><span className="dropout-section-icon"><Brain size={19} /></span><div><span className="overline">Lectura inicial</span><h2>Insights detectados</h2></div></div><div className="dropout-insight-grid">{[["Desmotivación creciente", "Tus respuestas indican una disminución en la motivación hacia tus estudios actuales.", "high"], ["Falta de conexión social", "Puede que no te sientas completamente integrado en tu comunidad universitaria.", "medium"], ["Buena base familiar", "Tienes un fuerte apoyo familiar que es un factor protector importante.", "low"]].map(([title, description, level]) => <article className={`dropout-insight-card ${level}`} key={title}><RiskBadge level={level} /><h3>{title}</h3><p>{description}</p></article>)}</div></motion.section>
      <motion.section className="dropout-section" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .5 }}><div className="dropout-section-heading"><span className="dropout-section-icon"><Lightbulb size={19} /></span><div><span className="overline">Pequeños pasos posibles</span><h2>Recomendaciones personalizadas</h2></div></div><div className="dropout-recommendation-grid">{recommendations.map((category) => { const CategoryIcon = category.icon; return <article className={`dropout-recommendation-card ${category.tone}`} key={category.title}><div className="dropout-recommendation-icon"><CategoryIcon size={20} /></div><h3>{category.title}</h3><ul>{category.recommendations.map((recommendation) => <li key={recommendation}><CheckCircle2 size={14} /><span>{recommendation}</span></li>)}</ul></article>; })}</div></motion.section>
      <motion.section className="dropout-final-card" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .6 }}><span className="overline">No tienes que recorrerlo solo</span><h2>¿Necesitas más apoyo?</h2><p>Detectar estos factores temprano es el primer paso para superarlos. Tu espacio puede ayudarte a seguir construyendo una ruta más clara.</p><Button onClick={() => navigate("/dashboard")} className="dropout-primary-button">Ver Dashboard completo <ArrowRight size={17} /></Button></motion.section>
    </main>
  </div>;
}
