"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAuthCodeFromUrl, getErrorFromUrl } from "@/lib/google-oauth";
import { Loader2 } from "lucide-react";

export default function GoogleCallbackPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(true);

  useEffect(() => {
    const processGoogleCallback = async () => {
      try {
        // Verificar si hay un error de Google
        const googleError = getErrorFromUrl();
        if (googleError) {
          setError(`Error de Google: ${googleError}`);
          setIsProcessing(false);
          return;
        }

        // Obtener el código de autorización
        const authCode = getAuthCodeFromUrl();
        if (!authCode) {
          setError("No se recibió código de autorización.");
          setIsProcessing(false);
          return;
        }

        // Aquí iría la lógica para enviar el código al backend
        // Por ahora solo lo guardamos y redirigimos
        // TODO: Implementar en el backend un endpoint POST /api/auth/google/callback
        // que intercambie el código por un token JWT

        // Guardar código temporalmente (el backend lo procesará)
        sessionStorage.setItem("google_auth_code", authCode);

        // Redirigir a la plataforma
        router.push("/platform/dashboard");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al procesar la autenticación de Google");
        setIsProcessing(false);
      }
    };

    processGoogleCallback();
  }, [router]);

  return (
    <main className="min-h-screen bg-background text-on-background flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md rounded-3xl border border-primary/20 bg-surface-container p-8 shadow-2xl shadow-primary/10 text-center">
        {isProcessing && (
          <>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-container mb-4">
              <Loader2 className="w-8 h-8 text-white animate-spin" />
            </div>
            <h1 className="text-2xl font-headline font-bold text-white mb-2">Procesando login...</h1>
            <p className="text-on-surface-variant">Un momento mientras verificamos tu identidad con Google</p>
          </>
        )}

        {error && (
          <>
            <h1 className="text-2xl font-headline font-bold text-white mb-2">Error en la autenticación</h1>
            <p className="text-red-200 mb-6">{error}</p>
            <a
              href="/login"
              className="inline-block rounded-xl bg-gradient-to-r from-primary to-primary-container px-6 py-3 font-semibold text-on-primary-container hover:opacity-95 transition-all"
            >
              Volver al login
            </a>
          </>
        )}
      </div>
    </main>
  );
}
