"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { isAuthenticated, setSession } from "@/lib/auth/sessionAuth";
import { loginWithBackend } from "@/lib/auth/authApi";
import { getGoogleAuthUrl } from "@/lib/google-oauth";

function GoogleLogo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5">
      <path fill="#EA4335" d="M24 9.5c3.2 0 6.1 1.1 8.4 3.2l6.3-6.3C34.8 2.5 29.9 0 24 0 14.6 0 6.5 5.4 2.5 13.2l7.4 5.7C11.8 12 17.4 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.5-.1-2.6-.4-3.8H24v7.2h12.6c-.3 2-1.6 5-4.5 7l7 5.4c4.1-3.8 6.4-9.4 6.4-15.8z" />
      <path fill="#FBBC05" d="M9.9 28.9c-.5-1.5-.8-3.1-.8-4.9s.3-3.4.8-4.9l-7.4-5.7C.9 16.5 0 20.1 0 24s.9 7.5 2.5 10.6l7.4-5.7z" />
      <path fill="#34A853" d="M24 48c6.1 0 11.2-2 15-5.5l-7-5.4c-2 1.4-4.6 2.4-8 2.4-6.6 0-12.2-4.5-14.2-10.6l-7.4 5.7C6.5 42.6 14.6 48 24 48z" />
      <path fill="none" d="M0 0h48v48H0z" />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [generalError, setGeneralError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace("/platform");
    }
  }, [router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setGeneralError("");

    try {
      setIsLoading(true);
      const session = await loginWithBackend({ email, password });
      setSession(session);

      const redirect = new URLSearchParams(window.location.search).get("redirect");
      if (redirect && redirect.startsWith("/platform")) {
        router.replace(redirect);
        return;
      }

      router.replace("/platform");
    } catch (error) {
      setGeneralError(error instanceof Error ? error.message : "No se pudo iniciar sesión");
    } finally {
      setIsLoading(false);
    }
  }

  function handleGoogleLogin() {
    try {
      const googleAuthUrl = getGoogleAuthUrl();
      window.location.href = googleAuthUrl;
    } catch (error) {
      setGeneralError(
        error instanceof Error ? error.message : "Error al iniciar sesión con Google"
      );
    }
  }

  return (
    <main className="min-h-screen bg-background text-on-background flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md rounded-3xl border border-primary/20 bg-surface-container p-8 shadow-2xl shadow-primary/10">
        <h1 className="text-3xl font-headline font-bold text-white mb-2">Iniciar sesion</h1>
        <p className="text-on-surface-variant mb-6">Bienvenido OrientaAI, ingresa tus datos para continuar</p>

        {generalError && (
          <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {generalError}
          </div>
        )}

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="mb-4 flex w-full items-center justify-center gap-3 rounded-xl border border-outline-variant bg-surface-container-high px-4 py-3 font-semibold text-white transition-colors hover:border-primary hover:bg-primary/10"
        >
          <GoogleLogo />
          Continuar con Google
        </button>

        <div className="mb-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-outline-variant" />
          <span className="text-xs uppercase tracking-[0.2em] text-on-surface-variant">o</span>
          <div className="h-px flex-1 bg-outline-variant" />
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-2 block text-sm text-on-surface-variant">Correo</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="demo@orienta.ai"
              className="w-full rounded-xl border border-outline-variant bg-surface-container-high px-4 py-3 text-white placeholder:text-on-surface-variant/70 outline-none focus:border-primary"
              disabled={isLoading}
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm text-on-surface-variant">Contrasena</span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="123456"
              className="w-full rounded-xl border border-outline-variant bg-surface-container-high px-4 py-3 text-white placeholder:text-on-surface-variant/70 outline-none focus:border-primary"
              disabled={isLoading}
            />
          </label>

          <button
            type="submit"
            disabled={isLoading}
            className="mt-2 w-full rounded-xl bg-gradient-to-r from-primary to-primary-container px-4 py-3 font-semibold text-on-primary-container hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Ingresando..." : "Entrar"}
          </button>
        </form>

        <Link
          href="/login/register"
          className="mt-3 flex w-full items-center justify-center rounded-xl border border-primary/30 px-4 py-3 font-semibold text-primary transition-colors hover:bg-primary/10"
        >
          Crear cuenta
        </Link>

        <p className="mt-6 text-center text-sm text-on-surface-variant">
          ¿No quieres iniciar sesión? Puedes explorar la plataforma sin cuenta desde el{" "}
          <Link href="/" className="text-primary underline"> inicio </Link>
        </p>
      </div>
    </main>
  );
}
