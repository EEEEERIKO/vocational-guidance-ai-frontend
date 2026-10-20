"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { AuthBrand, AuthLandscape } from "@/components/auth/AuthVisual";
import { resetPasswordWithToken } from "@/lib/auth/authApi";

export default function ResetPasswordPage() {
  // El token llega en el enlace del correo: /login/reset-password?token=...
  const [token, setToken] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);

  useEffect(() => {
    // Se lee en el navegador (como en /login) para no depender de useSearchParams.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setToken(new URLSearchParams(window.location.search).get("token") ?? "");
    // Se quita de la barra de direcciones para que no quede en el historial
    // ni se copie por error al compartir la URL.
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    setLoading(true);
    try {
      setDoneMessage(await resetPasswordWithToken(token ?? "", password));
    } catch (err) {
      setError(err instanceof Error ? err.message : "No pudimos actualizar la contraseña. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  }

  const missingToken = token === "";

  return (
    <main className="auth-screen">
      <nav className="auth-topbar"><AuthBrand /><Link className="auth-back-home" href="/">Volver al inicio</Link></nav>
      <div className="auth-layout">
        <AuthLandscape mode="login" />
        <section className="auth-form-panel">
          <div className="auth-form-copy"><span className="overline">Recupera tu acceso</span><h1>Elige una<br /><em>nueva contraseña.</em></h1><p>Usa al menos 8 caracteres. Después podrás entrar con ella a tu mapa vocacional.</p></div>
          {error && <div className="auth-message auth-message-error" role="alert">{error}</div>}
          {doneMessage ? (
            <>
              <div className="auth-message auth-message-success" role="status">{doneMessage}</div>
              <div className="auth-switch"><Link href="/login">Ir a iniciar sesión</Link></div>
            </>
          ) : missingToken ? (
            <>
              <div className="auth-message auth-message-error" role="alert">Este enlace no es válido. Pide uno nuevo para restablecer tu contraseña.</div>
              <div className="auth-switch"><Link href="/login/forgot-password">Pedir un enlace nuevo</Link></div>
            </>
          ) : (
            <>
              <form className="auth-form" onSubmit={handleSubmit}>
                <label><span>Nueva contraseña</span><div className="auth-password-field"><input type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Mínimo 8 caracteres" minLength={8} maxLength={128} required disabled={loading || token === null} /><button className="auth-password-toggle" type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"} aria-pressed={showPassword}>{showPassword ? "Ocultar" : "Mostrar"}</button></div></label>
                <label><span>Repetir contraseña</span><input type={showPassword ? "text" : "password"} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Repite tu contraseña" minLength={8} maxLength={128} required disabled={loading || token === null} /></label>
                <button className="auth-submit" type="submit" disabled={loading || token === null}>{loading ? "Guardando..." : "Guardar contraseña"}<span aria-hidden="true">→</span></button>
              </form>
              <div className="auth-switch"><span>¿El enlace venció?</span><Link href="/login/forgot-password">Pedir uno nuevo</Link></div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
