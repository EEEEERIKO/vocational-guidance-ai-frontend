"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { AuthBrand, AuthLandscape } from "@/components/auth/AuthVisual";
import { requestPasswordReset } from "@/lib/auth/authApi";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      setSentMessage(await requestPasswordReset(email));
    } catch (err) {
      setError(err instanceof Error ? err.message : "No pudimos enviar el enlace. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-screen">
      <nav className="auth-topbar"><AuthBrand /><Link className="auth-back-home" href="/">Volver al inicio</Link></nav>
      <div className="auth-layout">
        <AuthLandscape mode="login" />
        <section className="auth-form-panel">
          <div className="auth-form-copy"><span className="overline">Recupera tu acceso</span><h1>Olvidé mi<br /><em>contraseña.</em></h1><p>Escribe el correo con el que te registraste y te enviaremos un enlace para elegir una contraseña nueva.</p></div>
          {error && <div className="auth-message auth-message-error" role="alert">{error}</div>}
          {sentMessage ? (
            <div className="auth-message auth-message-success" role="status">{sentMessage} El enlace vence en 30 minutos.</div>
          ) : (
            <form className="auth-form" onSubmit={handleSubmit}>
              <label><span>Correo electrónico</span><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nombre@universidad.edu" maxLength={254} required disabled={loading} /></label>
              <button className="auth-submit" type="submit" disabled={loading}>{loading ? "Enviando..." : "Enviar enlace"}<span aria-hidden="true">→</span></button>
            </form>
          )}
          <div className="auth-switch"><span>¿Ya la recordaste?</span><Link href="/login">Iniciar sesión</Link></div>
        </section>
      </div>
    </main>
  );
}
