"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { AppShellHeader } from "@/components/guidance/AppShellHeader";
import { ArrowRight, Compass, MapPin, MessageCircle, Route } from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { getMyAssessments, getStoredLastAssessment, getVocationalResults } from "@/lib/assessmentApi";
import { buildVocationalResultViewModel, type ResultArea, type VocationalResultViewModel } from "@/vocational/results/viewModel";
import { VOCATIONAL_AREAS, type ProfileState, type VocationalArea } from "@/vocational/types";
import type { VocationalResult } from "@/vocational/engine/scoring";
import { markFeedbackPromptShown, shouldShowFeedback } from "@/lib/feedbackEligibility";

const ATLAS_POSITIONS = [
  [180, 105], [350, 65], [570, 78], [790, 112], [120, 260], [320, 215],
  [690, 220], [890, 265], [175, 440], [390, 500], [630, 480], [825, 425],
] as const;

function shortAreaName(name: string) { return name.split(/[,&]/)[0].trim().split(/\s+y\s+|\s+e\s+/i)[0].trim(); }
function areaInitial(name: string) { return shortAreaName(name).charAt(0).toUpperCase(); }
function areaType(area: VocationalArea, model: VocationalResultViewModel) { if (area === model.primaryArea.area) return "primary"; if (model.secondaryAreas.some(item => item.area === area)) return "connected"; if (model.surprise?.area.area === area) return "surprise"; return "distant"; }
function atlasAreaType(area: VocationalArea, model: VocationalResultViewModel) { if (area === model.topAreas[4]?.area) return "surprise"; return areaType(area, model); }
function explorationHeadline(trait: string) {
  const headlines: Record<string, string> = { "Explorar tecnología": "Exploras la tecnología", Investigar: "Investigas", Cuidar: "Cuidas", "Comprender personas": "Comprendes a las personas", "Crear oportunidades": "Creas oportunidades", "Analizar recursos": "Analizas recursos", Comunicar: "Comunicas", Crear: "Creas", Acompañar: "Acompañas", "Comprender la sociedad": "Comprendes la sociedad", Construir: "Construyes", "Explorar la naturaleza": "Exploras la naturaleza", Resolver: "Resuelves", Analizar: "Analizas", Colaborar: "Colaboras", Liderar: "Lideras", Enseñar: "Enseñas", "Pensar con lógica": "Piensas con lógica", Imaginar: "Imaginas", "Resolver problemas": "Resuelves problemas", Ayudar: "Ayudas" };
  return headlines[trait] ?? `Te orientas hacia ${trait.toLowerCase()}`;
}
const PROFILE_IDENTITIES: Record<VocationalArea, string> = {
  A1: "perfil tecnológico", A2: "perfil investigador", A3: "perfil de cuidado", A4: "perfil humano",
  A5: "perfil comunicador", A6: "perfil analítico", A7: "perfil social", A8: "perfil creativo",
  A9: "perfil educativo", A10: "perfil de acompañamiento", A11: "perfil constructor", A12: "perfil ambiental",
};
const ROUTE_ICON_KIND: Record<VocationalArea, "technology" | "health" | "research" | "creative" | "engineering" | "communication" | "nature" | "education" | "people"> = {
  A1: "technology", A2: "research", A3: "health", A4: "people", A5: "communication", A6: "research",
  A7: "communication", A8: "creative", A9: "education", A10: "people", A11: "engineering", A12: "nature",
};
function RouteAreaIcon({ area }: { area: ResultArea }) {
  const kind = ROUTE_ICON_KIND[area.area];
  if (kind === "technology") return <svg viewBox="0 0 80 80" aria-hidden="true"><rect x="17" y="18" width="46" height="32" rx="5" /><path d="M28 62h24M40 50v12M29 30l8 6-8 6M45 42h10" /></svg>;
  if (kind === "health") return <svg viewBox="0 0 80 80" aria-hidden="true"><path d="M40 64S15 49 15 31c0-9 12-15 25-2 13-13 25-7 25 2 0 18-25 33-25 33Z" /><path d="M40 25v21M29 35h22" /></svg>;
  if (kind === "research") return <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="34" cy="34" r="19" /><path d="m48 48 17 17M24 34h20M34 24v20" /></svg>;
  if (kind === "creative") return <svg viewBox="0 0 80 80" aria-hidden="true"><path d="M23 57c-9-12-5-30 11-37 17-7 32 4 30 19-2 13-18 9-20 21" /><circle cx="29" cy="31" r="3" fill="currentColor" stroke="none" /><circle cx="41" cy="25" r="3" fill="currentColor" stroke="none" /><circle cx="53" cy="31" r="3" fill="currentColor" stroke="none" /></svg>;
  if (kind === "engineering") return <svg viewBox="0 0 80 80" aria-hidden="true"><path d="M15 63h50M21 63V39h18v24M39 63V24h25v39M46 35h10M46 45h10" /><path d="m25 39 5-12 5 12" /></svg>;
  if (kind === "communication") return <svg viewBox="0 0 80 80" aria-hidden="true"><path d="m16 30 40 10-40 10zM56 40l13-10v20zM23 50l7 16h10l-7-18" /></svg>;
  if (kind === "nature") return <svg viewBox="0 0 80 80" aria-hidden="true"><path d="M40 65V19M40 35C20 15 8 34 16 48c10 0 19-2 24-13M40 45c20-20 32-1 24 13-10 0-19-2-24-13" /></svg>;
  if (kind === "education") return <svg viewBox="0 0 80 80" aria-hidden="true"><path d="m12 28 28-14 28 14-28 14zM20 35v20h40V35M31 49h18" /></svg>;
  return <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="30" r="13" /><path d="M17 64c3-19 43-19 46 0M40 43v21" /></svg>;
}

function JourneyRoute({ model }: { model: VocationalResultViewModel }) {
  const secondary = model.secondaryAreas[0]?.name ?? "otras posibilidades";
  const steps = [
    { label: "Partida", detail: "Detectamos tus primeras señales", x: 7, y: 55 },
    { label: "Exploración", detail: "Abrimos nuevas posibilidades", x: 26, y: 30 },
    { label: "Contraste", detail: "Comparamos los caminos principales", x: 47, y: 54 },
    { label: "Confirmación", detail: "Validamos la dirección del rumbo", x: 68, y: 32 },
    { label: "Claridad", detail: "Tu mapa quedó listo para explorar", x: 93, y: 45 },
  ];
  return <div className="journey-result-route"><svg viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true"><path d="M70 121C149 57 203 59 260 66S386 128 470 119 593 68 680 75s162 52 250 26" fill="none" stroke="#d8c08a" strokeWidth="7" strokeLinecap="round" /><path d="M70 121C149 57 203 59 260 66S386 128 470 119 593 68 680 75s162 52 250 26" fill="none" stroke="#f1daa9" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 10" /></svg>{steps.map((step, index) => <article key={step.label} style={{ "--stop-x": `${step.x}%`, "--stop-y": `${step.y}%` } as CSSProperties & Record<"--stop-x" | "--stop-y", string>}><span>{index + 1}</span><div><strong>{step.label}</strong><small>{step.detail}</small></div></article>)}</div>;
}

function ResultsHero({ model }: { model: VocationalResultViewModel }) {
  const waypoints = model.topAreas.slice(0, 3);
  return <section className="visual-results-hero"><div className="mirador-copy"><span className="overline">Tu mirador · Recorrido completado</span><h1>Has llegado a<br />un <em>nuevo punto.</em></h1><p>El paisaje se abre. Estos son algunos caminos que podrían conectar contigo.</p><div className="mirador-stamp"><Compass size={24} /><span><small>Tu norte ahora</small><strong>{model.combination.traits.slice(0, 2).join(" + ") || model.primaryArea.name}</strong></span></div></div><div className="mirador-scene"><svg viewBox="0 0 720 560" role="img" aria-label={`Mapa de resultados orientado hacia ${model.primaryArea.name}`}><defs><linearGradient id="resultSky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#cde5e0" /><stop offset="1" stopColor="#f4edcf" /></linearGradient><filter id="resultShadow"><feDropShadow dx="0" dy="8" stdDeviation="9" floodOpacity=".14" /></filter></defs><rect width="720" height="560" rx="28" fill="url(#resultSky)" /><circle className="result-sun" cx="555" cy="105" r="47" fill="#f4d998" /><g className="result-cloud" fill="#fff" opacity=".58"><path d="M73 130c13-25 48-25 60 0 24-9 42 3 46 23H52c3-16 9-24 21-23Z" /><path d="M514 196c10-18 35-18 44 0 18-7 32 2 35 17h-94c2-12 6-18 15-17Z" /></g><path d="M0 322 111 185l67 79 91-142 111 142 80-101 99 105 54-70 107 127v235H0V322Z" fill="#a7baaa" /><path d="m269 122 36 57-26-15-15 20-20-16-20 19 45-65Zm191 41 31 41-22-10-12 17-18-14-17 13 38-47Z" fill="#edf0dc" /><path d="M0 390 105 281l79 79 89-95 101 98 79-73 99 73 67-82 101 92v187H0V390Z" fill="#315e51" /><path d="M0 455c128-73 215-23 302-54 101-36 191-10 418 43v116H0V455Z" fill="#dfe3c7" /><g className="hero-route" fill="none" stroke="#e6b96d" strokeWidth="22" strokeLinecap="round"><path className="hero-route-trunk" d="M352 560c-7-59 30-76 48-116 12-27 3-47-9-64" /><path className="hero-route-top" d="M391 380c2-72 25-111 72-158" /><path className="hero-route-left" d="M391 380c-44-45-98-56-171-45" /><path className="hero-route-right" d="M391 380c61-39 116-45 189-24" /></g><g className="route-beacons" filter="url(#resultShadow)"><g className="route-beacon-top" transform="translate(444 203)"><circle cx="19" cy="19" r="18" fill="#fff" /><circle cx="19" cy="19" r="7" fill="#7453a6" /></g><g className="route-beacon-left" transform="translate(201 316)"><circle cx="19" cy="19" r="18" fill="#fff" /><circle cx="19" cy="19" r="7" fill="#7453a6" /></g><g className="route-beacon-right" transform="translate(561 337)"><circle cx="19" cy="19" r="18" fill="#fff" /><circle cx="19" cy="19" r="7" fill="#7453a6" /></g></g><g className="explorer" transform="translate(327 390)" stroke="#173f37" strokeWidth="7" strokeLinecap="round"><path d="M9 28C-2 33-5 51 2 66l11-5V33L9 28Z" fill="#7453a6" stroke="none" /><circle cx="22" cy="12" r="10" fill="#d7a565" stroke="none" /><path d="M22 25v39m0-22L5 55m17-13 18 12M22 64 7 87m15-23 17 23" /><path d="M12 34c7 0 10 5 10 13" fill="none" stroke="#7453a6" strokeWidth="4" /></g></svg>{waypoints.map((area, index) => <span className={`scene-waypoint waypoint-${["top", "left", "right"][index]}`} key={area.area}>{shortAreaName(area.name)}</span>)}<div className="horizon-clarity"><span><i /><i /><i /></span><div><small>Visibilidad del horizonte</small><strong>{model.clarity.label}</strong></div></div></div></section>;
}

function FoundRoutes({ model, selectedArea, onSelect }: { model: VocationalResultViewModel; selectedArea?: ResultArea | null; onSelect: (area: ResultArea | null) => void }) {
  const [flippedArea, setFlippedArea] = useState<ResultArea | null>(null);
  const activeArea = selectedArea ?? flippedArea;
  const flip = (area: ResultArea | null) => { setFlippedArea(area); onSelect(area); };
  return <section className="found-routes"><div className="results-section-title"><span className="overline">Rutas iluminadas</span><h2>Los caminos que encontramos</h2><div className="title-route"><i /><span><Route size={16} /></span><i /></div></div><div className="route-card-grid">{model.topAreas.slice(0, 4).map((area, index) => { const flipped = activeArea?.area === area.area; return <article className={`visual-route-card route-${index} ${flipped ? "is-flipped" : ""}`} key={area.area} onClick={() => flip(flipped ? null : area)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); flip(flipped ? null : area); } }} tabIndex={0} role="button" aria-pressed={flipped}><div className="route-card-inner"><div className="route-card-face route-card-front"><span className="route-number">0{index + 1}</span><div className="route-icon"><RouteAreaIcon area={area} /></div><small>{area.affinityLabel}</small><h3>{shortAreaName(area.name)}</h3><div className="connection-level"><i><b style={{ width: `${area.percentage}%` }} /></i><span>{area.percentage}% de conexión</span></div><span className="route-card-action">Explorar <ArrowRight size={16} /></span></div><div className="route-card-face route-card-back"><span className="route-number">0{index + 1}</span><small>{area.affinityLabel}</small><h3>{area.name}</h3><p>{area.summary}</p><div className="route-card-traits">{area.traits.slice(0, 3).map((trait) => <span key={trait}>{trait}</span>)}</div><span className="route-card-action">Volver a la ruta <ArrowRight size={16} /></span></div></div></article>; })}</div></section>;
}

function DiscoveryCompass({ model }: { model: VocationalResultViewModel }) {
  const clues = model.actions.slice(0, 6);
  return <section className="discovery-compass"><div className="discovery-heading"><span className="overline">Las pistas de tu recorrido</span><h2>¿Qué descubrimos?</h2><p>{clues.length || 0} señales orientan tu brújula.</p></div><div className="compass-board"><svg className="compass-rings" viewBox="0 0 600 600" aria-hidden="true"><circle cx="300" cy="300" r="240" /><circle cx="300" cy="300" r="166" /><circle cx="300" cy="300" r="88" /><path d="M300 45v510M45 300h510M120 120l360 360M480 120 120 480" /><path className="compass-needle" d="m300 194 31 106-31 106-31-106 31-106Z" /></svg><div className="compass-center"><Compass size={27} /><small>Tu brújula</small><strong>{model.combination.traits[0] ?? shortAreaName(model.primaryArea.name)}</strong></div>{clues.map((item, index) => <article className={`discovery-clue clue-${(index % 6) + 1}`} key={item.label}><span>0{index + 1}</span><small>Señal</small><strong>{item.label}</strong></article>)}</div></section>;
}

const SKILL_LAYOUT = [
  { x: 345, y: 124, cardX: 373, cardY: 96, side: "right" as const },
  { x: 305, y: 184, cardX: 333, cardY: 156, side: "right" as const },
  { x: 265, y: 244, cardX: 67, cardY: 216, side: "left" as const },
  { x: 220, y: 304, cardX: 22, cardY: 276, side: "left" as const },
  { x: 175, y: 364, cardX: 203, cardY: 336, side: "right" as const },
  { x: 130, y: 424, cardX: 158, cardY: 396, side: "right" as const },
] as const;

function SuperSkills({ model }: { model: VocationalResultViewModel }) {
  const [revealedSkills, setRevealedSkills] = useState(0);
  const skills = model.actions.slice(0, 6).map((skill, index) => ({
    ...skill,
    ...SKILL_LAYOUT[index],
    rank: index + 1,
    stage: index === 0 ? "Cima del recorrido" : `Paso ${index + 1} del ascenso`,
  }));
  const revealNextSkill = () => setRevealedSkills((current) => Math.min(current + 1, skills.length));
  const allRevealed = skills.length > 0 && revealedSkills === skills.length;

  return <section className="super-skills">
    <div className="skills-heading">
      <span className="overline">Tus superhabilidades</span>
      <h2>Tu forma de<br /><em>abordar las cosas.</em></h2>
      <p>El ascenso ordena las estrategias que aparecieron en tu recorrido. Cuanto más cerca de la cima, más presente estuvo esa habilidad en tus elecciones.</p>
      <div className={`skills-compass skills-launcher ${revealedSkills === 0 ? "needs-attention" : ""}`}>
        <div className="skills-launcher-heading"><Compass size={24} /><span><small>Tu orientación dominante</small><strong>{model.combination.traits[0] ?? model.actions[0]?.label ?? "Tu forma de explorar"}</strong></span></div>
        <p>{revealedSkills === 0 ? "Recorre la montaña para descubrir, una a una, las habilidades que construyen tu forma de actuar." : `${revealedSkills} de ${skills.length} habilidades descubiertas`}</p>
        <div className="skill-progress" aria-label={`${revealedSkills} de ${skills.length} habilidades reveladas`}>{skills.map((skill, index) => <i className={index >= skills.length - revealedSkills ? "is-complete" : ""} key={skill.label} />)}</div>
        {skills.length === 0 ? <p className="skills-empty">Todavía no hay suficientes señales para construir este ascenso.</p> : !allRevealed ? <button className="skills-launcher-action" type="button" onClick={revealNextSkill}><span>{revealedSkills === 0 ? "Pulsa para comenzar el ascenso" : "Descubrir la siguiente habilidad"}</span><ArrowRight size={19} /></button> : <div className="ascent-complete"><span><span aria-hidden="true">✓</span> Cima alcanzada</span><button type="button" onClick={() => setRevealedSkills(0)}>Repetir recorrido</button></div>}
      </div>
    </div>
    <div className="skills-panel" aria-label="Mapa de tus superhabilidades">
      {allRevealed && <div className="skill-confetti" aria-hidden="true">{Array.from({ length: 24 }, (_, index) => <i key={index} style={{ "--confetti-x": `${((index * 47) % 440) - 220}px`, "--confetti-y": `${150 + ((index * 29) % 220)}px`, "--confetti-delay": `${(index % 6) * 0.06}s`, "--confetti-rotation": `${90 + ((index * 53) % 300)}deg`, "--confetti-color": ["#7453a6", "#d7a565", "#315e51", "#f4d998", "#a98bd0"][index % 5] } as CSSProperties} />)}</div>}
      <div className="skills-topography" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="skills-panel-header"><span>Mapa de habilidades</span><small>Base → Cima · Menor a mayor presencia</small></div>
      <div className={`skills-expedition reveal-level-${revealedSkills}`}>
        <svg viewBox="0 0 700 470" aria-hidden="true">
          <defs><linearGradient id="skillMountain" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#52796d" /><stop offset="1" stopColor="#244e43" /></linearGradient></defs>
          <circle cx="565" cy="92" r="43" fill="#f0d38d" opacity=".82" />
          <path d="M4 430 118 300 160 360 345 124 500 300 565 210 758 430H4Z" fill="url(#skillMountain)" />
          <path d="m345 124 42 65-31-16-14 22-23-19-27 25 53-77Zm158 52 37 49-26-11-14 19-20-17-18 14 41-54Z" fill="#dfe9db" opacity=".78" />
          <path className="skill-map-trail-shadow" d="M95 440C106 431 119 423 130 424C149 426 157 378 175 364C193 350 203 311 220 304C241 295 246 253 265 244C286 234 291 194 305 184C323 171 334 136 345 124" />
          <g className="skill-trail-segments"><path pathLength="1" className={revealedSkills >= 1 ? "is-revealed" : ""} d="M95 440C106 431 119 423 130 424" /><path pathLength="1" className={revealedSkills >= 2 ? "is-revealed" : ""} d="M130 424C149 426 157 378 175 364" /><path pathLength="1" className={revealedSkills >= 3 ? "is-revealed" : ""} d="M175 364C193 350 203 311 220 304" /><path pathLength="1" className={revealedSkills >= 4 ? "is-revealed" : ""} d="M220 304C241 295 246 253 265 244" /><path pathLength="1" className={revealedSkills >= 5 ? "is-revealed" : ""} d="M265 244C286 234 291 194 305 184" /><path pathLength="1" className={revealedSkills >= 6 ? "is-revealed" : ""} d="M305 184C323 171 334 136 345 124" /></g>
          <g className="skill-contours" fill="none" stroke="#fff" opacity=".1"><path d="M18 411c88-52 154-34 215-3s128 36 221 3 165-27 228 5" /><path d="M10 444c93-51 165-36 230-3s135 37 225 5 156-28 221-3" /><path d="M38 378c77-44 136-28 191-1s118 32 200 3" /></g>
          <g className="summit-flag"><path d="M345 124V52" stroke="#f8f5eb" strokeWidth="4" strokeLinecap="round" /><path d="M347 53h58l-13 16 13 17h-58V53Z" fill="#a98bd0" /></g>
          <g className="start-marker" transform="translate(70 415)"><circle cx="25" cy="25" r="23" fill="#fffaf0" /><circle cx="25" cy="25" r="8" fill="#7453a6" /></g>
          {skills.map((skill, index) => { const isRevealed = index >= skills.length - revealedSkills; const isLongLabel = skill.label.length > 20; const cardHeight = isLongLabel ? 78 : 56; return <g className={`skill-svg-waypoint side-${skill.side} ${index === 0 ? "is-summit" : ""} ${isRevealed ? "is-revealed" : ""}`} aria-hidden={!isRevealed} key={skill.label}><line x1={skill.x} y1={skill.y} x2={skill.side === "left" ? skill.cardX + 170 : skill.cardX} y2={skill.cardY + (isLongLabel ? 34 : 27)} /><circle className="waypoint-halo" cx={skill.x} cy={skill.y} r="14" /><circle className="waypoint-core" cx={skill.x} cy={skill.y} r="6" /><foreignObject x={skill.cardX} y={skill.cardY} width="170" height={cardHeight} style={{ visibility: isRevealed ? "visible" : "hidden", opacity: isRevealed ? 1 : 0 }}><div className={`svg-skill-card ${isLongLabel ? "is-long" : ""}`}><small>{index === 0 ? "Cima del recorrido" : skill.stage}</small><strong>{skill.label}</strong><span>#{skill.rank}</span></div></foreignObject></g>; })}
        </svg>
        <div className={`skills-you-are-here ${revealedSkills > 0 ? "is-moving" : ""}`}><span /> {revealedSkills === 0 ? "Empieza aquí" : "Ascendiendo"}</div>
      </div>
      <div className="skills-legend"><span><i /> #1 es tu superhabilidad</span><span><i /> El resto construye el ascenso</span></div>
    </div>
  </section>;
}

function Atlas({ model }: { model: VocationalResultViewModel }) {
  const ranking = new Map(model.topAreas.map((area, index) => [area.area, index]));
  return <section className="route-map-section"><div className="map-title"><span className="overline">Atlas de posibilidades</span><h2>Doce territorios.<br />Algunos brillan más.</h2></div><div className="career-map"><svg viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid meet" aria-label="Mapa de los territorios profesionales"><g className="atlas-routes">{(Object.keys(VOCATIONAL_AREAS) as VocationalArea[]).map((area, index) => { const type = atlasAreaType(area, model); return <line className={`atlas-line ${type} atlas-index-${index}`} x1="500" y1="310" x2={ATLAS_POSITIONS[index][0]} y2={ATLAS_POSITIONS[index][1]} key={area} />; })}</g>{(Object.keys(VOCATIONAL_AREAS) as VocationalArea[]).map((area, index) => { const data = VOCATIONAL_AREAS[area]; const rank = ranking.get(area); const type = atlasAreaType(area, model); return <foreignObject className={`atlas-object ${type} atlas-index-${index}`} x={ATLAS_POSITIONS[index][0] - 76} y={ATLAS_POSITIONS[index][1] - 24} width="152" height="48" key={area}><div className={`atlas-node ${type}`}>{shortAreaName(data.name)}{rank !== undefined && <span>#{rank + 1}</span>}</div></foreignObject>; })}<g className="atlas-center" transform="translate(445 255)"><circle cx="55" cy="55" r="54" /><circle cx="55" cy="55" r="37" /><path d="m48 56 6 6 14-17" /><text x="55" y="128" textAnchor="middle">TU MAPA</text></g></svg></div><div className="atlas-legend"><span><i /> Conexión principal</span><span><i /> Territorio cercano</span><span><i /> Posibilidad por explorar</span><span><i /> Más distante hoy</span></div></section>;
}

function ResultContent({ model, assessmentId }: { model: VocationalResultViewModel; assessmentId?: string }) {
  const navigate = useNavigate();
  const [selectedArea, setSelectedArea] = useState<ResultArea | null>(null);
  const [surpriseRevealed, setSurpriseRevealed] = useState(false);
  useEffect(() => { if (shouldShowFeedback("ADAPTIVE_ASSESSMENT", assessmentId)) { markFeedbackPromptShown("ADAPTIVE_ASSESSMENT", assessmentId); window.dispatchEvent(new CustomEvent("app:feedback-invitation", { detail: { context: "ADAPTIVE_ASSESSMENT", assessmentId } })); } }, [assessmentId]);
  const surprise = model.surprise?.area;
  const explorationTraits = model.combination.traits.length ? model.combination.traits : [shortAreaName(model.primaryArea.name)];
  const mainTrait = explorationTraits[0] ?? "Explorador";
  return <main className="visual-results-page"><ResultsHero model={model} /><section className="journey-result"><div className="journey-result-heading"><span className="overline">Cómo se trazó tu rumbo</span><h2>Cinco paradas.<br />Un mapa más claro.</h2></div><JourneyRoute model={model} /></section><FoundRoutes model={model} onSelect={setSelectedArea} />{selectedArea && <div className="results-selected-area"><strong>{selectedArea.name}</strong><span>{selectedArea.summary}</span><button type="button" onClick={() => setSelectedArea(null)}>Cerrar</button></div>}<section className={`surprise-path ${surpriseRevealed ? "is-revealed" : ""}`}><div className="surprise-illustration"><svg viewBox="0 0 620 390" aria-hidden="true"><path d="M0 251 118 127l73 77 95-151 113 157 78-101 143 143v138H0V251Z" fill="#819c90" /><path d="M0 307 110 223l83 66 92-87 95 91 87-71 153 101v67H0V307Z" fill="#315e51" /><path d="M0 344c102-49 185-17 257-40 94-30 182-1 363 42v44H0v-46Z" fill="#dfe3c7" /><path className="hidden-trail" d="M221 390c-7-49 54-51 66-91 10-32-25-47 7-78 22-21 58-15 77-44" fill="none" stroke="#e9bd70" strokeWidth="19" strokeLinecap="round" /><g className="surprise-beacon" transform="translate(348 149)"><circle cx="23" cy="23" r="22" fill="#fffaf0" /><path d="M23 10v26M10 23h26" stroke="#a5734e" strokeWidth="4" strokeLinecap="round" /></g><g className="surprise-fog" fill="#fff" opacity=".72"><path d="M72 182c22-34 69-31 85 5 34-13 62 6 66 35H30c5-27 18-40 42-40Z" /><path d="M354 205c19-30 60-27 74 4 29-11 54 5 58 30H318c4-23 15-34 36-34Z" /></g></svg></div><div className="surprise-copy"><span className="overline">Un desvío interesante</span><h2>{surpriseRevealed ? "Apareció un camino inesperado." : "Hay un sendero entre la neblina."}</h2>{surprise ? (surpriseRevealed ? <div className="surprise-result"><span>Ruta sorpresa</span><strong>{surprise.name}</strong><small>{surprise.traits.slice(0, 3).join(" · ") || surprise.affinityLabel}</small></div> : <button type="button" onClick={() => setSurpriseRevealed(true)}>Descubrir sendero <ArrowRight size={18} /></button>) : (surpriseRevealed ? <p>Completa más exploraciones para descubrir una nueva posibilidad.</p> : <button type="button" onClick={() => setSurpriseRevealed(true)}>Descubrir sendero <ArrowRight size={18} /></button>)}</div></section><DiscoveryCompass model={model} /><SuperSkills model={model} /><section className="explorer-profile"><div className="profile-visual"><div className="profile-orbit orbit-one" /><div className="profile-orbit orbit-two" /><div className="profile-area-symbol" aria-hidden="true"><RouteAreaIcon area={model.primaryArea} /></div><svg viewBox="0 0 310 390" aria-hidden="true"><path d="M20 330c62-37 103-25 140-42 43-20 86-5 130 22v80H20v-60Z" fill="#dfe3c7" /><path d="M72 309c36-40 83-41 115-11 25 23 45 16 73-4" fill="none" stroke="#e5b76d" strokeWidth="18" strokeLinecap="round" /><g transform="translate(124 175)" stroke="#173f37" strokeWidth="8" strokeLinecap="round"><path d="M12 41C-3 48-6 73 3 95l15-7V48l-6-7Z" fill="#7453a6" stroke="none" /><circle cx="30" cy="19" r="14" fill="#d7a565" stroke="none" /><path d="M30 37v58m0-33L5 81m25-19 26 18M30 95 8 128m22-33 24 33" /><path d="M18 49c9 0 13 7 13 18" fill="none" stroke="#7453a6" strokeWidth="5" /></g><path d="M155 35 178 137l102 23-102 23-23 102-23-102-102-23 102-23 23-102Z" fill="none" stroke="#7453a6" strokeWidth="2" opacity=".25" /></svg></div><div className="profile-story"><span className="overline">Tu forma de explorar</span><h2>El<br /><em>{PROFILE_IDENTITIES[model.primaryArea.area]}</em></h2><blockquote>“{model.combination.sentence}”</blockquote><div className="profile-traits" aria-label="Rasgos principales de tu forma de explorar">{explorationTraits.map(trait => <span key={trait}>{trait}</span>)}</div></div></section><Atlas model={model} /><section className="result-finale"><div className="finale-sign"><span>Explorar</span><span>Comparar</span><span>Decidir</span><i /></div><div className="finale-copy"><span className="overline">Esto no es un destino</span><h2>Tu resultado<br />no decide por ti.</h2><p>Es una brújula para seguir explorando.</p><div className="finale-actions"><Button onClick={() => navigate("/dashboard")} className="results-primary-button">Ir a mi espacio <ArrowRight size={16} /></Button><Button onClick={() => navigate("/feedback")} variant="ghost" className="results-secondary-button"><MessageCircle size={17} /> Compartir mi experiencia</Button></div></div></section></main>;
}

export function Results() {
  const navigate = useNavigate();
  const [model, setModel] = useState<VocationalResultViewModel | null>(null);
  const [assessmentId, setAssessmentId] = useState<string | undefined>();
  const [hasInProgressAssessment, setHasInProgressAssessment] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => { const load = async () => { try { const sessionResults = sessionStorage.getItem("vocationalResults"); const sessionProfile = sessionStorage.getItem("vocationalProfile"); if (sessionResults && sessionProfile) { setModel(buildVocationalResultViewModel(JSON.parse(sessionProfile) as ProfileState, JSON.parse(sessionResults) as VocationalResult[])); return; } const assessments = await getMyAssessments(); const paused = assessments.find(item => item.status.toUpperCase() === "IN_PROGRESS"); setHasInProgressAssessment(Boolean(paused)); const stored = getStoredLastAssessment(); const latest = stored ?? assessments.find(item => item.status.toUpperCase() === "COMPLETED") ?? null; if (!latest) return; setAssessmentId(latest.id); const remote = latest.vocationalResults && latest.vocationalProfile ? { results: latest.vocationalResults, profile: latest.vocationalProfile } : await getVocationalResults(latest.id); if (remote.profile && remote.results) setModel(buildVocationalResultViewModel(remote.profile, remote.results)); } catch { setError("No pudimos cargar tu mapa vocacional."); } finally { setLoading(false); } }; void load(); }, []);
  const startOrResumeAssessment = () => navigate(hasInProgressAssessment ? "/questionnaire" : "/onboarding");
  return <div className="results-shell"><AppShellHeader active="results" />{loading ? <div className="results-state">Preparando tu mapa vocacional...</div> : error ? <div className="results-state results-error">{error}</div> : model ? <ResultContent model={model} assessmentId={assessmentId} /> : <div className="results-state"><MapPin size={42} /><h1>Todavía no hay un mapa guardado</h1><p>{hasInProgressAssessment ? "Tienes una evaluación en pausa. Puedes continuar desde la última pregunta respondida." : "Completa una evaluación para descubrir tus áreas vocacionales."}</p><Button onClick={startOrResumeAssessment} className="results-primary-button">{hasInProgressAssessment ? "Retomar evaluación" : "Empezar evaluación"} <ArrowRight size={16} /></Button></div>}</div>;
}
