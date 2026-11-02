"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthBrand, AuthLandscape } from "@/components/auth/AuthVisual";
import { authService } from "@/lib/auth/authService";
import { withBasePath } from "@/lib/basePath";

type AuthMode = "login" | "register";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (authService.isAuthenticated()) router.replace("/platform/dashboard");
  }, [router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (mode === "login") await authService.login({ email, password, remember: rememberMe });
      else {
        if (password !== confirmPassword) {
          setError("Las contraseñas no coinciden.");
          setLoading(false);
          return;
        }
        if (!termsAccepted) {
          setError("Debes aceptar los términos y condiciones para crear tu cuenta.");
          setLoading(false);
          return;
        }
        await authService.register({ name, email, password, termsAccepted });
      }

      const redirect = new URLSearchParams(window.location.search).get("redirect");
      const destination = redirect?.startsWith("/platform")
        ? redirect === "/platform" || redirect === "/platform/"
          ? "/platform/dashboard"
          : redirect
        : mode === "register"
          ? "/platform/onboarding"
          : "/platform/dashboard";

      // Fuerza una navegación real después de autenticar para que producción
      // no conserve una ruta 404 del router cliente/caché anterior.
      window.location.replace(withBasePath(destination));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  }

  const isLogin = mode === "login";
  return (
    <main className="auth-screen">
      <nav className="auth-topbar"><AuthBrand /><Link className="auth-back-home" href="/">Volver al inicio</Link></nav>
      <div className="auth-layout">
        <AuthLandscape mode={mode} />
        <section className="auth-form-panel">
          <div className="auth-form-copy"><span className="overline">{isLogin ? "Bienvenido de nuevo" : "Tu punto de partida"}</span><h1>{isLogin ? <>Continúa tu<br /><em>recorrido.</em></> : <>Crea tu<br /><em>propio camino.</em></>}</h1><p>{isLogin ? "Entra para retomar tus exploraciones y consultar tu mapa vocacional." : "Guarda tus exploraciones y descubre cómo evoluciona tu mapa con el tiempo."}</p></div>
          {error && <div className="auth-message auth-message-error" role="alert">{error}</div>}
          <form className="auth-form" onSubmit={handleSubmit}>
            {!isLogin && <label><span>Nombre</span><input type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="¿Cómo quieres que te llamemos?" required disabled={loading} /></label>}
            <label><span>Correo electrónico</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nombre@universidad.edu" required disabled={loading} /></label>
            <label><span>Contraseña</span><div className="auth-password-field"><input type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Mínimo 8 caracteres" minLength={isLogin ? 1 : 8} required disabled={loading} /><button className="auth-password-toggle" type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"} aria-pressed={showPassword}>{showPassword ? "Ocultar" : "Mostrar"}</button></div></label>
            {!isLogin && <label><span>Repetir contraseña</span><input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Repite tu contraseña" minLength={8} required disabled={loading} /></label>}
            {!isLogin && <label className="auth-terms-field"><input type="checkbox" checked={termsAccepted} onChange={(event) => setTermsAccepted(event.target.checked)} disabled={loading} /> <span>Acepto los <Link href="/terms">términos y condiciones</Link> y el uso protegido de mis datos para el funcionamiento y fines investigativos de la plataforma.</span></label>}
            {isLogin && <div className="auth-form-options"><label><input type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} /> <span>Recordarme</span></label><button type="button" onClick={() => router.push("/login/forgot-password")}>Olvidé mi contraseña</button></div>}
            <button className="auth-submit" type="submit" disabled={loading}>{loading ? "Procesando..." : isLogin ? "Entrar a mi mapa" : "Crear mi punto de partida"}<span aria-hidden="true">→</span></button>
          </form>
          <div className="auth-switch"><span>{isLogin ? "¿Aún no tienes una cuenta?" : "¿Ya comenzaste tu recorrido?"}</span><button type="button" onClick={() => { setMode(isLogin ? "register" : "login"); setTermsAccepted(false); setError(null); }}>{isLogin ? "Crear cuenta" : "Iniciar sesión"}</button></div>
        </section>
      </div>
    </main>
  );
}
