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
import { recordUserActivity, markFeedbackPromptShown, shouldShowFeedback } from "@/lib/feedbackEligibility";

const DASHBOARD_CACHE_KEY = "orientaai-dashboard-cache-v1";
type DashboardCache = { assessments: AssessmentRecord[]; chaside: ChasideAssessmentSummary | null; icfes: IcfesAnalysisRecord | null; vocational: VocationalResultViewModel | null; savedAt: number };
function readDashboardCache(): DashboardCache | null { if (typeof window === "undefined") return null; try { const value = JSON.parse(sessionStorage.getItem(DASHBOARD_CACHE_KEY) ?? "null") as DashboardCache | null; return value?.savedAt ? value : null; } catch { return null; } }
function writeDashboardCache(value: Omit<DashboardCache, "savedAt">) { try { sessionStorage.setItem(DASHBOARD_CACHE_KEY, JSON.stringify({ ...value, savedAt: Date.now() })); } catch { /* La caché es opcional. */ } }

function initials(value: string) { return value.split("@")[0].split(/[._\s-]+/).map((part) => part[0]?.toUpperCase()).join("").slice(0, 2) || "ES"; }
function SectionTitle({ overline, title, description }: { overline: string; title: string; description: string }) { return <div className="dashboard-section-heading"><div><span className="overline">{overline}</span><h2>{title}</h2></div><p>{description}</p></div>; }
function ErrorNotice({ message, onRetry }: { message: string; onRetry: () => void }) { return <div className="dashboard-error"><p>{message}</p><button type="button" onClick={onRetry}>Reintentar <ArrowRight size={15} /></button></div>; }
function SourceStatus({ label, available }: { label: string; available: boolean }) { return <div className="source-status"><i className={available ? "complete" : ""}>{available ? <Check size={13} /> : <Circle size={13} />}</i><span><strong>{label}</strong><small>{available ? "Disponible en tu mapa" : "Todavía no añadido"}</small></span></div>; }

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
  const signalItems = useMemo(() => (model.patterns.length ? model.patterns : ["Exploración", "Curiosidad", "Posibilidades"]).slice(0, 3).map((title, index) => ({
    no: `0${index + 1}`,
    title,
    subtitle: index === 0 ? "Lo que despierta tu curiosidad" : index === 1 ? "Una forma de mirar" : "Cómo te acercas a los retos",
    detail: model.hasVocational ? "Esta señal forma parte de la lectura de tu evaluación guardada." : "Completa tu evaluación para descubrir qué significa en tu mapa.",
  })), [model]);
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

  return <main className="dashboard">
    <nav className="dashboard-nav"><Link className="dashboard-brand" href="/platform/dashboard"><span className="dashboard-brand-mark"><Compass size={20} /></span><strong>Brújula</strong><small>Orientación universitaria</small></Link><div className={`dashboard-nav-links ${mobileMenuOpen ? "is-open" : ""}`}><a href="#direccion">Mi dirección</a><a href="#perspectivas">Perspectivas</a><a href="#fuentes">Fuentes</a><button type="button" onClick={() => navigate("/results")}>Resultados</button></div><button className="dashboard-user" type="button" onClick={logout}><span>{userInitials}</span><div><strong>{name}</strong><small>Cerrar sesión</small></div><LogOut size={14} /></button><button className="dashboard-menu-toggle" type="button" onClick={() => setMobileMenuOpen((open) => !open)} aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}>{mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}</button></nav>
    <section className="dashboard-welcome"><span className="overline">Tu espacio de orientación</span><h1>Hola, {name}.</h1><p>{loading ? "Estamos preparando tu mapa." : model.description}</p></section>
    {sourceErrors.adaptive && <div className="dashboard-alert-wrap"><ErrorNotice message="No pudimos cargar tu perfil vocacional ahora." onRetry={retry} /></div>}

    <section className="direction-card" id="direccion"><div className="direction-copy"><div className="personal-map-id"><span>{userInitials}</span><div><small>Mapa personal</small><strong>{name}</strong></div></div><span className="overline">{model.primaryArea ? "Tu dirección actual" : "Tu mapa está comenzando"}</span><h2>{loading ? <>Consultando tu<br /><em>dirección.</em></> : model.headline}</h2><p>{model.description}</p>{model.patterns.length > 0 && <div className="personal-signals">{model.patterns.map((pattern) => <span key={pattern}>{pattern}</span>)}</div>}<div className="direction-actions"><button type="button" onClick={() => go(model.primaryCTA.action)}>{model.primaryCTA.label} <ArrowRight size={16} /></button>{model.secondaryCTA && <button type="button" onClick={() => go(model.secondaryCTA!.action)}>{model.secondaryCTA.label}</button>}</div></div><PersonalMap model={model} userInitials={userInitials} /></section>

    <section className="dashboard-signals"><SectionTitle overline="Lo que más se repite en ti" title={model.patterns.length ? "Tus pistas construyen una dirección." : "Tus primeras pistas aparecerán aquí."} description="No son etiquetas aisladas: juntas ayudan a entender qué te atrae y cómo te acercas a los retos." /><div className={`signal-landmarks ${activeSignal ? "has-active-signal" : ""}`}><svg viewBox="0 0 1100 360" preserveAspectRatio="none" aria-hidden="true"><path d="M0 258 142 110l94 106 154-151 146 157 105-106 182 149 78-53v148H0V258Z" fill="#b7cabb" /><path d="M0 300 168 189l99 70 157-94 130 99 117-75 213 111 86-50v110H0v-60Z" fill="#315e51" /><path d="M0 328h1100" stroke="#e4bb78" strokeWidth="5" /></svg>{signalItems.map((signal) => <button type="button" className={`signal-card ${activeSignal === signal.no ? "is-active" : ""}`} key={signal.no} onClick={() => setActiveSignal((current) => current === signal.no ? null : signal.no)} aria-expanded={activeSignal === signal.no}><span>{signal.no}</span><div className="signal-art"><Route size={30} /></div><small>{signal.subtitle}</small><strong>{signal.title}</strong><div className="signal-detail"><p>{signal.detail}</p><span>Ocultar pista</span></div><div className="signal-card-hint">{activeSignal === signal.no ? "Ver menos" : "Ver qué puede significar"} <ArrowRight size={13} /></div><i /></button>)}</div></section>

    <section className={`dashboard-surprise ${engineeringOpen ? "is-expanded" : ""}`}><div className="surprise-slider"><div className="surprise-slide surprise-overview"><div className="dashboard-surprise-map"><svg viewBox="0 0 550 330" aria-hidden="true"><path d="M0 225 97 120l64 69 83-127 101 133 72-91 133 130v96H0V225Z" fill="#8fa89c" /><path d="M0 277 91 207l68 55 82-77 86 81 79-61 144 84v41H0v-53Z" fill="#315e51" /><path d="M260 330c-4-41 31-52 29-89" fill="none" stroke="#e6bd77" strokeWidth="24" strokeLinecap="round" /></svg></div><div className="dashboard-surprise-copy"><span className="overline">Una ruta cercana</span><h2>{model.secondaryArea ? <>Hay otra dirección<br />por descubrir.</> : <>Tu mapa puede<br />abrir nuevas rutas.</>}</h2><div className="surprise-area-name">{model.secondaryArea?.name ?? "Nueva dirección por explorar"}</div><p>{model.insight?.body ?? "Completa más fuentes para comparar nuevas perspectivas."}</p><button className="discover-direction-button" type="button" onClick={() => setEngineeringOpen(true)}>Explorar otra mirada <ArrowRight size={17} /></button></div></div><div className="surprise-slide engineering-discovery" aria-hidden={!engineeringOpen}><button className="engineering-back" type="button" onClick={() => setEngineeringOpen(false)}>← Volver a mi dirección</button><div className="engineering-visual"><span>{model.secondaryArea?.name ?? "Nueva ruta"}</span><svg viewBox="0 0 430 330" aria-hidden="true"><path d="M36 280h355M72 280V79h235v201M72 79l55-35h236v236M307 79h56v201M127 44v236M164 44v236M201 44v236M238 44v236M274 44v236M72 118h291M72 161h291M72 204h291" fill="none" stroke="currentColor" strokeWidth="2" opacity=".75" /><path d="m118 230 43-55 35 29 47-77 47 57 37-31 42 51" fill="none" stroke="#d7a565" strokeWidth="5" /><circle cx="118" cy="230" r="7" fill="#d7a565" /><circle cx="369" cy="204" r="7" fill="#d7a565" /></svg></div><div className="engineering-discovery-content"><span className="overline">La conexión</span><h2>Construir también puede ocurrir fuera de la pantalla.</h2><p className="engineering-bridge">Tu interés por <strong>{model.primaryArea?.name ?? "una dirección"}</strong> puede encontrarse con <strong>{model.secondaryArea?.name ?? "una ruta cercana"}</strong> en proyectos concretos.</p><div className="visual-recommendations"><article><span>01</span><strong>Prueba breve</strong><p>Construye, organiza o prototipa algo pequeño y registra qué parte del proceso disfrutas.</p></article><article><span>02</span><strong>Compara la experiencia</strong><p>Contrasta el resultado con una actividad de tu dirección principal.</p></article></div><button type="button" className="engineering-guide-button" onClick={() => setDashboardGuideOpen(true)}>Hablar con Mira <ArrowRight size={17} /></button></div></div></div></section>

    <section className="known-section"><SectionTitle overline="Lo que ya sabemos" title="Referencias que acompañan tu mapa." description="Son perspectivas complementarias, no etiquetas definitivas." /><div className="known-grid"><article className="icfes-card"><header><div><small>Señal académica</small><strong>ICFES</strong></div><span>{icfes?.globalPercentile != null ? `Percentil ${icfes.globalPercentile}` : "Aún no disponible"}</span></header>{icfes ? <><div className="score-landscape"><div><strong>{icfes.globalScore}</strong><small>de 500</small></div></div><div className="academic-bars">{icfes.subjectScores.slice(0, 4).map((score) => <div key={score.subject}><span>{score.subject}</span><i><b style={{ width: `${Math.min(100, score.score)}%` }} /></i><strong>{score.score}</strong></div>)}</div><div className="academic-notes"><span><small>Fortaleza</small>{icfes.strengths[0]?.subject ?? "Sin dato"}</span><span><small>A potenciar</small>{icfes.weaknesses[0]?.subject ?? "Sin dato"}</span></div></> : <div className="empty-source"><BookOpen size={25} /><strong>Todavía no has añadido resultados ICFES.</strong><small>Puedes sumar esta señal cuando quieras.</small></div>}</article><article className="chaside-card"><header><div><small>Referencia complementaria</small><strong>CHASIDE</strong></div><Compass size={24} /></header>{model.hasChaside ? <><div className="chaside-mountains">{model.chasideScores.map((score) => <div key={score.label}><span>{score.score}</span><i style={{ height: `${Math.min(100, Math.max(18, score.score * 4))}%` }} /><strong>{score.label}</strong></div>)}</div><p>Tres referencias que ayudan a comparar tu dirección desde otro punto de vista.</p></> : <div className="empty-source"><Compass size={25} /><strong>¿Quieres otra perspectiva?</strong><small>Puedes realizar CHASIDE como referencia complementaria.</small><button type="button" onClick={() => navigate("/chaside")}>Hacer CHASIDE <ArrowRight size={14} /></button></div>}</article></div></section>

    <section className="perspectives-section" id="perspectivas"><SectionTitle overline="Cómo encajan tus perspectivas" title="Varias señales alimentan un mismo mapa." description="Cada fuente observa una parte diferente de tu recorrido." /><div className="perspective-map"><svg viewBox="0 0 1100 330" preserveAspectRatio="none" aria-hidden="true"><path d="M70 70C305 70 326 165 540 165M70 165h470M70 260c235 0 256-95 470-95M540 165c178 0 242 0 460 0" fill="none" stroke="#d7a565" strokeWidth="9" strokeLinecap="round" /></svg><article><span>01</span><strong>Vocacional</strong><small>{model.primaryArea?.name ?? "Pendiente"}</small></article><article><span>02</span><strong>ICFES</strong><small>{model.hasIcfes ? "Señal académica" : "Sin resultados"}</small></article><article><span>03</span><strong>CHASIDE</strong><small>{model.hasChaside ? "Referencia adicional" : "Sin evaluación"}</small></article><div className="perspective-destination"><Compass size={28} /><strong>Tu mapa</strong><small>{model.crossSourceInsight ?? "Una visión que evoluciona contigo"}</small></div></div></section>

    <section className="dashboard-bottom" id="fuentes"><div className="sources-panel"><span className="overline">Fuentes de tu mapa</span><h2>Referencias que ya te acompañan.</h2><div className="source-list"><SourceStatus label="Perfil vocacional" available={model.hasVocational} /><SourceStatus label="Resultados ICFES" available={model.hasIcfes} /><SourceStatus label="CHASIDE" available={model.hasChaside} /></div></div><div className="dashboard-next-actions"><article className="upload-card"><span><Route size={23} /></span><div><small>Actualizar resultados</small><strong>Mantén esta señal al día.</strong><p>Analizamos el PDF y guardamos solo un resumen útil.</p></div><label><input type="file" accept="application/pdf,.pdf" onChange={(event: ChangeEvent<HTMLInputElement>) => { setIcfesFile(event.target.files?.[0] ?? null); setIcfesError(""); }} /><span>{icfesFile?.name || "Seleccionar PDF"}</span></label><button type="button" onClick={upload} disabled={!icfesFile || icfesLoading}>{icfesLoading ? "Analizando..." : icfes ? "Actualizar" : "Analizar"}</button>{icfesError && <p className="upload-error">{icfesError}</p>}</article><article className="resume-card"><div className="resume-route"><i /><i /><i /><i /><i /></div><div><small>{inProgress ? "Evaluación en pausa" : "Siguiente paso"}</small><strong>{inProgress ? "El camino te espera." : model.primaryCTA.label}</strong><p>{inProgress ? "Puedes seguir desde la última pregunta respondida." : "Continúa reuniendo señales para aclarar tu dirección."}</p></div><button type="button" onClick={() => go(model.primaryCTA.action)}>{inProgress ? "Retomar evaluación" : model.primaryCTA.label} <ArrowRight size={17} /></button></article></div></section>
    {dashboardGuideOpen && <div className="results-guide is-open"><section className="guide-chat" role="dialog" aria-modal="true" aria-label="Orientación con Mira"><header><div className="guide-avatar">M</div><div><strong>Mira</strong><small>Orientación para explorar tu mapa</small></div><button type="button" onClick={() => setDashboardGuideOpen(false)} aria-label="Cerrar orientación"><X size={18} /></button></header><div className="guide-context"><Compass size={15} /><span>Comparando {model.primaryArea?.name ?? "tu dirección"} y {model.secondaryArea?.name ?? "rutas cercanas"}.</span></div><div className="guide-messages">{dashboardMessages.map((message, index) => <div className={`guide-message ${message.role}`} key={`${message.role}-${index}`}><span>{message.role === "assistant" ? "M" : userInitials}</span><p>{message.text}</p></div>)}</div>{dashboardMessages.length === 1 && <div className="guide-suggestions"><button type="button" onClick={() => sendDashboardMessage("¿Cómo comparo las dos direcciones?")}>¿Cómo las comparo?</button><button type="button" onClick={() => sendDashboardMessage("Dame una actividad para empezar")}>Dame una actividad</button></div>}<form onSubmit={(event) => { event.preventDefault(); sendDashboardMessage(dashboardChatInput); }}><input value={dashboardChatInput} onChange={(event) => setDashboardChatInput(event.target.value)} placeholder="Escribe una pregunta..." aria-label="Pregunta para Mira" /><button type="submit" aria-label="Enviar pregunta" disabled={!dashboardChatInput.trim()}><Send size={16} /></button></form><div className="guide-disclaimer">Mira ofrece ideas para explorar. Tu decisión sigue siendo tuya.</div></section></div>}
  </main>;
}
