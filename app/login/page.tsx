"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authService } from "@/lib/auth/authService";

type AuthMode = "login" | "register";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Shared fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Register only
  const [name, setName] = useState("");

  useEffect(() => {
    if (authService.isAuthenticated()) {
      router.replace("/platform/dashboard");
    }
  }, [router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  setError(null);
  setLoading(true);

  try {
    if (mode === "login") {
      await authService.login({ email, password });
    } else {
      await authService.register({ name, email, password });
    }

    const redirect = new URLSearchParams(window.location.search).get(
      "redirect"
    );

    // Si existe un redirect válido, respetarlo
    if (redirect && redirect.startsWith("/platform")) {
      router.push(
        redirect === "/platform" || redirect === "/platform/"
          ? "/platform/dashboard"
          : redirect
      );
      return;
    }

    // Registro nuevo → onboarding del test principal
    if (mode === "register") {
      router.push("/platform/onboarding");
      return;
    }

    // Usuario que inicia sesión → dashboard
    router.push("/platform/dashboard");
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Error desconocido";
    setError(message);
  } finally {
    setLoading(false);
  }
}

  return (
    <main className="min-h-screen bg-background text-on-background flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md rounded-3xl border border-primary/20 bg-surface-container p-8 shadow-2xl shadow-primary/10">
        <h1 className="text-3xl font-headline font-bold text-white mb-2">
          {mode === "login" ? "Iniciar sesion" : "Registrarse"}
        </h1>
        <p className="text-on-surface-variant mb-8">
          {mode === "login"
            ? "Accede a tu cuenta y continúa con tu evaluación vocacional."
            : "Crea una cuenta para comenzar tu evaluación vocacional."}
        </p>

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          {mode === "register" && (
            <label className="block">
              <span className="mb-2 block text-sm text-on-surface-variant">
                Nombre completo
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Juan Pérez"
                className="w-full rounded-xl border border-outline-variant bg-surface-container-high px-4 py-3 text-white placeholder:text-on-surface-variant/70 outline-none focus:border-primary disabled:opacity-50"
                disabled={loading}
              />
            </label>
          )}

          <label className="block">
            <span className="mb-2 block text-sm text-on-surface-variant">
              Correo
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              className="w-full rounded-xl border border-outline-variant bg-surface-container-high px-4 py-3 text-white placeholder:text-on-surface-variant/70 outline-none focus:border-primary disabled:opacity-50"
              disabled={loading}
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm text-on-surface-variant">
              Contraseña
            </span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 8 caracteres"
              className="w-full rounded-xl border border-outline-variant bg-surface-container-high px-4 py-3 text-white placeholder:text-on-surface-variant/70 outline-none focus:border-primary disabled:opacity-50"
              disabled={loading}
              minLength={mode === "register" ? 8 : 1}
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-xl bg-gradient-to-r from-primary to-primary-container px-4 py-3 font-semibold text-on-primary-container hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
          >
            {loading ? "Procesando..." : mode === "login" ? "Entrar" : "Crear cuenta"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-on-surface-variant">
            {mode === "login"
              ? "¿No tienes cuenta? "
              : "¿Ya tienes cuenta? "}
            <button
              type="button"
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError(null);
              }}
              className="text-primary underline hover:opacity-80"
            >
              {mode === "login" ? "Registrarse" : "Iniciar sesión"}
            </button>
          </p>
        </div>

        <p className="mt-6 text-sm text-on-surface-variant text-center">
          Volver al inicio: {" "}
          <Link href="/" className="text-primary underline">
            Landing principal
          </Link>
        </p>
      </div>
    </main>
  );
}
