"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/lib/auth/authService";
import { getCurrentUser } from "@/lib/auth/authApi";
import { clearSession } from "@/lib/auth/sessionAuth";

type IconName = "arrow" | "compass" | "route" | "check";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths = {
    arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
    compass: <><circle cx="12" cy="12" r="9" /><path d="m15.7 8.3-2.1 5.3-5.3 2.1 2.1-5.3 5.3-2.1Z" /></>,
    route: <><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h2a3 3 0 0 0 3-3v-6a3 3 0 0 1 3-3" /></>,
    check: <path d="m5 12 4 4L19 6" />,
  };
  return <svg aria-hidden="true" fill="none" height={size} viewBox="0 0 24 24" width={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">{paths[name]}</svg>;
}

function Brand({ light = false }: { light?: boolean }) {
  return <button className={`brand ${light ? "brand-light" : ""}`} onClick={() => window.location.reload()} type="button" aria-label="Volver al inicio">
    <span className="brand-mark"><svg viewBox="0 0 34 34" aria-hidden="true"><path d="M4.5 25.5 11.7 14l4.1 5.4 4.1-7L29.5 25.5h-25Z" fill="currentColor" opacity=".18" /><path d="m17 5.5 2.8 8.8L17 20l-2.8-5.7L17 5.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><circle cx="17" cy="14.3" r="1.8" fill="currentColor" /><path d="M8 27c2.8-3.7 5.4-2.6 7.2-5.5 1-1.6 1.4-3.1 1.8-4.8.5 2.5 1.1 4.2 2.7 5.5 1.7 1.4 3.8 1.7 6.3 4.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></span>
    <span><strong>Brújula</strong><small>Orientación universitaria</small></span>
  </button>;
}

function MountainScene() {
  return <div className="mountain-scene" aria-label="Un sendero se dirige hacia un horizonte de montaña">
    <svg viewBox="0 0 760 680" role="img">
      <defs><linearGradient id="landing-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9e4df" /><stop offset="1" stopColor="#edf0d9" /></linearGradient><linearGradient id="landing-far-mountain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#879f96" /><stop offset="1" stopColor="#57766b" /></linearGradient><linearGradient id="landing-front-mountain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#41685d" /><stop offset="1" stopColor="#1f493e" /></linearGradient><filter id="landing-shadow"><feDropShadow dx="0" dy="8" stdDeviation="10" floodOpacity=".15" /></filter></defs>
      <rect width="760" height="680" rx="32" fill="url(#landing-sky)" /><circle cx="567" cy="121" r="53" fill="#f8dfa1" opacity=".9" />
      <g className="cloud" fill="#fff" opacity=".55"><path d="M90 130c18-29 56-28 72 0 29-12 52 2 57 27H60c3-21 13-29 30-27Z" /><path d="M510 215c13-23 43-21 54 1 22-10 41 1 44 21H488c2-16 9-23 22-22Z" /></g>
      <path d="M0 351 122 216l52 59 91-126 116 155 91-113 105 115 61-71 122 137v91H0V351Z" fill="#afc0ad" /><path d="m265 149 43 58-31-16-15 21-22-17-25 22 50-68Zm207 42 38 42-27-9-15 19-23-19-16 13 43-46Z" fill="#e8ebdc" />
      <path d="M0 414 132 302l70 58 89-100 93 97 68-47 106 92 79-78 123 103v98H0V414Z" fill="url(#landing-far-mountain)" /><path d="M0 480 119 373l85 90 88-69 96 84 84-75 94 57 95-95 99 94v221H0V480Z" fill="url(#landing-front-mountain)" /><path d="M0 490c134-51 211 13 307-9 105-24 146-9 217 6 67 15 128-18 236-10v203H0V490Z" fill="#dfe3c7" />
      <path className="hero-path" d="M575 680C507 612 381 644 353 585c-25-52 79-51 65-100-6-22-42-37-48-71" fill="none" stroke="#d7a565" strokeWidth="70" strokeLinecap="round" /><path d="M575 680C507 612 381 644 353 585c-25-52 79-51 65-100-6-22-42-37-48-71" fill="none" stroke="#f0cf96" strokeWidth="45" strokeLinecap="round" />
      <g fill="#173f37"><g><rect x="92" y="477" width="8" height="34" rx="2" /><path d="m74 486 22-58 22 58H74Z" /><path d="m78 466 18-48 18 48H78Z" /></g><g><rect x="668" y="481" width="8" height="36" rx="2" /><path d="m648 490 24-65 24 65h-48Z" /><path d="m654 466 18-48 18 48h-36Z" /></g><g opacity=".85"><rect x="717" y="516" width="6" height="27" rx="2" /><path d="m704 524 16-43 17 43h-33Z" /><path d="m708 507 12-33 13 33h-25Z" /></g></g>
      <g className="destination" transform="translate(349 373)" filter="url(#landing-shadow)"><circle cx="20" cy="20" r="19" fill="#fff" /><circle cx="20" cy="20" r="8" fill="#7453a6" /><circle cx="20" cy="20" r="15" fill="none" stroke="#7453a6" strokeWidth="2" /></g>
      <g transform="translate(234 510)" filter="url(#landing-shadow)"><path d="M58 42v48" stroke="#78563c" strokeWidth="9" strokeLinecap="round" /><path d="M55 3H15L2 23l13 20h40c4 0 7-3 7-7V10c0-4-3-7-7-7Z" fill="#fffaf0" stroke="#d8cfbc" /><path d="M61 12h39l14 15-14 15H61c-4 0-7-3-7-7V19c0-4 3-7 7-7Z" fill="#fffaf0" stroke="#d8cfbc" /><path d="M45 23H17m0 0 9-8m-9 8 9 8M70 27h29m0 0-9-8m9 8-9 8" fill="none" stroke="#7453a6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></g>
      <g className="map-lines" fill="none" stroke="#fff" strokeWidth="1.4" opacity=".24"><path d="M47 553c65-52 99-44 138-10s74 31 112 7" /><path d="M18 577c78-51 117-46 159-8s81 44 133 2" /><path d="M529 545c57-44 115-43 185-7" /><path d="M510 568c63-46 139-49 216-8" /></g>
    </svg><div className="scene-note"><span><Icon name="route" size={16} /></span><div><small>Tu recorrido</small><strong>Empieza aquí</strong></div></div>
  </div>;
}

function JourneyNav() {
  const labels = ["Partida", "Exploración", "Contraste", "Confirmación", "Claridad"];
  const navRef = useRef<HTMLDivElement | null>(null);
  const sequenceRef = useRef<HTMLDivElement | null>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    const sequence = sequenceRef.current;
    if (!nav || !sequence) return;

    const measure = () => setIsOverflowing(sequence.scrollWidth > nav.clientWidth + 1);
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    observer.observe(sequence);
    measure();
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const sequence = (copy = false) => <div className="journey-sequence" ref={copy ? undefined : sequenceRef} aria-hidden={copy}>{<div className="journey-line" />}{labels.map((label, index) => <div className="journey-stop" key={`${copy ? "copy-" : ""}${label}`}><span>{index + 1}</span><small>{label}</small></div>)}</div>;
  return <div ref={navRef} className={`journey-nav ${isOverflowing ? "is-overflowing" : ""}`} aria-label="Progreso del recorrido"><div className="journey-track">{sequence()} {isOverflowing && sequence(true)}</div></div>;
}

export default function Home() {
  const router = useRouter();
  const [hasSession, setHasSession] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const validateSession = async () => {
      const token = authService.getToken();
      if (!token) return;
      const user = await getCurrentUser(token);
      if (cancelled) return;
      if (user !== null) setHasSession(true);
      else clearSession();
    };
    void validateSession();
    return () => { cancelled = true; };
  }, []);

  const startJourney = () => router.push(authService.isAuthenticated() ? "/platform/dashboard" : "/login/register");
  const onLogin = () => router.push("/login");
  const onRegister = () => router.push("/login/register");

  return <main className="reference-landing">
    <nav className="topbar"><Brand /><div className="auth-nav-actions">{hasSession ? <button type="button" className="landing-map-entry" onClick={startJourney}>Ingresar a mi mapa <Icon name="arrow" size={16} /></button> : <><button type="button" onClick={onLogin}>Iniciar sesión</button><button type="button" onClick={onRegister}>Crear cuenta</button></>}</div></nav>
    <section className="hero"><div className="hero-copy"><div className="kicker"><span><Icon name="compass" size={16} /></span>Una brújula para tu futuro</div><h1>Encuentra tu<br /><em>camino profesional.</em></h1><p>Explora tus intereses, descubre tus fortalezas y conoce los caminos que podrían conectar contigo.</p><div className="hero-actions"><button className="primary-button" onClick={startJourney}>Comenzar exploración <Icon name="arrow" /></button><a className="text-button" href="#recorrido">¿Cómo funciona? <span>↓</span></a></div><div className="reassurance"><span><Icon name="check" size={15} />5–7 minutos</span><span><Icon name="check" size={15} />Sin respuestas correctas o incorrectas</span></div></div><MountainScene /></section>
    <section className="route-section" id="recorrido"><div className="section-heading"><div><span className="overline">Tu mapa de exploración</span><h2>No es un test.<br />Es un recorrido.</h2></div><p>Cada etapa suma una nueva referencia a tu mapa. Al final no encontrarás una única respuesta, sino mejores preguntas y caminos para seguir explorando.</p></div><JourneyNav /><div className="principles" id="principios"><article><span>01</span><h3>Parte de ti</h3><p>Exploramos lo que disfrutas, cómo resuelves y dónde te sientes mejor.</p></article><article><span>02</span><h3>Elige sin presión</h3><p>Cada bifurcación revela preferencias. Ningún camino es correcto o incorrecto.</p></article><article><span>03</span><h3>Abre posibilidades</h3><p>Tu perfil orienta nuevas exploraciones; nunca limita tu destino.</p></article></div></section>
    <footer><Brand light /><p>Una experiencia de orientación vocacional de Ingeniería de Sistemas.</p><button onClick={startJourney}>Dar el primer paso <Icon name="arrow" size={17} /></button></footer>
  </main>;
}
