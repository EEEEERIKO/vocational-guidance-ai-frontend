"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { login, isAuthenticated } from "@/lib/auth/fakeAuth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace("/platform");
    }
  }, [router]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    login();

    const redirect = new URLSearchParams(window.location.search).get("redirect");
    if (redirect && redirect.startsWith("/platform")) {
      router.push(redirect);
      return;
    }

    router.push("/platform");
  }

  return (
    <main className="min-h-screen bg-background text-on-background flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md rounded-3xl border border-primary/20 bg-surface-container p-8 shadow-2xl shadow-primary/10">
        <h1 className="text-3xl font-headline font-bold text-white mb-2">Iniciar sesion</h1>
        <p className="text-on-surface-variant mb-8">Login simple de prueba para entrar a la plataforma integrada.</p>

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
            />
          </label>

          <button
            type="submit"
            className="mt-2 w-full rounded-xl bg-gradient-to-r from-primary to-primary-container px-4 py-3 font-semibold text-on-primary-container hover:opacity-95"
          >
            Entrar
          </button>
        </form>

        <p className="mt-6 text-sm text-on-surface-variant">
          Esta autenticacion es quemada para demo. Volver al inicio: {" "}
          <Link href="/" className="text-primary underline">Landing principal</Link>
        </p>
      </div>
    </main>
  );
}
