"use client";

import { FormEvent, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, User, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { isAuthenticated, setSession } from "@/lib/auth/sessionAuth";
import { registerWithBackend } from "@/lib/auth/authApi";
import { RegisterFormData, validateRegisterForm, RegisterError } from "./registerValidation";

export default function PageRegister() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [generalError, setGeneralError] = useState("");
  const [errors, setErrors] = useState<RegisterError[]>([]);

  const [formData, setFormData] = useState<RegisterFormData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Redirigir si ya está autenticado
  useEffect(() => {
    if (isAuthenticated()) {
      router.replace("/platform/dashboard");
    }
  }, [router]);

  // Obtener error específico de un campo
  const getFieldError = (field: keyof RegisterFormData): string | undefined => {
    return errors.find((err) => err.field === field)?.message;
  };

  // Manejar cambio en inputs
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Limpiar error del campo cuando el usuario empieza a escribir
    setErrors((prev) => prev.filter((err) => err.field !== name));
  };

  // Manejar envío del formulario
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccessMessage("");
    setGeneralError("");

    // Validar formulario
    const validationErrors = validateRegisterForm(formData);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      const session = await registerWithBackend(formData);

      if (session.accessToken) {
        setSession(session);
      }

      // Mostrar mensaje de éxito
      setSuccessMessage(`¡Cuenta creada exitosamente! Bienvenido ${formData.firstName}`);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      // Redirigir después de 2 segundos
      setTimeout(() => {
        router.replace("/platform/dashboard");
      }, 2000);
    } catch (error) {
      setGeneralError(
        error instanceof Error ? error.message : "Error al crear la cuenta. Intenta de nuevo."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const inputClasses =
    "w-full rounded-xl border bg-surface-container-high px-4 py-3 text-white placeholder:text-on-surface-variant/70 outline-none transition-colors focus:border-primary";
  const inputErrorClasses = "border-red-500/50 focus:border-red-500";
  const inputNormalClasses = "border-outline-variant focus:border-primary";

  return (
    <main className="min-h-screen bg-background text-on-background flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-headline font-bold text-white mb-2">Crear Cuenta</h1>
          <p className="text-on-surface-variant">Únete a OrientaAI y comienza tu evaluación</p>
        </div>

        {/* Card del formulario */}
        <div className="rounded-3xl border border-primary/20 bg-surface-container p-8 shadow-2xl shadow-primary/10">
          {/* Mensaje de éxito */}
          {successMessage && (
            <div className="mb-6 flex items-start gap-3 rounded-xl bg-green-500/10 border border-green-500/30 p-4">
              <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-green-200">{successMessage}</p>
            </div>
          )}

          {/* Mensaje de error general */}
          {generalError && (
            <div className="mb-6 flex items-start gap-3 rounded-xl bg-red-500/10 border border-red-500/30 p-4">
              <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-red-200">{generalError}</p>
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Nombres */}
            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm text-on-surface-variant">
                <User className="w-4 h-4" />
                Nombres
              </span>
              <input
                type="text"
                name="firstName"
                required
                value={formData.firstName}
                onChange={handleInputChange}
                placeholder="Juan"
                disabled={isLoading}
                className={`${inputClasses} ${
                  getFieldError("firstName") ? inputErrorClasses : inputNormalClasses
                } disabled:opacity-50`}
              />
              {getFieldError("firstName") && (
                <p className="mt-1 text-xs text-red-400">{getFieldError("firstName")}</p>
              )}
            </label>

            {/* Apellidos */}
            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm text-on-surface-variant">
                <User className="w-4 h-4" />
                Apellidos
              </span>
              <input
                type="text"
                name="lastName"
                required
                value={formData.lastName}
                onChange={handleInputChange}
                placeholder="Pérez García"
                disabled={isLoading}
                className={`${inputClasses} ${
                  getFieldError("lastName") ? inputErrorClasses : inputNormalClasses
                } disabled:opacity-50`}
              />
              {getFieldError("lastName") && (
                <p className="mt-1 text-xs text-red-400">{getFieldError("lastName")}</p>
              )}
            </label>

            {/* Email */}
            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm text-on-surface-variant">
                <Mail className="w-4 h-4" />
                Correo Electrónico
              </span>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                placeholder="tu@email.com"
                disabled={isLoading}
                className={`${inputClasses} ${
                  getFieldError("email") ? inputErrorClasses : inputNormalClasses
                } disabled:opacity-50`}
              />
              {getFieldError("email") && (
                <p className="mt-1 text-xs text-red-400">{getFieldError("email")}</p>
              )}
            </label>

            {/* Contraseña */}
            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm text-on-surface-variant">
                <Lock className="w-4 h-4" />
                Contraseña
              </span>
              <input
                type="password"
                name="password"
                required
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Mínimo 8 caracteres"
                disabled={isLoading}
                className={`${inputClasses} ${
                  getFieldError("password") ? inputErrorClasses : inputNormalClasses
                } disabled:opacity-50`}
              />
              {getFieldError("password") && (
                <p className="mt-1 text-xs text-red-400">{getFieldError("password")}</p>
              )}
            </label>

            {/* Confirmar Contraseña */}
            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm text-on-surface-variant">
                <Lock className="w-4 h-4" />
                Confirmar Contraseña
              </span>
              <input
                type="password"
                name="confirmPassword"
                required
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="Repite tu contraseña"
                disabled={isLoading}
                className={`${inputClasses} ${
                  getFieldError("confirmPassword") ? inputErrorClasses : inputNormalClasses
                } disabled:opacity-50`}
              />
              {getFieldError("confirmPassword") && (
                <p className="mt-1 text-xs text-red-400">{getFieldError("confirmPassword")}</p>
              )}
            </label>

            {/* Botón de envío */}
            <button
              type="submit"
              disabled={isLoading}
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-primary to-primary-container px-4 py-3 font-semibold text-on-primary-container hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Creando cuenta...
                </>
              ) : (
                "Crear Cuenta"
              )}
            </button>
          </form>

          {/* Link al login */}
          <p className="mt-6 text-center text-sm text-on-surface-variant">
            ¿Ya tienes cuenta?{" "}
            <Link href="/login" className="text-primary underline hover:text-primary-container transition-colors">
              Inicia sesión aquí
            </Link>
          </p>
        </div>

        {/* Link a landing */}
        <p className="mt-6 text-center text-sm text-on-surface-variant">
          <Link href="/" className="text-primary underline hover:text-primary-container transition-colors">
            Volver al inicio
          </Link>
        </p>
      </div>
    </main>
  );
}
