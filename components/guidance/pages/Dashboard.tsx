"use client";

import { useCallback, useEffect, useMemo, useState, type ChangeEvent } from "react";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { ArrowRight, BookOpen, Check, Circle, Compass, Download, FileText, Route, Send, X } from "lucide-react";
import { authService } from "@/lib/auth/authService";
import { clearPendingVocationalCompletion, finalizeVocationalAssessment, getMyAssessments, getPendingVocationalCompletion, getVocationalResults, type AssessmentRecord } from "@/lib/assessmentApi";
import { getMyChasideAssessments, type ChasideAssessmentSummary } from "@/lib/chasideApi";
import { analyzeIcfesReport, getLatestIcfesReport, type IcfesAnalysisRecord } from "@/lib/icfesApi";
import { buildVocationalResultViewModel, type VocationalResultViewModel } from "@/vocational/results/viewModel";
import { buildDashboardViewModel, type DashboardViewModel } from "@/vocational/dashboard/viewModel";
import type { ProfileState, VocationalArea } from "@/vocational/types";
import type { VocationalResult } from "@/vocational/engine/scoring";
import { SIGNALS } from "@/vocational/signals";
import { recordUserActivity, markFeedbackPromptShown, shouldShowFeedback } from "@/lib/feedbackEligibility";
import { getAreaConnectionPhrase } from "@/vocational/dashboard/areaConnections";
import { getAreaConnectionFlow } from "@/vocational/dashboard/areaConnectionFlows";
import { AppShellHeader } from "@/components/guidance/AppShellHeader";
import { downloadVocationalReport } from "@/lib/reportApi";

const DASHBOARD_CACHE_KEY = "orientaai-dashboard-cache-v1";
type DashboardCache = { assessments: AssessmentRecord[]; chaside: ChasideAssessmentSummary | null; icfes: IcfesAnalysisRecord | null; vocational: VocationalResultViewModel | null; savedAt: number };
function dashboardCacheKey() { const user = authService.getUser(); return `${DASHBOARD_CACHE_KEY}:${user?.id ?? user?.email ?? "anonymous"}`; }
function readDashboardCache(): DashboardCache | null { if (typeof window === "undefined") return null; try { const value = JSON.parse(sessionStorage.getItem(dashboardCacheKey()) ?? "null") as DashboardCache | null; return value?.savedAt ? value : null; } catch { return null; } }
function writeDashboardCache(value: Omit<DashboardCache, "savedAt">) { try { sessionStorage.setItem(dashboardCacheKey(), JSON.stringify({ ...value, savedAt: Date.now() })); } catch { /* La caché es opcional. */ } }

function initials(value: string) { return value.split("@")[0].split(/[._\s-]+/).map((part) => part[0]?.toUpperCase()).join("").slice(0, 2) || "ES"; }
function SectionTitle({ overline, title, description }: { overline: string; title: string; description: string }) { return <div className="dashboard-section-heading"><div><span className="overline">{overline}</span><h2>{title}</h2></div><p>{description}</p></div>; }
function ErrorNotice({ message, onRetry }: { message: string; onRetry: () => void }) { return <div className="dashboard-error"><p>{message}</p><button type="button" onClick={onRetry}>Reintentar <ArrowRight size={15} /></button></div>; }
function SourceStatus({ label, detail, available }: { label: string; detail: string; available: boolean }) { return <div className="source-status"><i className={available ? "complete" : ""}>{available ? <Check size={13} /> : <Circle size={13} />}</i><span><strong>{label}</strong><small>{available ? detail : "Incompleto"}</small></span></div>; }
function shortAreaName(name: string) {
  return name.trim().split(/[\s,]+/).find(Boolean)?.replace(/[.,]/g, "").slice(0, 18).toUpperCase() || "ÁREA";
}
function areaInitial(name: string) {
  return shortAreaName(name).charAt(0);
}
const RESUME_PHASES = ["Perfil inicial", "Exploración", "Contraste", "Confirmación", "Descarte"] as const;
type ResumePhase = (typeof RESUME_PHASES)[number];
function getResumePhase(assessment: AssessmentRecord | null): ResumePhase {
  const phase = [assessment?.currentPhase, assessment?.vocationalProfile?.phase].find((value) => RESUME_PHASES.includes(value as ResumePhase));
  return (phase as ResumePhase | undefined) ?? "Perfil inicial";
}
function hasCompletedVocationalSnapshot(assessment: AssessmentRecord): boolean {
  const hasResults = Boolean(assessment.vocationalProfile && Array.isArray(assessment.vocationalResults) && assessment.vocationalResults.length > 0);
  return hasResults || (assessment.status.toUpperCase() === "COMPLETED" && Boolean(assessment.vocationalProfile || assessment.vocationalResults));
}
function readSessionVocationalSnapshot(): { profile: ProfileState; results: VocationalResult[] } | null {
  if (typeof window === "undefined") return null;
  try {
    const profile = JSON.parse(sessionStorage.getItem("vocationalProfile") ?? "null") as ProfileState | null;
    const results = JSON.parse(sessionStorage.getItem("vocationalResults") ?? "null") as VocationalResult[] | null;
    return profile && Array.isArray(results) && results.length > 0 ? { profile, results } : null;
  } catch {
    return null;
  }
}
function ProfileSignalArt({ type }: { type: "technology" | "research" | "build" }) { return <svg viewBox="0 0 120 90" aria-hidden="true"><path className="signal-art-ground" d="M4 78c26-17 47-6 66-14 18-8 31-5 46 4v18H4V78Z" />{type === "technology" && <g className="signal-art-line"><rect x="30" y="19" width="59" height="42" rx="6" /><path d="M47 73h26M60 61v12M42 33l9 7-9 7M59 47h16" /><circle cx="91" cy="22" r="4" /><path d="M89 25 82 32" /></g>}{type === "research" && <g className="signal-art-line"><circle cx="52" cy="39" r="22" /><path d="m68 55 20 20M41 39h22M52 28v22" /><circle cx="91" cy="18" r="4" /><circle cx="99" cy="31" r="2" /></g>}{type === "build" && <g className="signal-art-line"><path d="M23 68h75M30 68V45h28v23M58 68V29h33v39M68 41h10M68 52h10M40 55h9" /><path d="m39 45 8-13 8 13" /></g>}</svg>; }
function GuideCharacter({ compact = false }: { compact?: boolean }) { return <svg className={`guide-character ${compact ? "is-compact" : ""}`} viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="44" fill="#dfe8d8" /><path d="M19 75c13-14 24-13 31-24 7 10 17 11 28 24H19Z" fill="#315e51" opacity=".25" /><path d="M28 44c0-16 9-27 22-27s23 11 23 27v17c0 13-10 23-23 23S28 74 28 61V44Z" fill="#fffaf0" stroke="#7453a6" strokeWidth="3" /><path d="M29 46c1-18 10-29 23-29 10 0 18 7 21 18-10 2-18-1-24-8-4 9-11 15-20 19Z" fill="#7453a6" /><circle cx="40" cy="53" r="2.5" fill="#173f37" /><circle cx="59" cy="53" r="2.5" fill="#173f37" /><path d="M43 65c4 3 9 3 13 0" fill="none" stroke="#173f37" strokeWidth="2.5" strokeLinecap="round" /><path d="M66 68c8-8 14-8 19-4v20H66V68Z" fill="#d7a565" /><circle cx="76" cy="72" r="7" fill="#fffaf0" stroke="#7453a6" strokeWidth="2" /><path d="m76 67 2 5-2 5-2-5 2-5Z" fill="#7453a6" /></svg>; }
function signalArtType(title: string, index: number): "technology" | "research" | "build" {
  const value = title.toLowerCase();
  if (/tecnolog|digital|lógic|sistema|resolver|técnic|numér|financier/.test(value)) return "technology";
  if (/investig|analiz|cien|comprender|pensamiento|naturaleza|sociedad|argument/.test(value)) return "research";
  if (/constru|crear|diseñ|comun|lider|enseñ|acompañ|cuidar|ayudar/.test(value)) return "build";
  return index === 0 ? "technology" : index === 1 ? "research" : "build";
}

type NearRouteConfig = { label: string; title: string; description: string; bridge: string; tryTitle: string; tryDescription: string; compareTitle: string; compareDescription: string; motif: "screen" | "microscope" | "health" | "people" | "business" | "finance" | "communication" | "creative" | "education" | "justice" | "space" | "nature" };

const NEAR_ROUTE_CONFIG: Record<VocationalArea, NearRouteConfig> = {
  A1: { label: "Tecnología y Computación", title: "Las ideas también se vuelven sistemas.", description: "Prueba una herramienta digital, automatiza una tarea pequeña y observa qué parte del proceso te da más energía.", bridge: "Diseñar soluciones digitales", tryTitle: "Prototipo digital", tryDescription: "Crea una pantalla, una automatización o una pequeña solución y registra qué disfrutas del proceso.", compareTitle: "Resuelve con código", compareDescription: "Contrasta esa experiencia con un reto lógico de tu dirección principal.", motif: "screen" },
  A2: { label: "Ciencia e Investigación", title: "Cada pregunta puede abrir un territorio.", description: "Formula una pregunta, reúne evidencia y observa si disfrutas más descubrir, contrastar o explicar lo que encuentras.", bridge: "Explorar una hipótesis", tryTitle: "Mini investigación", tryDescription: "Diseña una observación breve, reúne datos y escribe qué patrón apareció.", compareTitle: "Contrasta la evidencia", compareDescription: "Compara tus hallazgos con una explicación que ya conocías.", motif: "microscope" },
  A3: { label: "Salud y Bienestar", title: "Cuidar también es construir bienestar.", description: "Observa una necesidad concreta y prueba una forma pequeña de acompañar, prevenir o mejorar el bienestar de alguien.", bridge: "Convertir cuidado en acción", tryTitle: "Reto de bienestar", tryDescription: "Diseña una mejora sencilla para un hábito o espacio y comprueba cómo cambia la experiencia.", compareTitle: "Escucha el impacto", compareDescription: "Contrasta lo que planeaste con lo que la otra persona realmente necesitaba.", motif: "health" },
  A4: { label: "Psicología y Comportamiento", title: "Entender a otros cambia la forma de acompañar.", description: "Escucha una experiencia, identifica lo que hay detrás y observa si te interesa interpretar, preguntar o acompañar.", bridge: "Comprender para acompañar", tryTitle: "Mapa de experiencias", tryDescription: "Conversá con alguien sobre un reto y organiza lo que aprendiste sin sacar conclusiones rápidas.", compareTitle: "Compara perspectivas", compareDescription: "Contrasta tu interpretación con la mirada de la persona que vivió la situación.", motif: "people" },
  A5: { label: "Negocios y Emprendimiento", title: "Una necesidad puede convertirse en una oportunidad.", description: "Detecta un problema cotidiano, imagina una propuesta y comprueba qué parte te entusiasma más: idear, organizar o moverla.", bridge: "Transformar ideas en oportunidades", tryTitle: "Idea en contexto", tryDescription: "Identifica una necesidad, propone una solución y pregunta a alguien si realmente le sería útil.", compareTitle: "Mide la respuesta", compareDescription: "Compara tu idea inicial con las señales que aparecen al hablar con posibles usuarios.", motif: "business" },
  A6: { label: "Economía y Finanzas", title: "Decidir también es ordenar posibilidades.", description: "Toma una decisión con recursos limitados y observa si disfrutas comparar, proyectar riesgos o encontrar equilibrio.", bridge: "Leer recursos y decisiones", tryTitle: "Presupuesto breve", tryDescription: "Organiza un presupuesto real o simulado y registra qué decisiones te resultan más interesantes.", compareTitle: "Proyecta escenarios", compareDescription: "Contrasta qué cambia cuando modificas una variable y justificá tu elección.", motif: "finance" },
  A7: { label: "Comunicación y Marketing", title: "Una idea encuentra fuerza cuando llega a alguien.", description: "Convierte una idea en un mensaje y observa si disfrutas investigar a quién va dirigido, crearla o medir su efecto.", bridge: "Conectar una idea con su audiencia", tryTitle: "Mensaje con propósito", tryDescription: "Explica una idea en dos formatos distintos y observa cuál logra mayor claridad.", compareTitle: "Lee la respuesta", compareDescription: "Compara las reacciones y ajusta el mensaje según lo que la audiencia necesitaba.", motif: "communication" },
  A8: { label: "Diseño, Arte y Creatividad", title: "Crear es darle forma a lo que todavía no existe.", description: "Transforma una intención en una pieza y observa si te mueve más imaginar, componer, iterar o expresar.", bridge: "Dar forma a una posibilidad", tryTitle: "Pieza experimental", tryDescription: "Crea una primera versión sin buscar perfección y registra qué decisiones visuales disfrutaste.", compareTitle: "Itera con intención", compareDescription: "Compara la primera y la segunda versión para reconocer qué cambió tu idea.", motif: "creative" },
  A9: { label: "Educación y Desarrollo Humano", title: "Aprender también es ayudar a avanzar.", description: "Explica algo que dominas y observa si disfrutas adaptar el mensaje, acompañar el proceso o ver el progreso.", bridge: "Convertir conocimiento en avance", tryTitle: "Explicación adaptada", tryDescription: "Enseña una idea usando dos formas distintas y pregunta cuál ayudó más a comprenderla.", compareTitle: "Observa el aprendizaje", compareDescription: "Contrasta lo que querías explicar con lo que la otra persona pudo aplicar.", motif: "education" },
  A10: { label: "Derecho, Sociedad y Humanidades", title: "Las decisiones tienen historias y consecuencias.", description: "Explora un problema social desde más de una perspectiva y observa qué te interesa defender, comprender o transformar.", bridge: "Leer acuerdos y contextos", tryTitle: "Caso con perspectivas", tryDescription: "Investiga un caso cotidiano y organiza los argumentos de las personas involucradas.", compareTitle: "Contrasta posiciones", compareDescription: "Compara qué cambia cuando analizas el problema desde otro contexto.", motif: "justice" },
  A11: { label: "Ingeniería, Construcción y Espacios", title: "Una idea puede convertirse en un lugar habitable.", description: "Construye, organiza o prototipa algo pequeño y observa qué parte del proceso disfrutas más.", bridge: "Construir soluciones concretas", tryTitle: "Prototipo espacial", tryDescription: "Diseña o arma una solución pequeña y registra qué parte del proceso disfrutas.", compareTitle: "Compara la experiencia", compareDescription: "Contrasta el resultado con una actividad de tu dirección principal.", motif: "space" },
  A12: { label: "Naturaleza y Medio Ambiente", title: "Observar el entorno también es una forma de intervenir.", description: "Mira un sistema natural o un problema ambiental y observa si te atrae medir, cuidar, explicar o proponer cambios.", bridge: "Conectar acciones y entorno", tryTitle: "Observación del entorno", tryDescription: "Registra un cambio en tu entorno durante unos días y busca una explicación posible.", compareTitle: "Propón una mejora", compareDescription: "Compara el problema observado con una acción concreta y mide qué podría cambiar.", motif: "nature" },
};

function NearRouteVisual({ area }: { area: VocationalArea }) {
  const motif = NEAR_ROUTE_CONFIG[area].motif;
  return <svg viewBox="0 0 620 470" aria-hidden="true"><rect width="620" height="470" rx="22" fill="#173f37" /><g className="blueprint-grid" stroke="#fff" opacity=".08"><path d="M0 94h620M0 188h620M0 282h620M0 376h620M124 0v470M248 0v470M372 0v470M496 0v470" /></g><path d="M22 407 135 277l82 80 106-171 126 176 73-96 76 92v112H22v-63Z" fill="#315e51" /><path d="M84 410h451M133 410V286h115v124M248 410V215h176v195M424 410V302h92v108" fill="none" stroke="#d9c6e8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><path d="M177 286v-57M155 247h45M298 215v-70M268 165h60M470 302v-51M451 267h38" stroke="#d7a565" strokeWidth="5" strokeLinecap="round" /><path d="M104 410c28-56 77-65 127-61 56 5 90-26 128-66 39-42 80-47 136-26" fill="none" stroke="#e6bd77" strokeWidth="17" strokeLinecap="round" /><g transform="translate(337 251)"><circle cx="22" cy="22" r="21" fill="#fffaf0" stroke="#7453a6" strokeWidth="3" /><circle cx="22" cy="22" r="7" fill="#7453a6" /></g><g className={`near-route-motif near-route-motif-${motif}`} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">{motif === "screen" && <><rect x="455" y="68" width="91" height="62" rx="7" /><path d="M480 148h40M500 130v18M475 90l15 12-15 12M510 114h20" /></>}{motif === "microscope" && <><path d="M489 74v65M470 139h66M489 75h36M525 75l20 30M481 105h38M467 139c0-30 47-30 47 0" /><circle cx="489" cy="74" r="8" /></>}{motif === "health" && <><path d="M501 71v65M469 103h64" /><circle cx="501" cy="103" r="43" /></>}{motif === "people" && <><circle cx="481" cy="91" r="15" /><circle cx="529" cy="91" r="15" /><path d="M451 139c4-25 56-25 60 0M499 139c4-25 56-25 60 0M505 99h2" /></>}{motif === "business" && <><path d="M466 140V99h30v41M496 140V77h30v63M526 140V56h30v84" /><path d="M461 140h100" /></>}{motif === "finance" && <><circle cx="506" cy="100" r="39" /><path d="M506 78v44M518 85c-17-12-29 7-12 13s25 22 5 25c-12 2-20-6-20-6" /></>}{motif === "communication" && <><path d="m466 84 75 18-75 18zM541 102l22-18v36zM478 120l10 29h16l-10-31" /></>}{motif === "creative" && <><path d="M475 131c-14-17-8-49 23-55 28-5 46 13 42 35-4 20-28 13-31 27" /><circle cx="488" cy="90" r="4" fill="#fff" /><circle cx="505" cy="82" r="4" fill="#fff" /><circle cx="523" cy="91" r="4" fill="#fff" /></>}{motif === "education" && <><path d="m461 93 45-22 45 22-45 22zM474 103v27h64v-27M493 119h26" /></>}{motif === "justice" && <><path d="M505 66v75M476 141h58M477 79h56M490 79l-19 34h38zM526 79l-19 34h38z" /></>}{motif === "space" && <><path d="M463 140V91h35v49M498 140V65h56v75M519 65v-17M531 65v-17M510 91h14M510 110h14M530 91h14M530 110h14" /></>}{motif === "nature" && <><path d="M505 139V76M505 91c-28-28-54-8-43 16 15 0 32-2 43-16M505 105c28-28 54-8 43 16-15 0-32-2-43-16" /></>}</g><g className="blueprint-notes" fill="none" stroke="#fff" opacity=".3"><path d="M75 102h170v72H75zM91 119h77M91 137h119M91 155h95" /><circle cx="490" cy="112" r="58" /><path d="M432 112h116M490 54v116" /></g></svg>;
}

function DestinationAreaMotif({ area }: { area: VocationalArea }) {
  const motif = NEAR_ROUTE_CONFIG[area].motif;
  return <g className={`destination-area-motif motif-${motif}`} fill="none" stroke="#f0d69f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    {motif === "screen" && <><rect x="39" y="43" width="34" height="24" rx="3" /><path d="M47 75h18M56 67v8M46 51l7 5-7 5M59 61h8" /></>}
    {motif === "microscope" && <><path d="M55 35v31M45 66h28M55 36h18l9 15M50 51h20M45 66c0-15 24-15 24 0" /><circle cx="55" cy="35" r="4" /></>}
    {motif === "health" && <><circle cx="56" cy="56" r="25" /><path d="M56 42v28M42 56h28" /></>}
    {motif === "people" && <><circle cx="47" cy="47" r="8" /><circle cx="65" cy="47" r="8" /><path d="M32 72c2-13 27-13 30 0M50 72c2-13 27-13 30 0M55 51h2" /></>}
    {motif === "business" && <><path d="M37 72V53h16v19M53 72V41h18v31M71 72V31h17v41M33 72h59" /></>}
    {motif === "finance" && <><circle cx="56" cy="56" r="25" /><path d="M56 42v28M64 46c-11-8-20 5-8 10s17 15 3 18c-8 1-13-4-13-4" /></>}
    {motif === "communication" && <><path d="m37 46 38 10-38 10zM75 56l12-9v18zM43 67l6 15h8l-6-16" /></>}
    {motif === "creative" && <><path d="M42 72c-9-11-5-31 14-35 18-3 29 8 26 22-3 12-18 8-20 17" /><circle cx="49" cy="49" r="2" fill="#f0d69f" /><circle cx="58" cy="45" r="2" fill="#f0d69f" /><circle cx="67" cy="50" r="2" fill="#f0d69f" /></>}
    {motif === "education" && <><path d="m34 48 22-11 22 11-22 11zM41 53v15h30V53M50 62h12" /></>}
    {motif === "justice" && <><path d="M56 31v42M39 73h34M40 40h32M48 40l-10 18h20zM72 40 62 58h20z" /></>}
    {motif === "space" && <><path d="M40 72V45h18v27M58 72V32h29v40M69 32v-9M76 32v-9M65 47h8M65 57h8M77 47h7M77 57h7" /></>}
    {motif === "nature" && <><path d="M56 73V40M56 49c-17-17-32-5-26 10 10 0 20-1 26-10M56 57c17-17 32-5 26 10-10 0-20-1-26-10" /></>}
  </g>;
}

const SIGNAL_GUIDANCE: Record<string, { subtitle: string; detail: string }> = {
  "Explorar tecnología": { subtitle: "Lo que despierta tu curiosidad", detail: "Te atraen las herramientas digitales, los sistemas y los retos con posibilidades nuevas." },
  Investigar: { subtitle: "Cómo buscas respuestas", detail: "Sueles observar, conectar información y comprender el problema antes de decidir." },
  Cuidar: { subtitle: "Cómo generas bienestar", detail: "Te mueve atender necesidades concretas y aportar al bienestar de otras personas." },
  "Comprender personas": { subtitle: "Tu interés por las personas", detail: "Te interesa escuchar, interpretar experiencias y entender qué necesitan los demás." },
  "Crear oportunidades": { subtitle: "Cómo detectas posibilidades", detail: "Tiendes a convertir necesidades e ideas en oportunidades con utilidad para otros." },
  "Analizar recursos": { subtitle: "Cómo ordenas lo importante", detail: "Te resulta natural comparar recursos, evaluar opciones y buscar el mejor uso posible." },
  Comunicar: { subtitle: "Cómo compartes ideas", detail: "Encuentras valor en explicar, conectar perspectivas y hacer que un mensaje llegue con claridad." },
  Crear: { subtitle: "Cómo imaginas posibilidades", detail: "Te impulsa dar forma a ideas originales y encontrar maneras distintas de expresarlas." },
  Acompañar: { subtitle: "Cómo apoyas procesos", detail: "Te interesa orientar, escuchar y ayudar a que otras personas avancen con más confianza." },
  "Comprender la sociedad": { subtitle: "Cómo lees tu entorno", detail: "Te llaman la atención las dinámicas sociales, la cultura y las preguntas que afectan a una comunidad." },
  Construir: { subtitle: "Cómo conviertes ideas en realidad", detail: "Disfrutas transformar una idea en algo concreto, funcional y susceptible de mejorar." },
  "Explorar la naturaleza": { subtitle: "Tu curiosidad por el entorno", detail: "Te interesa observar sistemas naturales, descubrir patrones y comprender el mundo que te rodea." },
  Resolver: { subtitle: "Cómo enfrentas los retos", detail: "Buscas alternativas prácticas y perseveras hasta encontrar una respuesta que funcione." },
  Analizar: { subtitle: "Cómo encuentras patrones", detail: "Prefieres descomponer los problemas, contrastar datos y tomar decisiones con criterio." },
  Colaborar: { subtitle: "Cómo avanzas con otros", detail: "Sueles enriquecer tus ideas al escuchar perspectivas distintas y construir en equipo." },
  Liderar: { subtitle: "Cómo movilizas un equipo", detail: "Te nace organizar esfuerzos, tomar iniciativa y ayudar a que un grupo avance hacia un objetivo." },
  Enseñar: { subtitle: "Cómo haces que algo se entienda", detail: "Te interesa explicar, adaptar una idea y acompañar el aprendizaje de otras personas." },
  "Pensar con lógica": { subtitle: "Cómo ordenas tus ideas", detail: "Te apoyas en relaciones, reglas y secuencias para entender situaciones complejas." },
  Imaginar: { subtitle: "Cómo abres nuevas rutas", detail: "Te resulta natural visualizar escenarios, combinar ideas y pensar más allá de lo evidente." },
  "Resolver problemas": { subtitle: "Cómo respondes a lo complejo", detail: "Te energiza identificar el núcleo de un reto, probar opciones y ajustar la solución." },
  Ayudar: { subtitle: "Cómo aportas a otros", detail: "Encuentras sentido en ofrecer apoyo práctico y hacer más sencillo el camino de alguien." },
};

function PersonalMap({ model, userInitials }: { model: DashboardViewModel; userInitials: string }) {
  const hasDirection = Boolean(model.primaryArea);
  const destination = model.primaryArea?.name ?? "Tu próxima dirección";
  const secondaryAreas = (model.secondaryAreas ?? []).slice(0, 2);
  return <div className="dashboard-map">
    <svg viewBox="0 0 700 520" role="img" aria-label={hasDirection ? `Mapa personal orientado hacia ${destination} y dos áreas consecuentes` : "Mapa personal pendiente de completar"}>
      <defs><radialGradient id="dashboard-ground"><stop stopColor="#285a4d" /><stop offset="1" stopColor="#102f2a" /></radialGradient><filter id="dashboard-route-glow"><feGaussianBlur stdDeviation="5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter><filter id="dashboard-destination-halo" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="12" /></filter></defs>
      <rect width="700" height="520" rx="24" fill="url(#dashboard-ground)" />
      <g className="dashboard-topography" fill="none" stroke="#fff"><path d="M-20 104c123-83 208 34 325-28s232-47 405 32" /><path d="M-31 143c139-92 225 37 346-27s239-45 411 43" /><path d="M-12 383c131-70 236 32 351-18s244-40 387 29" /><path d="M-28 423c142-75 249 36 367-17s251-38 397 38" /><circle cx="535" cy="257" r="167" /><circle cx="535" cy="257" r="112" /><circle cx="535" cy="257" r="61" /></g>
      <g className="dashboard-grid" stroke="#fff" opacity=".06"><path d="M0 130h700M0 260h700M0 390h700M175 0v520M350 0v520M525 0v520" /></g>
      {secondaryAreas.length > 0 && <g className="dashboard-secondary-routes" fill="none" strokeLinecap="round">{secondaryAreas[0] && <path d="M318 295C260 242 211 226 155 215" />}{secondaryAreas[1] && <path d="M318 295C392 282 425 327 497 356" />}</g>}
      {hasDirection ? <path className="dashboard-main-route-glow" d="M110 388C205 350 234 300 318 286C401 272 420 190 530 125" fill="none" stroke="#e9bd70" strokeWidth="14" strokeLinecap="round" filter="url(#dashboard-route-glow)" opacity=".42" /> : <path className="dashboard-main-route is-pending" d="M110 388C205 350 234 300 318 286C401 272 420 190 530 125" fill="none" stroke="#aeb9b1" strokeWidth="4" strokeLinecap="round" strokeDasharray="3 13" />}
      {hasDirection && <path className="dashboard-main-route" d="M110 388C205 350 234 300 318 286C401 272 420 190 530 125" fill="none" stroke="#f3d89d" strokeWidth="5" strokeLinecap="round" strokeDasharray="9 10" />}
      <g className="dashboard-start-node" transform="translate(73 351)"><circle cx="37" cy="37" r="35" /><circle cx="37" cy="37" r="21" /><text x="37" y="42" textAnchor="middle">{userInitials}</text><text x="37" y="84" textAnchor="middle">PUNTO DE PARTIDA</text></g>
      <g className={`dashboard-waypoint ${hasDirection ? "" : "is-pending"}`} transform="translate(292 260)"><circle cx="26" cy="26" r="25" />{hasDirection ? <path d="m20 27 5 5 11-14" /> : <text x="26" y="34" textAnchor="middle">?</text>}</g>
      {hasDirection && <><circle className="personal-destination-halo" cx="530" cy="125" r="67" filter="url(#dashboard-destination-halo)" /><g className="personal-destination-node" transform="translate(474 69)"><circle cx="56" cy="56" r="54" /><circle cx="56" cy="56" r="39" /><DestinationAreaMotif area={model.primaryArea!.area} /><text x="56" y="130" textAnchor="middle">{shortAreaName(destination)}</text></g></>}
      {secondaryAreas.map((area, index) => <g className="dashboard-area-node" transform={index === 0 ? "translate(125 185)" : "translate(467 326)"} key={area.area}><circle cx="30" cy="30" r="29" /><text x="30" y="35" textAnchor="middle">{areaInitial(area.name)}</text><text x="30" y="75" textAnchor="middle">{shortAreaName(area.name)}</text></g>)}
      <g className="dashboard-compass" transform="translate(582 383)"><circle cx="44" cy="44" r="42" /><path d="m44 12 10 32-10 32-10-32 10-32Z" /><circle cx="44" cy="44" r="5" /><text x="44" y="8" textAnchor="middle">N</text></g>
    </svg>
    <div className="personal-map-status"><span><i /> {model.primaryArea ? "Rumbo encontrado" : "Primer punto"}</span><span><i /> {model.clarity?.label ?? "Mapa en construcción"}</span><span><i /> {model.patterns.length || 0} señales</span></div>
  </div>;
}

export function Dashboard() {
  const navigate = useNavigate();
  const cached = readDashboardCache();
  const [assessments, setAssessments] = useState<AssessmentRecord[]>(cached?.assessments ?? []);
  const [chaside, setChaside] = useState<ChasideAssessmentSummary | null>(cached?.chaside ?? null);
  const [icfes, setIcfes] = useState<IcfesAnalysisRecord | null>(cached?.icfes ?? null);
  const [vocational, setVocational] = useState<VocationalResultViewModel | null>(cached?.vocational ?? null);
  const [loading, setLoading] = useState(!cached);
  const [sourceErrors, setSourceErrors] = useState({ adaptive: false, icfes: false, chaside: false });
  const [reload, setReload] = useState(0);
  const [icfesFile, setIcfesFile] = useState<File | null>(null);
  const [icfesLoading, setIcfesLoading] = useState(false);
  const [icfesError, setIcfesError] = useState("");
  const [activeSignal, setActiveSignal] = useState<string | null>(null);
  const [engineeringOpen, setEngineeringOpenState] = useState(false);
  const [dashboardGuideOpen, setDashboardGuideOpen] = useState(false);
  const [nearRouteNotice, setNearRouteNotice] = useState("");
  const [dashboardChatInput, setDashboardChatInput] = useState("");
  const [dashboardMessages, setDashboardMessages] = useState<Array<{ role: "assistant" | "user"; text: string }>>([
    { role: "assistant", text: "Hola, soy Mira. Puedo ayudarte a comparar tus direcciones con actividades concretas." },
  ]);
  const [reportLoading, setReportLoading] = useState(false);
  const [reportError, setReportError] = useState("");
  const user = authService.getUser();
  const name = user?.name?.trim() || user?.email?.split("@")[0] || "estudiante";
  const userInitials = initials(name);

  useEffect(() => {
    let active = true;
    const fallback = readDashboardCache();
    (async () => {
      const responses = await Promise.allSettled([getMyAssessments(), getLatestIcfesReport(), getMyChasideAssessments()]);
      if (!active) return;
      const adaptive = responses[0].status === "fulfilled" ? responses[0].value : fallback?.assessments ?? [];
      let resolvedAdaptive = adaptive;
      const latestIcfes = responses[1].status === "fulfilled" ? responses[1].value : fallback?.icfes ?? null;
      const legacy = responses[2].status === "fulfilled" ? responses[2].value : fallback?.chaside ? [fallback.chaside] : [];
      const latestChaside = legacy.find((item) => item.status === "PROCESSED") ?? legacy[0] ?? null;
      let resolvedVocational: VocationalResultViewModel | null = null;
      const sessionSnapshot = readSessionVocationalSnapshot();
      const pending = getPendingVocationalCompletion();
      const recovery = pending ?? (sessionSnapshot ? {
        assessmentId: adaptive.find((item) => item.status.toUpperCase() === "IN_PROGRESS")?.id ?? "",
        rawAnswers: Object.fromEntries(sessionSnapshot.profile.answers.map((answer) => [answer.questionId, answer.value])),
        vocationalResults: sessionSnapshot.results,
        vocationalProfile: sessionSnapshot.profile,
      } : null);
      if (recovery?.assessmentId) {
        const incomplete = adaptive.find((item) => item.id === recovery.assessmentId && !hasCompletedVocationalSnapshot(item));
        if (incomplete) {
          try {
            const finalized = await finalizeVocationalAssessment(recovery.assessmentId, recovery.rawAnswers, recovery.vocationalResults, recovery.vocationalProfile);
            resolvedAdaptive = adaptive.map((item) => item.id === finalized.id ? finalized : item);
            clearPendingVocationalCompletion();
          } catch {
            // El snapshot local sigue permitiendo mostrar el mapa mientras el servidor se recupera.
          }
        }
      }
      const completed = resolvedAdaptive.find((item) => hasCompletedVocationalSnapshot(item));
      if (completed) {
        try {
          const persisted = completed.vocationalProfile && completed.vocationalResults?.length ? { profile: completed.vocationalProfile, results: completed.vocationalResults } : await getVocationalResults(completed.id);
          if (persisted.profile) resolvedVocational = buildVocationalResultViewModel(persisted.profile, persisted.results);
        } catch { resolvedVocational = fallback?.vocational ?? null; }
      } else if (sessionSnapshot) resolvedVocational = buildVocationalResultViewModel(sessionSnapshot.profile, sessionSnapshot.results);
      else resolvedVocational = fallback?.vocational ?? null;
      setAssessments(resolvedAdaptive); setIcfes(latestIcfes); setChaside(latestChaside); setVocational(resolvedVocational);
      setSourceErrors({ adaptive: responses[0].status === "rejected", icfes: responses[1].status === "rejected", chaside: responses[2].status === "rejected" });
      writeDashboardCache({ assessments: resolvedAdaptive, chaside: latestChaside, icfes: latestIcfes, vocational: resolvedVocational });
      if (shouldShowFeedback("PLATFORM_GENERAL", undefined, true)) { markFeedbackPromptShown("PLATFORM_GENERAL"); window.dispatchEvent(new CustomEvent("app:feedback-invitation", { detail: { context: "PLATFORM_GENERAL", title: "¿Cómo te está resultando OrientaAI?", description: "Tu experiencia nos ayuda a entender qué funciona y qué podemos mejorar." } })); }
      setLoading(false);
    })();
    return () => { active = false; };
  }, [reload]);

  const hasAnyCompletedAssessment = assessments.some((item) => hasCompletedVocationalSnapshot(item)) || Boolean(readSessionVocationalSnapshot());
  const pausedAssessment = hasAnyCompletedAssessment
    ? null
    : assessments.find((item) => item.status.toUpperCase() === "IN_PROGRESS" && !hasCompletedVocationalSnapshot(item)) ?? null;
  const inProgress = Boolean(pausedAssessment);
  const resumePhase = getResumePhase(pausedAssessment);
  const resumePhaseIndex = RESUME_PHASES.indexOf(resumePhase);
  const latestDate = useMemo(() => [assessments[0]?.updatedAt, icfes?.createdAt, chaside?.createdAt].filter(Boolean).sort().at(-1), [assessments, icfes, chaside]);
  const model = useMemo(() => buildDashboardViewModel({ vocational, icfes, chaside, inProgress, latestDate }), [vocational, icfes, chaside, inProgress, latestDate]);
  // Rutas del mapa "Tres senderos": cada fuente llega al tronco común.
  const perspectiveRoutes = [
    { id: "vocational", d: "M70 70C305 70 326 165 540 165", lit: model.hasVocational },
    { id: "icfes", d: "M70 165h470", lit: model.hasIcfes },
    { id: "chaside", d: "M70 260c235 0 256-95 470-95", lit: model.hasChaside },
  ];
  const reportAssessment = assessments.find((item) => hasCompletedVocationalSnapshot(item));
  const hasCompletedAssessment = Boolean(reportAssessment);
  const signalItems = useMemo(() => (model.patterns ?? []).slice(0, 3).map((title, index) => {
    const sourceSignal = SIGNALS.find((signal) => signal.name === title);
    const guidance = SIGNAL_GUIDANCE[title] ?? (sourceSignal ? {
      subtitle: `Señal de ${sourceSignal.dimension.toLowerCase()}`,
      detail: sourceSignal.description,
    } : {
      subtitle: `Una señal de tu forma de ${title.toLowerCase()}`,
      detail: model.hasVocational ? `Esta señal aparece en tu lectura vocacional y puede ayudarte a explorar cómo ${title.toLowerCase()} se relaciona con tus decisiones.` : `Completa tu evaluación para descubrir qué significa ${title.toLowerCase()} en tu mapa.`,
    });
    return { no: `0${index + 1}`, title, type: signalArtType(title, index), ...guidance };
  }), [model]);
  const go = (action: DashboardViewModel["primaryCTA"]["action"]) => navigate(action === "assessment" ? (inProgress ? "/questionnaire" : "/onboarding") : action === "chaside" ? "/chaside" : "/results");
  const retry = useCallback(() => { setLoading(true); setReload((value) => value + 1); }, []);
  const upload = async () => {
    if (!icfesFile) { setIcfesError("Selecciona un PDF de ICFES antes de analizarlo."); return; }
    try { setIcfesLoading(true); setIcfesError(""); const analyzed = await analyzeIcfesReport(icfesFile); setIcfes(analyzed); writeDashboardCache({ assessments, chaside, icfes: analyzed, vocational }); recordUserActivity("ICFES_ANALYZED"); setIcfesFile(null); } catch (error) { setIcfesError(error instanceof Error ? error.message : "No pudimos analizar tu PDF."); } finally { setIcfesLoading(false); }
  };
  const downloadReport = async () => {
    const assessment = reportAssessment;
    if (!assessment) { setReportError("Completa la evaluación vocacional para generar tu reporte."); return; }
    try {
      setReportLoading(true); setReportError("");
      const blob = await downloadVocationalReport(assessment.id);
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url; anchor.download = `orientaai-reporte-${assessment.id}.pdf`; anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) { setReportError(error instanceof Error ? error.message : "No pudimos descargar el reporte."); } finally { setReportLoading(false); }
  };
  const openMira = () => window.dispatchEvent(new CustomEvent("app:open-vocational-chat"));
  useEffect(() => {
    if (!dashboardGuideOpen) return;
    openMira();
    window.setTimeout(() => setDashboardGuideOpen(false), 0);
  }, [dashboardGuideOpen]);
  const sendDashboardMessage = (message: string) => {
    const clean = message.trim();
    if (!clean) return;
    setDashboardMessages((current) => [...current, { role: "user", text: clean }]);
    setDashboardChatInput("");
    window.setTimeout(() => {
      const primary = model.primaryArea?.name ?? "tu dirección principal";
      const secondary = model.secondaryArea?.name ?? "una dirección cercana";
      const response = clean.toLowerCase().includes("compar")
        ? `Puedes comparar ${primary} y ${secondary} con dos actividades breves: observa qué tipo de problema disfrutas resolver y qué ambiente te ayuda a concentrarte.`
        : `Empieza con un reto de 20 minutos relacionado con ${secondary}. Después anota qué parte te dio energía y cuál te costó más.`;
      setDashboardMessages((current) => [...current, { role: "assistant", text: response }]);
    }, 450);
  };
  const directionSignals = model.patterns.length ? model.patterns : model.combinationTraits;
  const directionDescription = model.primaryArea
    ? `Tus elecciones han trazado una ruta propia hacia ${model.primaryArea.name}, acompañada por ${directionSignals.length || "varias"} señales que se mantuvieron durante el recorrido.`
    : model.description;
  const canExploreRoutes = Boolean(model.hasVocational && model.primaryArea);
  const setEngineeringOpen = (open: boolean) => {
    if (open && !canExploreRoutes) {
      setNearRouteNotice("No podemos mostrar caminos alternos hasta que completes la evaluación vocacional.");
      return;
    }
    setEngineeringOpenState(open);
  };
  const nearRouteArea = model.secondaryArea?.area ?? model.primaryArea?.area ?? "A11";
  const nearRoute = NEAR_ROUTE_CONFIG[nearRouteArea];
  const areaConnectionPhrase = model.primaryArea && model.secondaryArea
    ? getAreaConnectionPhrase(model.primaryArea.area, model.secondaryArea.area)
    : undefined;
  const areaConnectionFlow = model.primaryArea && model.secondaryArea
    ? getAreaConnectionFlow(model.primaryArea.area, model.secondaryArea.area)
    : undefined;
  const chasidePeak = Math.max(...model.chasideScores.map((score) => score.score), 1);

  return <main className={`dashboard ${!model.hasVocational ? "is-empty" : ""}`}>
    <AppShellHeader active="dashboard" />
    <section className="dashboard-welcome"><span className="overline">Tu espacio de orientación</span><h1>Hola, {name}.</h1><p>{loading ? "Estamos preparando tu mapa." : model.description}</p></section>
    {sourceErrors.adaptive && <div className="dashboard-alert-wrap"><ErrorNotice message="No pudimos cargar tu perfil vocacional ahora." onRetry={retry} /></div>}
    {nearRouteNotice && <div className="dashboard-alert-wrap"><div className="dashboard-error" role="alert"><p>{nearRouteNotice}</p><button type="button" onClick={() => setNearRouteNotice("")}>Cerrar <X size={15} /></button></div></div>}

    <section className="direction-card" id="direccion"><div className="direction-copy"><div className="personal-map-id"><span>{userInitials}</span><div><small>Mapa personal</small><strong>{name} · Ruta 01</strong></div></div><span className="overline">{model.primaryArea ? "Tu dirección actual" : "Tu mapa está comenzando"}</span><h2>{loading ? <>Consultando tu<br /><em>dirección.</em></> : model.primaryArea ? <>Hay un camino listo<br />para <em>ser explorado.</em></> : model.headline}</h2><p>{directionDescription}</p>{directionSignals.length > 0 && <div className="personal-signals">{directionSignals.slice(0, 3).map((signal) => <span key={signal}>{signal}</span>)}</div>}<div className="direction-actions">{model.primaryArea ? <button className="direction-primary-action" type="button" onClick={() => document.getElementById("perspectivas")?.scrollIntoView({ behavior: "smooth" })}>Ver cómo encajan <ArrowRight size={17} /></button> : <button className="direction-primary-action" type="button" onClick={() => go(model.primaryCTA.action)}>{model.primaryCTA.label} <ArrowRight size={16} /></button>}{model.secondaryCTA && <button className="direction-secondary-action" type="button" onClick={() => go(model.secondaryCTA!.action)}>{model.secondaryCTA.label}</button>}</div></div><PersonalMap model={model} userInitials={userInitials} /></section>

    <section className="dashboard-signals"><SectionTitle overline="Lo que más se repite en ti" title="Tres pistas construyen tu dirección." description="No son etiquetas aisladas: juntas explican qué te atrae de este territorio y cómo sueles acercarte a los retos." /><div className={`signal-landmarks ${activeSignal ? "has-active-signal" : ""}`}><svg viewBox="0 0 1100 360" preserveAspectRatio="none" aria-hidden="true"><path d="M0 266 137 151l83 70 116-142 126 153 109-104 123 112 103-83 131 94 83-65 109 91v83H0v-94Z" fill="#9eb5aa" opacity=".5" /><path d="M0 312c191-63 326-16 468-50 180-43 331 7 632 54v44H0v-48Z" fill="#e3e7cf" /><path d="M74 330C198 260 245 286 343 227S523 129 642 188s191 50 378-64" fill="none" stroke="#dfb770" strokeWidth="17" strokeLinecap="round" /><path d="M74 330C198 260 245 286 343 227S523 129 642 188s191 50 378-64" fill="none" stroke="#f3d89d" strokeWidth="8" strokeLinecap="round" strokeDasharray="7 10" /></svg>{signalItems.map((signal) => <button type="button" className={`signal-card ${activeSignal === signal.no ? "is-active" : ""}`} key={signal.no} onClick={() => setActiveSignal((current) => current === signal.no ? null : signal.no)} aria-expanded={activeSignal === signal.no}><span>{signal.no}</span><div className="signal-art"><ProfileSignalArt type={signal.type} /></div><small>{signal.subtitle}</small><strong>{signal.title}</strong><div className="signal-detail"><p>{signal.detail}</p><span>Ocultar pista</span></div><div className="signal-card-hint">{activeSignal === signal.no ? "Pista abierta" : "Descubrir esta pista"} {activeSignal === signal.no ? <X size={14} /> : <ArrowRight size={14} />}</div><i /></button>)}</div></section>

    <section className={`dashboard-surprise ${engineeringOpen ? "is-expanded" : ""}`}><div className="surprise-slider"><div className="surprise-slide surprise-overview"><div className="dashboard-surprise-map"><svg viewBox="0 0 550 330" aria-hidden="true"><path d="M0 225 97 120l64 69 83-127 101 133 72-91 133 130v96H0V225Z" fill="#8fa89c" /><path d="M0 277 91 207l68 55 82-77 86 81 79-61 144 84v41H0v-53Z" fill="#315e51" /><path d="M260 330c-4-41 31-52 29-89" fill="none" stroke="#e6bd77" strokeWidth="24" strokeLinecap="round" /><path d="M293 241c28-38 80-62 136-50" fill="none" stroke="#f3d89d" strokeWidth="4" strokeDasharray="8 10" strokeLinecap="round" /><circle cx="429" cy="190" r="10" fill="#f3d89d" /></svg></div><div className="dashboard-surprise-copy"><span className="overline">Una ruta cercana</span><h2>{model.secondaryArea ? <>Hay otra dirección<br />por descubrir.</> : <>Tu mapa puede<br />abrir nuevas rutas.</>}</h2><div className="surprise-area-name">{model.secondaryArea?.name ?? "Nueva dirección por explorar"}</div><p>{model.insight?.body ?? "Completa más fuentes para comparar nuevas perspectivas."}</p><button className="discover-direction-button" type="button" onClick={() => setEngineeringOpen(true)}><span><small>Nueva perspectiva</small><strong>Descubrir otra mirada</strong></span><span className="discovery-arrows"><ArrowRight size={17} /><ArrowRight size={17} /><ArrowRight size={17} /></span></button></div></div><div className="surprise-slide engineering-discovery" aria-hidden={!engineeringOpen}><button className="engineering-back" type="button" onClick={() => setEngineeringOpen(false)}>← Volver a mi dirección</button><div className="engineering-visual"><NearRouteVisual area={nearRouteArea} /><div className="engineering-visual-label"><small>Territorio cercano</small><strong>{nearRoute.label}</strong></div></div><div className="engineering-discovery-content route-discovery-content"><span className="overline">La conexión</span><h2>{areaConnectionPhrase ?? nearRoute.title}</h2><div className="route-connection-bridge"><span>{areaConnectionFlow?.from ?? model.primaryArea?.name ?? "Tu dirección"}</span><i><ArrowRight size={14} /></i><strong>{areaConnectionFlow?.verb ?? nearRoute.bridge}</strong><i><ArrowRight size={14} /></i><span>{areaConnectionFlow?.to ?? nearRoute.label}</span></div><div className="route-exploration-intro"><span>Una exploración rápida</span><strong>Tres formas de comprobar si esta ruta conecta contigo</strong></div><div className="route-exploration-cards"><article><span>01</span><div className="route-card-visual"><ProfileSignalArt type={signalArtType(nearRoute.tryTitle, 2)} /></div><strong>{nearRoute.tryTitle}</strong><small>{nearRoute.tryDescription}</small><em>Conoce la ruta</em></article><article><span>02</span><div className="route-card-compass"><Compass size={31} /></div><strong>{nearRoute.compareTitle}</strong><small>{nearRoute.compareDescription}</small><em>Reto de 20 min</em></article><button type="button" onClick={openMira}><span>03</span><GuideCharacter compact /><strong>Explora con Mira</strong><small>Pídele un reto adaptado a tus intereses, cuéntale cómo te fue y sigue explorando.</small><em>Explorar con Mira <ArrowRight size={13} /></em></button></div><button type="button" className="route-exploration-cta" onClick={openMira}>Explorar con Mira <ArrowRight size={17} /></button></div></div></div></section>

    <section className="known-section"><SectionTitle overline="Lo que ya sabemos" title="Dos referencias acompañan tu mapa." description="Son perspectivas complementarias, no etiquetas definitivas." /><div className="known-grid"><article className="icfes-card"><header><div><small>Señal académica</small><strong>ICFES</strong></div><span>{icfes?.globalPercentile != null ? `Percentil ${icfes.globalPercentile}` : "Aún no disponible"}</span></header>{icfes ? <><div className="score-landscape"><svg viewBox="0 0 260 170" aria-label={`Puntaje ICFES ${icfes.globalScore} de 500`}><path d="M15 146 72 73l36 42 46-76 91 107H15Z" fill="#dfe8d8" /><path d="M15 146 72 73l36 42 46-76 91 107" fill="none" stroke="#315e51" strokeWidth="5" strokeLinecap="round" /><circle cx="154" cy="39" r="9" fill="#7453a6" /><path d="M15 146h230" stroke="#c5cbb9" strokeWidth="2" /></svg><div><strong>{icfes.globalScore}</strong><small>de 500</small></div></div><div className="academic-bars">{(icfes.subjectScores ?? []).slice(0, 4).map((score) => <div key={score.subject}><span>{score.subject}</span><i><b style={{ width: `${Math.min(100, Math.max(0, score.score))}%` }} /></i><strong>{score.score}</strong></div>)}</div><div className="academic-notes"><span><small>Fortaleza</small>{icfes.strengths?.[0]?.subject ?? "Sin dato"}</span><span><small>A potenciar</small>{icfes.weaknesses?.[0]?.subject ?? "Sin dato"}</span></div></> : <div className="empty-source"><BookOpen size={25} /><strong>Todavía no has añadido resultados ICFES.</strong><small>Puedes sumar esta señal cuando quieras.</small><button type="button" onClick={() => document.getElementById("icfes-upload")?.scrollIntoView({ behavior: "smooth", block: "center" })}>Agregar resultados ICFES <ArrowRight size={14} /></button></div>}</article><article className="chaside-card"><header><div><small>Referencia complementaria</small><strong>CHASIDE</strong></div><Compass size={24} /></header>{model.hasChaside ? <><div className="chaside-mountains">{model.chasideScores.map((score) => <div key={score.label} style={{ height: `${Math.min(100, Math.max(16, score.score / chasidePeak * 100))}%` }}><span>{score.score}</span><i /><strong>{score.label}</strong></div>)}</div><p>Tres referencias que ayudan a comparar tu dirección desde otro punto de vista.</p></> : <div className="empty-source"><Compass size={25} /><strong>¿Quieres otra perspectiva?</strong><small>Puedes realizar CHASIDE como referencia complementaria.</small><button type="button" onClick={() => navigate("/chaside")}>Hacer CHASIDE <ArrowRight size={14} /></button></div>}</article></div></section>

    <section className="perspectives-section" id="perspectivas"><SectionTitle overline="Cómo encajan tus perspectivas" title="Tres senderos alimentan un mismo mapa." description="Cada fuente observa una parte diferente de tu recorrido." /><div className="perspective-map"><svg viewBox="0 0 1100 330" preserveAspectRatio="none" aria-hidden="true"><defs><filter id="perspective-line-halo" filterUnits="userSpaceOnUse" x="0" y="0" width="1100" height="330"><feGaussianBlur stdDeviation="7" /></filter><linearGradient id="perspective-halo-vocational" gradientUnits="userSpaceOnUse" x1="70" y1="70" x2="540" y2="165"><stop offset="0" stopColor="#d7a565" stopOpacity=".92" /><stop offset="1" stopColor="#d7a565" stopOpacity=".03" /></linearGradient><linearGradient id="perspective-halo-icfes" gradientUnits="userSpaceOnUse" x1="70" y1="165" x2="540" y2="165"><stop offset="0" stopColor="#d7a565" stopOpacity=".92" /><stop offset="1" stopColor="#d7a565" stopOpacity=".03" /></linearGradient><linearGradient id="perspective-halo-chaside" gradientUnits="userSpaceOnUse" x1="70" y1="260" x2="540" y2="165"><stop offset="0" stopColor="#d7a565" stopOpacity=".92" /><stop offset="1" stopColor="#d7a565" stopOpacity=".03" /></linearGradient><linearGradient id="perspective-halo-trunk" gradientUnits="userSpaceOnUse" x1="540" y1="165" x2="1000" y2="165"><stop offset="0" stopColor="#d7a565" stopOpacity=".12" /><stop offset=".4" stopColor="#d7a565" stopOpacity=".24" /><stop offset="1" stopColor="#d7a565" stopOpacity=".5" /></linearGradient></defs>{/* En SVG lo dibujado después queda encima: las rutas pendientes van primero (debajo del brillo y de las completas). */}{perspectiveRoutes.filter((route) => !route.lit).map((route) => <path key={route.id} id={`perspective-route-${route.id}`} className="perspective-route is-pending" d={route.d} strokeWidth="9" strokeLinecap="round" />)}{model.hasVocational && <path className="perspective-route-halo perspective-route-halo-vocational" d="M70 70C305 70 326 165 540 165" strokeLinecap="round" />}{model.hasIcfes && <path className="perspective-route-halo perspective-route-halo-icfes" d="M70 165h470" strokeLinecap="round" />}{model.hasChaside && <path className="perspective-route-halo perspective-route-halo-chaside" d="M70 260c235 0 256-95 470-95" strokeLinecap="round" />}{(model.hasVocational || model.hasIcfes || model.hasChaside) && <path className="perspective-route-halo perspective-route-halo-trunk" d="M540 165c178 0 242 0 460 0" strokeLinecap="round" /> }{perspectiveRoutes.filter((route) => route.lit).map((route) => <path key={route.id} id={`perspective-route-${route.id}`} className="perspective-route is-lit" d={route.d} strokeWidth="9" strokeLinecap="round" />)}<path className={`perspective-route perspective-route-trunk ${model.hasVocational || model.hasIcfes || model.hasChaside ? "is-lit" : "is-pending"}`} d="M540 165c178 0 242 0 460 0" strokeWidth="9" strokeLinecap="round" /><path id="perspective-motion-vocational" className="perspective-motion-path" d="M70 70C305 70 326 165 540 165c178 0 242 0 460 0" /><path id="perspective-motion-icfes" className="perspective-motion-path" d="M70 165h470c178 0 242 0 460 0" /><path id="perspective-motion-chaside" className="perspective-motion-path" d="M70 260c235 0 256-95 470-95 178 0 242 0 460 0" />{model.hasVocational && <circle className="perspective-route-dot" r="7"><animateMotion dur="4.2s" repeatCount="indefinite"><mpath href="#perspective-motion-vocational" /></animateMotion></circle>}{model.hasIcfes && <circle className="perspective-route-dot" r="7"><animateMotion dur="5.7s" begin=".7s" repeatCount="indefinite"><mpath href="#perspective-motion-icfes" /></animateMotion></circle>}{model.hasChaside && <circle className="perspective-route-dot" r="7"><animateMotion dur="7.1s" begin="1.4s" repeatCount="indefinite"><mpath href="#perspective-motion-chaside" /></animateMotion></circle>}</svg><article className={`perspective-source-card ${model.hasVocational ? "is-available" : "is-pending"}`}><span>01</span><strong>Vocacional</strong><small>{model.hasVocational ? (model.primaryArea?.name ?? "Perfil disponible") : "Aún no realizado"}</small></article><article className={`perspective-source-card ${model.hasIcfes ? "is-available" : "is-pending"}`}><span>02</span><strong>ICFES</strong><small>{model.hasIcfes ? "Señal académica" : "Aún no añadido"}</small></article><article className={`perspective-source-card ${model.hasChaside ? "is-available" : "is-pending"}`}><span>03</span><strong>CHASIDE</strong><small>{model.hasChaside ? "Referencia adicional" : "Aún no realizado"}</small></article><div className="perspective-destination"><Compass size={28} /><strong>Tu mapa</strong><small>{model.crossSourceInsight ?? "Una visión más completa"}</small></div></div></section>

    <section className="dashboard-bottom" id="fuentes"><div className="sources-panel"><span className="overline">Fuentes de tu mapa</span><h2>Referencias que ya te acompañan.</h2><div className="source-list"><SourceStatus label="Perfil vocacional" detail={model.hasVocational ? "Recorrido principal" : "Aún no realizado"} available={model.hasVocational} /><SourceStatus label="Resultados ICFES" detail={model.hasIcfes ? "Actualizado" : "Aún no añadido"} available={model.hasIcfes} /><SourceStatus label="CHASIDE" detail={model.hasChaside ? "Referencia complementaria" : "Aún no realizado"} available={model.hasChaside} /></div></div><div className="dashboard-next-actions"><article className="upload-card" id="icfes-upload"><span><Route size={23} /></span><div><small>Actualizar resultados</small><strong>Mantén esta señal al día.</strong><p>Analizamos el PDF y guardamos solo un resumen útil.</p></div><label><input type="file" accept="application/pdf,.pdf" onChange={(event: ChangeEvent<HTMLInputElement>) => { setIcfesFile(event.target.files?.[0] ?? null); setIcfesError(""); }} /><span>{icfesFile?.name || "Seleccionar PDF"}</span></label><button type="button" onClick={upload} disabled={!icfesFile || icfesLoading}>{icfesLoading ? "Analizando..." : icfes ? "Actualizar" : "Analizar"}</button>{icfesError && <p className="upload-error">{icfesError}</p>}</article>{hasCompletedAssessment ? <article className="resume-card resume-card-complete"><div className="resume-complete-mark"><Check size={22} /></div><div><small>Evaluación completada</small><strong>¡Felicitaciones por completar tu test!</strong><p>Tus respuestas ya forman parte de tu mapa vocacional.</p></div></article> : <article className="resume-card"><div className="resume-route" aria-label={inProgress ? `Fase actual: ${resumePhase}` : "Evaluación disponible para comenzar"}>{RESUME_PHASES.map((phase, index) => <i className={inProgress && index <= resumePhaseIndex ? "is-reached" : ""} key={phase} title={phase} />)}</div><div><small>{inProgress ? `Evaluación en pausa · ${resumePhase}` : "Siguiente paso"}</small><strong>{inProgress ? "El camino te espera." : model.primaryCTA.label}</strong><p>{inProgress ? "Puedes seguir desde la última pregunta respondida." : "Comienza tu recorrido para construir tu mapa vocacional."}</p></div><button type="button" onClick={() => inProgress ? navigate("/questionnaire") : go(model.primaryCTA.action)}>{inProgress ? "Retomar evaluación" : model.primaryCTA.label} <ArrowRight size={17} /></button></article>}</div></section>
    <section className="dashboard-report-download"><div><span className="overline">Para tu próxima conversación</span><h2>Comparte tu mapa con tu orientador.</h2><p>Descarga un informe profesional con tus áreas sugeridas, dimensiones, recorrido y fuentes disponibles.</p></div><div><button type="button" onClick={downloadReport} disabled={reportLoading || !hasCompletedAssessment}><FileText size={18} />{reportLoading ? "Preparando reporte..." : "Descargar reporte PDF"}<Download size={16} /></button>{!hasCompletedAssessment && <small>Completa tu evaluación vocacional para habilitar el reporte.</small>}{reportError && <small className="dashboard-report-error">{reportError}</small>}</div></section>
    {dashboardGuideOpen && <div className="results-guide is-open"><section className="guide-chat" role="dialog" aria-modal="true" aria-label="Orientación con Mira"><header><div className="guide-avatar">M</div><div><strong>Mira</strong><small>Orientación para explorar tu mapa</small></div><button type="button" onClick={() => setDashboardGuideOpen(false)} aria-label="Cerrar orientación"><X size={18} /></button></header><div className="guide-context"><Compass size={15} /><span>Comparando {model.primaryArea?.name ?? "tu dirección"} y {model.secondaryArea?.name ?? "rutas cercanas"}.</span></div><div className="guide-messages">{dashboardMessages.map((message, index) => <div className={`guide-message ${message.role}`} key={`${message.role}-${index}`}><span>{message.role === "assistant" ? "M" : userInitials}</span><p>{message.text}</p></div>)}</div>{dashboardMessages.length === 1 && <div className="guide-suggestions"><button type="button" onClick={() => sendDashboardMessage("¿Cómo comparo las dos direcciones?")}>¿Cómo las comparo?</button><button type="button" onClick={() => sendDashboardMessage("Dame una actividad para empezar")}>Dame una actividad</button></div>}<form onSubmit={(event) => { event.preventDefault(); sendDashboardMessage(dashboardChatInput); }}><input value={dashboardChatInput} onChange={(event) => setDashboardChatInput(event.target.value)} placeholder="Escribe una pregunta..." aria-label="Pregunta para Mira" /><button type="submit" aria-label="Enviar pregunta" disabled={!dashboardChatInput.trim()}><Send size={16} /></button></form><div className="guide-disclaimer">Mira ofrece ideas para explorar. Tu decisión sigue siendo tuya.</div></section></div>}
  </main>;
}
