"use client";

import { useCallback, useEffect, useMemo, useState, type ChangeEvent } from "react";
import Link from "next/link";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { ArrowRight, BookOpen, Check, Circle, Compass, LogOut, Menu, Route, Send, X } from "lucide-react";
import { authService } from "@/lib/auth/authService";
import { getMyAssessments, getVocationalResults, type AssessmentRecord } from "@/lib/assessmentApi";
import { getMyChasideAssessments, type ChasideAssessmentSummary } from "@/lib/chasideApi";
import { analyzeIcfesReport, getLatestIcfesReport, type IcfesAnalysisRecord } from "@/lib/icfesApi";
import { buildVocationalResultViewModel, type VocationalResultViewModel } from "@/vocational/results/viewModel";
import { buildDashboardViewModel, type DashboardViewModel } from "@/vocational/dashboard/viewModel";
import { SIGNALS } from "@/vocational/signals";
import { recordUserActivity, markFeedbackPromptShown, shouldShowFeedback } from "@/lib/feedbackEligibility";

const DASHBOARD_CACHE_KEY = "orientaai-dashboard-cache-v1";
type DashboardCache = { assessments: AssessmentRecord[]; chaside: ChasideAssessmentSummary | null; icfes: IcfesAnalysisRecord | null; vocational: VocationalResultViewModel | null; savedAt: number };
function readDashboardCache(): DashboardCache | null { if (typeof window === "undefined") return null; try { const value = JSON.parse(sessionStorage.getItem(DASHBOARD_CACHE_KEY) ?? "null") as DashboardCache | null; return value?.savedAt ? value : null; } catch { return null; } }
function writeDashboardCache(value: Omit<DashboardCache, "savedAt">) { try { sessionStorage.setItem(DASHBOARD_CACHE_KEY, JSON.stringify({ ...value, savedAt: Date.now() })); } catch { /* La caché es opcional. */ } }

function initials(value: string) { return value.split("@")[0].split(/[._\s-]+/).map((part) => part[0]?.toUpperCase()).join("").slice(0, 2) || "ES"; }
function SectionTitle({ overline, title, description }: { overline: string; title: string; description: string }) { return <div className="dashboard-section-heading"><div><span className="overline">{overline}</span><h2>{title}</h2></div><p>{description}</p></div>; }
function ErrorNotice({ message, onRetry }: { message: string; onRetry: () => void }) { return <div className="dashboard-error"><p>{message}</p><button type="button" onClick={onRetry}>Reintentar <ArrowRight size={15} /></button></div>; }
function SourceStatus({ label, available }: { label: string; available: boolean }) { return <div className="source-status"><i className={available ? "complete" : ""}>{available ? <Check size={13} /> : <Circle size={13} />}</i><span><strong>{label}</strong><small>{available ? "Disponible en tu mapa" : "Todavía no añadido"}</small></span></div>; }
function ProfileSignalArt({ type }: { type: "technology" | "research" | "build" }) { return <svg viewBox="0 0 120 90" aria-hidden="true"><path className="signal-art-ground" d="M4 78c26-17 47-6 66-14 18-8 31-5 46 4v18H4V78Z" />{type === "technology" && <g className="signal-art-line"><rect x="30" y="19" width="59" height="42" rx="6" /><path d="M47 73h26M60 61v12M42 33l9 7-9 7M59 47h16" /><circle cx="91" cy="22" r="4" /><path d="M89 25 82 32" /></g>}{type === "research" && <g className="signal-art-line"><circle cx="52" cy="39" r="22" /><path d="m68 55 20 20M41 39h22M52 28v22" /><circle cx="91" cy="18" r="4" /><circle cx="99" cy="31" r="2" /></g>}{type === "build" && <g className="signal-art-line"><path d="M23 68h75M30 68V45h28v23M58 68V29h33v39M68 41h10M68 52h10M40 55h9" /><path d="m39 45 8-13 8 13" /></g>}</svg>; }
function signalArtType(title: string, index: number): "technology" | "research" | "build" {
  const value = title.toLowerCase();
  if (/tecnolog|digital|lógic|sistema|resolver|técnic|numér|financier/.test(value)) return "technology";
  if (/investig|analiz|cien|comprender|pensamiento|naturaleza|sociedad|argument/.test(value)) return "research";
  if (/constru|crear|diseñ|comun|lider|enseñ|acompañ|cuidar|ayudar/.test(value)) return "build";
  return index === 0 ? "technology" : index === 1 ? "research" : "build";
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
  const destination = model.primaryArea?.name ?? "Tu próxima dirección";
  const secondaryAreas = model.secondaryAreas.slice(0, 2);
  const areaLabel = (name: string) => name.split(/,|\s+y\s+/i)[0].trim().slice(0, 18).toUpperCase();
  const areaCode = (name: string) => name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  return <div className="dashboard-map">
    <svg viewBox="0 0 700 520" role="img" aria-label={`Mapa personal orientado hacia ${destination} y dos áreas consecuentes`}>
      <defs><radialGradient id="dashboard-ground"><stop stopColor="#285a4d" /><stop offset="1" stopColor="#102f2a" /></radialGradient><filter id="dashboard-route-glow"><feGaussianBlur stdDeviation="5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter><filter id="dashboard-destination-halo" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="12" /></filter></defs>
      <rect width="700" height="520" rx="24" fill="url(#dashboard-ground)" />
      <g className="dashboard-topography" fill="none" stroke="#fff"><path d="M-20 104c123-83 208 34 325-28s232-47 405 32" /><path d="M-31 143c139-92 225 37 346-27s239-45 411 43" /><path d="M-12 383c131-70 236 32 351-18s244-40 387 29" /><path d="M-28 423c142-75 249 36 367-17s251-38 397 38" /><circle cx="535" cy="257" r="167" /><circle cx="535" cy="257" r="112" /><circle cx="535" cy="257" r="61" /></g>
      <g className="dashboard-grid" stroke="#fff" opacity=".06"><path d="M0 130h700M0 260h700M0 390h700M175 0v520M350 0v520M525 0v520" /></g>
      {secondaryAreas.length > 0 && <g className="dashboard-secondary-routes" fill="none" strokeLinecap="round">{secondaryAreas[0] && <path d="M318 295C260 242 211 226 155 215" />}{secondaryAreas[1] && <path d="M318 295C392 282 425 327 497 356" />}</g>}
      <path className="dashboard-main-route-glow" d="M110 388C205 350 234 300 318 286C401 272 420 190 530 125" fill="none" stroke="#e9bd70" strokeWidth="14" strokeLinecap="round" filter="url(#dashboard-route-glow)" opacity=".42" />
      <path className="dashboard-main-route" d="M110 388C205 350 234 300 318 286C401 272 420 190 530 125" fill="none" stroke="#f3d89d" strokeWidth="5" strokeLinecap="round" strokeDasharray="9 10" />
      <g className="dashboard-start-node" transform="translate(75 350)"><circle cx="37" cy="37" r="35" /><circle cx="37" cy="37" r="21" /><text x="37" y="42" textAnchor="middle">{userInitials}</text><text x="37" y="84" textAnchor="middle">PUNTO DE PARTIDA</text></g>
      <g className="dashboard-waypoint" transform="translate(292 269)"><circle cx="26" cy="26" r="25" /><path d="m20 27 5 5 11-14" /></g>
      <circle className="personal-destination-halo" cx="528" cy="137" r="67" filter="url(#dashboard-destination-halo)" />
      <g className="personal-destination-node" transform="translate(472 81)"><circle cx="56" cy="56" r="54" /><circle cx="56" cy="56" r="39" /><path d="M39 43h34v24H39zM47 75h18M56 67v8" /><text x="56" y="130" textAnchor="middle">{areaLabel(destination)}</text></g>
      {secondaryAreas.map((area, index) => <g className="dashboard-area-node" transform={index === 0 ? "translate(125 190)" : "translate(467 326)"} key={area.area}><circle cx="30" cy="30" r="29" /><text x="30" y="35" textAnchor="middle">{areaCode(area.name)}</text><text x="30" y="75" textAnchor="middle">{areaLabel(area.name)}</text></g>)}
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSignal, setActiveSignal] = useState<string | null>(null);
  const [engineeringOpen, setEngineeringOpen] = useState(false);
  const [dashboardGuideOpen, setDashboardGuideOpen] = useState(false);
  const [dashboardChatInput, setDashboardChatInput] = useState("");
  const [dashboardMessages, setDashboardMessages] = useState<Array<{ role: "assistant" | "user"; text: string }>>([
    { role: "assistant", text: "Hola, soy Mira. Puedo ayudarte a comparar tus direcciones con actividades concretas." },
  ]);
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
      const latestIcfes = responses[1].status === "fulfilled" ? responses[1].value : fallback?.icfes ?? null;
      const legacy = responses[2].status === "fulfilled" ? responses[2].value : fallback?.chaside ? [fallback.chaside] : [];
      const latestChaside = legacy.find((item) => item.status === "PROCESSED") ?? legacy[0] ?? null;
      let resolvedVocational: VocationalResultViewModel | null = null;
      const completed = adaptive.find((item) => item.status.toUpperCase() === "COMPLETED" && (item.vocationalProfile || item.vocationalResults));
      if (completed) {
        try {
          const persisted = completed.vocationalProfile && completed.vocationalResults?.length ? { profile: completed.vocationalProfile, results: completed.vocationalResults } : await getVocationalResults(completed.id);
          if (persisted.profile) resolvedVocational = buildVocationalResultViewModel(persisted.profile, persisted.results);
        } catch { resolvedVocational = fallback?.vocational ?? null; }
      } else resolvedVocational = fallback?.vocational ?? null;
      setAssessments(adaptive); setIcfes(latestIcfes); setChaside(latestChaside); setVocational(resolvedVocational);
      setSourceErrors({ adaptive: responses[0].status === "rejected", icfes: responses[1].status === "rejected", chaside: responses[2].status === "rejected" });
      writeDashboardCache({ assessments: adaptive, chaside: latestChaside, icfes: latestIcfes, vocational: resolvedVocational });
      if (shouldShowFeedback("PLATFORM_GENERAL", undefined, true)) { markFeedbackPromptShown("PLATFORM_GENERAL"); window.dispatchEvent(new CustomEvent("app:feedback-invitation", { detail: { context: "PLATFORM_GENERAL", title: "¿Cómo te está resultando OrientaAI?", description: "Tu experiencia nos ayuda a entender qué funciona y qué podemos mejorar." } })); }
      setLoading(false);
    })();
    return () => { active = false; };
  }, [reload]);

  const inProgress = assessments.some((item) => item.status.toUpperCase() === "IN_PROGRESS");
  const latestDate = useMemo(() => [assessments[0]?.updatedAt, icfes?.createdAt, chaside?.createdAt].filter(Boolean).sort().at(-1), [assessments, icfes, chaside]);
  const model = useMemo(() => buildDashboardViewModel({ vocational, icfes, chaside, inProgress, latestDate }), [vocational, icfes, chaside, inProgress, latestDate]);
  const signalItems = useMemo(() => (model.patterns.length ? model.patterns : ["Exploración", "Curiosidad", "Posibilidades"]).slice(0, 3).map((title, index) => {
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
  const logout = () => { authService.logout(); navigate("/login"); };
  const upload = async () => {
    if (!icfesFile) { setIcfesError("Selecciona un PDF de ICFES antes de analizarlo."); return; }
    try { setIcfesLoading(true); setIcfesError(""); const analyzed = await analyzeIcfesReport(icfesFile); setIcfes(analyzed); writeDashboardCache({ assessments, chaside, icfes: analyzed, vocational }); recordUserActivity("ICFES_ANALYZED"); setIcfesFile(null); } catch (error) { setIcfesError(error instanceof Error ? error.message : "No pudimos analizar tu PDF."); } finally { setIcfesLoading(false); }
  };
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

  return <main className="dashboard">
    <nav className="dashboard-nav"><Link className="dashboard-brand" href="/platform/dashboard"><span className="dashboard-brand-mark"><Compass size={20} /></span><strong>Brújula</strong><small>Orientación universitaria</small></Link><div className={`dashboard-nav-links ${mobileMenuOpen ? "is-open" : ""}`}><a href="#direccion">Mi dirección</a><a href="#perspectivas">Perspectivas</a><a href="#fuentes">Fuentes</a><button type="button" onClick={() => navigate("/results")}>Resultados</button></div><button className="dashboard-user" type="button" onClick={logout}><span>{userInitials}</span><div><strong>{name}</strong><small>Cerrar sesión</small></div><LogOut size={14} /></button><button className="dashboard-menu-toggle" type="button" onClick={() => setMobileMenuOpen((open) => !open)} aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}>{mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}</button></nav>
    <section className="dashboard-welcome"><span className="overline">Tu espacio de orientación</span><h1>Hola, {name}.</h1><p>{loading ? "Estamos preparando tu mapa." : model.description}</p></section>
    {sourceErrors.adaptive && <div className="dashboard-alert-wrap"><ErrorNotice message="No pudimos cargar tu perfil vocacional ahora." onRetry={retry} /></div>}

    <section className="direction-card" id="direccion"><div className="direction-copy"><div className="personal-map-id"><span>{userInitials}</span><div><small>Mapa personal</small><strong>{name} · Ruta 01</strong></div></div><span className="overline">{model.primaryArea ? "Tu dirección actual" : "Tu mapa está comenzando"}</span><h2>{loading ? <>Consultando tu<br /><em>dirección.</em></> : model.primaryArea ? <>Hay un camino listo<br />para <em>ser explorado.</em></> : model.headline}</h2><p>{directionDescription}</p>{directionSignals.length > 0 && <div className="personal-signals">{directionSignals.slice(0, 3).map((signal) => <span key={signal}>{signal}</span>)}</div>}<div className="direction-actions">{model.primaryArea ? <button className="direction-primary-action" type="button" onClick={() => document.getElementById("perspectivas")?.scrollIntoView({ behavior: "smooth" })}>Ver cómo encajan <ArrowRight size={17} /></button> : <button className="direction-primary-action" type="button" onClick={() => go(model.primaryCTA.action)}>{model.primaryCTA.label} <ArrowRight size={16} /></button>}{model.secondaryCTA && <button className="direction-secondary-action" type="button" onClick={() => go(model.secondaryCTA!.action)}>{model.secondaryCTA.label}</button>}</div></div><PersonalMap model={model} userInitials={userInitials} /></section>

    <section className="dashboard-signals"><SectionTitle overline="Lo que más se repite en ti" title="Tres pistas construyen tu dirección." description="No son etiquetas aisladas: juntas explican qué te atrae de este territorio y cómo sueles acercarte a los retos." /><div className={`signal-landmarks ${activeSignal ? "has-active-signal" : ""}`}><svg viewBox="0 0 1100 360" preserveAspectRatio="none" aria-hidden="true"><path d="M0 266 137 151l83 70 116-142 126 153 109-104 123 112 103-83 131 94 83-65 109 91v83H0v-94Z" fill="#9eb5aa" opacity=".5" /><path d="M0 312c191-63 326-16 468-50 180-43 331 7 632 54v44H0v-48Z" fill="#e3e7cf" /><path d="M74 330C198 260 245 286 343 227S523 129 642 188s191 50 378-64" fill="none" stroke="#dfb770" strokeWidth="17" strokeLinecap="round" /><path d="M74 330C198 260 245 286 343 227S523 129 642 188s191 50 378-64" fill="none" stroke="#f3d89d" strokeWidth="8" strokeLinecap="round" strokeDasharray="7 10" /></svg>{signalItems.map((signal) => <button type="button" className={`signal-card ${activeSignal === signal.no ? "is-active" : ""}`} key={signal.no} onClick={() => setActiveSignal((current) => current === signal.no ? null : signal.no)} aria-expanded={activeSignal === signal.no}><span>{signal.no}</span><div className="signal-art"><ProfileSignalArt type={signal.type} /></div><small>{signal.subtitle}</small><strong>{signal.title}</strong><div className="signal-detail"><p>{signal.detail}</p><span>Ocultar pista</span></div><div className="signal-card-hint">{activeSignal === signal.no ? "Pista abierta" : "Descubrir esta pista"} {activeSignal === signal.no ? <X size={14} /> : <ArrowRight size={14} />}</div><i /></button>)}</div></section>

    <section className={`dashboard-surprise ${engineeringOpen ? "is-expanded" : ""}`}><div className="surprise-slider"><div className="surprise-slide surprise-overview"><div className="dashboard-surprise-map"><svg viewBox="0 0 550 330" aria-hidden="true"><path d="M0 225 97 120l64 69 83-127 101 133 72-91 133 130v96H0V225Z" fill="#8fa89c" /><path d="M0 277 91 207l68 55 82-77 86 81 79-61 144 84v41H0v-53Z" fill="#315e51" /><path d="M260 330c-4-41 31-52 29-89" fill="none" stroke="#e6bd77" strokeWidth="24" strokeLinecap="round" /><path d="M293 241c28-38 80-62 136-50" fill="none" stroke="#f3d89d" strokeWidth="4" strokeDasharray="8 10" strokeLinecap="round" /><circle cx="429" cy="190" r="10" fill="#f3d89d" /></svg></div><div className="dashboard-surprise-copy"><span className="overline">Una ruta cercana</span><h2>{model.secondaryArea ? <>Hay otra dirección<br />por descubrir.</> : <>Tu mapa puede<br />abrir nuevas rutas.</>}</h2><div className="surprise-area-name">{model.secondaryArea?.name ?? "Nueva dirección por explorar"}</div><p>{model.insight?.body ?? "Completa más fuentes para comparar nuevas perspectivas."}</p><button className="discover-direction-button" type="button" onClick={() => setEngineeringOpen(true)}><span><small>Nueva perspectiva</small><strong>Descubrir otra mirada</strong></span><span className="discovery-arrows"><ArrowRight size={17} /><ArrowRight size={17} /><ArrowRight size={17} /></span></button></div></div><div className="surprise-slide engineering-discovery" aria-hidden={!engineeringOpen}><button className="engineering-back" type="button" onClick={() => setEngineeringOpen(false)}>← Volver a mi dirección</button><div className="engineering-visual"><svg viewBox="0 0 620 470" aria-hidden="true"><path d="M44 402h532M82 402V105h346v297M82 105l82-53h372v350M428 105h83v297M164 52v350M210 52v350M256 52v350M302 52v350M348 52v350M82 164h429M82 224h429M82 284h429M82 344h429" fill="none" stroke="currentColor" strokeWidth="2" opacity=".75" /><path d="m143 330 61-78 49 41 67-108 66 80 52-44 59 72 62-46" fill="none" stroke="#d7a565" strokeWidth="6" /><circle cx="143" cy="330" r="8" fill="#d7a565" /><circle cx="559" cy="293" r="8" fill="#d7a565" /></svg><div className="engineering-visual-label"><small>Territorio cercano</small><strong>{model.secondaryArea?.name ?? "Nueva ruta"}</strong></div></div><div className="engineering-discovery-content"><span className="overline">La conexión</span><h2>Construir también puede ocurrir fuera de la pantalla.</h2><p className="engineering-bridge"><span>{model.primaryArea?.name ?? "Tu dirección"}</span><i><ArrowRight size={14} /></i><strong>{model.patterns[0] ?? "Construir"}</strong><i><ArrowRight size={14} /></i><span>{model.secondaryArea?.name ?? "Ruta cercana"}</span></p><p className="recommendation-intro">Una forma breve de comprobar si esta ruta también te despierta interés.</p><div className="visual-recommendations"><article><span>01</span><div className="recommendation-art"><ProfileSignalArt type="build" /></div><strong>Prueba breve</strong><p>Construye, organiza o prototipa algo pequeño y registra qué parte del proceso disfrutas.</p></article><article><span>02</span><div className="recommendation-compass"><Compass size={31} /></div><strong>Compara la experiencia</strong><p>Contrasta el resultado con una actividad de tu dirección principal.</p></article><button type="button" onClick={() => setDashboardGuideOpen(true)}><span>03</span><div className="recommendation-mira">M</div><strong>Habla con Mira</strong><p>Conversa sobre lo que descubriste y encuentra el siguiente paso.</p></button></div><button type="button" className="engineering-guide-button" onClick={() => setDashboardGuideOpen(true)}>Hablar con Mira <ArrowRight size={17} /></button></div></div></div></section>

    <section className="known-section"><SectionTitle overline="Lo que ya sabemos" title="Referencias que acompañan tu mapa." description="Son perspectivas complementarias, no etiquetas definitivas." /><div className="known-grid"><article className="icfes-card"><header><div><small>Señal académica</small><strong>ICFES</strong></div><span>{icfes?.globalPercentile != null ? `Percentil ${icfes.globalPercentile}` : "Aún no disponible"}</span></header>{icfes ? <><div className="score-landscape"><div><strong>{icfes.globalScore}</strong><small>de 500</small></div></div><div className="academic-bars">{icfes.subjectScores.slice(0, 4).map((score) => <div key={score.subject}><span>{score.subject}</span><i><b style={{ width: `${Math.min(100, score.score)}%` }} /></i><strong>{score.score}</strong></div>)}</div><div className="academic-notes"><span><small>Fortaleza</small>{icfes.strengths[0]?.subject ?? "Sin dato"}</span><span><small>A potenciar</small>{icfes.weaknesses[0]?.subject ?? "Sin dato"}</span></div></> : <div className="empty-source"><BookOpen size={25} /><strong>Todavía no has añadido resultados ICFES.</strong><small>Puedes sumar esta señal cuando quieras.</small></div>}</article><article className="chaside-card"><header><div><small>Referencia complementaria</small><strong>CHASIDE</strong></div><Compass size={24} /></header>{model.hasChaside ? <><div className="chaside-mountains">{model.chasideScores.map((score) => <div key={score.label}><span>{score.score}</span><i style={{ height: `${Math.min(100, Math.max(18, score.score * 4))}%` }} /><strong>{score.label}</strong></div>)}</div><p>Tres referencias que ayudan a comparar tu dirección desde otro punto de vista.</p></> : <div className="empty-source"><Compass size={25} /><strong>¿Quieres otra perspectiva?</strong><small>Puedes realizar CHASIDE como referencia complementaria.</small><button type="button" onClick={() => navigate("/chaside")}>Hacer CHASIDE <ArrowRight size={14} /></button></div>}</article></div></section>

    <section className="perspectives-section" id="perspectivas"><SectionTitle overline="Cómo encajan tus perspectivas" title="Varias señales alimentan un mismo mapa." description="Cada fuente observa una parte diferente de tu recorrido." /><div className="perspective-map"><svg viewBox="0 0 1100 330" preserveAspectRatio="none" aria-hidden="true"><path d="M70 70C305 70 326 165 540 165M70 165h470M70 260c235 0 256-95 470-95M540 165c178 0 242 0 460 0" fill="none" stroke="#d7a565" strokeWidth="9" strokeLinecap="round" /></svg><article><span>01</span><strong>Vocacional</strong><small>{model.primaryArea?.name ?? "Pendiente"}</small></article><article><span>02</span><strong>ICFES</strong><small>{model.hasIcfes ? "Señal académica" : "Sin resultados"}</small></article><article><span>03</span><strong>CHASIDE</strong><small>{model.hasChaside ? "Referencia adicional" : "Sin evaluación"}</small></article><div className="perspective-destination"><Compass size={28} /><strong>Tu mapa</strong><small>{model.crossSourceInsight ?? "Una visión que evoluciona contigo"}</small></div></div></section>

    <section className="dashboard-bottom" id="fuentes"><div className="sources-panel"><span className="overline">Fuentes de tu mapa</span><h2>Referencias que ya te acompañan.</h2><div className="source-list"><SourceStatus label="Perfil vocacional" available={model.hasVocational} /><SourceStatus label="Resultados ICFES" available={model.hasIcfes} /><SourceStatus label="CHASIDE" available={model.hasChaside} /></div></div><div className="dashboard-next-actions"><article className="upload-card"><span><Route size={23} /></span><div><small>Actualizar resultados</small><strong>Mantén esta señal al día.</strong><p>Analizamos el PDF y guardamos solo un resumen útil.</p></div><label><input type="file" accept="application/pdf,.pdf" onChange={(event: ChangeEvent<HTMLInputElement>) => { setIcfesFile(event.target.files?.[0] ?? null); setIcfesError(""); }} /><span>{icfesFile?.name || "Seleccionar PDF"}</span></label><button type="button" onClick={upload} disabled={!icfesFile || icfesLoading}>{icfesLoading ? "Analizando..." : icfes ? "Actualizar" : "Analizar"}</button>{icfesError && <p className="upload-error">{icfesError}</p>}</article><article className="resume-card"><div className="resume-route"><i /><i /><i /><i /><i /></div><div><small>{inProgress ? "Evaluación en pausa" : "Siguiente paso"}</small><strong>{inProgress ? "El camino te espera." : model.primaryCTA.label}</strong><p>{inProgress ? "Puedes seguir desde la última pregunta respondida." : "Continúa reuniendo señales para aclarar tu dirección."}</p></div><button type="button" onClick={() => go(model.primaryCTA.action)}>{inProgress ? "Retomar evaluación" : model.primaryCTA.label} <ArrowRight size={17} /></button></article></div></section>
    {dashboardGuideOpen && <div className="results-guide is-open"><section className="guide-chat" role="dialog" aria-modal="true" aria-label="Orientación con Mira"><header><div className="guide-avatar">M</div><div><strong>Mira</strong><small>Orientación para explorar tu mapa</small></div><button type="button" onClick={() => setDashboardGuideOpen(false)} aria-label="Cerrar orientación"><X size={18} /></button></header><div className="guide-context"><Compass size={15} /><span>Comparando {model.primaryArea?.name ?? "tu dirección"} y {model.secondaryArea?.name ?? "rutas cercanas"}.</span></div><div className="guide-messages">{dashboardMessages.map((message, index) => <div className={`guide-message ${message.role}`} key={`${message.role}-${index}`}><span>{message.role === "assistant" ? "M" : userInitials}</span><p>{message.text}</p></div>)}</div>{dashboardMessages.length === 1 && <div className="guide-suggestions"><button type="button" onClick={() => sendDashboardMessage("¿Cómo comparo las dos direcciones?")}>¿Cómo las comparo?</button><button type="button" onClick={() => sendDashboardMessage("Dame una actividad para empezar")}>Dame una actividad</button></div>}<form onSubmit={(event) => { event.preventDefault(); sendDashboardMessage(dashboardChatInput); }}><input value={dashboardChatInput} onChange={(event) => setDashboardChatInput(event.target.value)} placeholder="Escribe una pregunta..." aria-label="Pregunta para Mira" /><button type="submit" aria-label="Enviar pregunta" disabled={!dashboardChatInput.trim()}><Send size={16} /></button></form><div className="guide-disclaimer">Mira ofrece ideas para explorar. Tu decisión sigue siendo tuya.</div></section></div>}
  </main>;
}
