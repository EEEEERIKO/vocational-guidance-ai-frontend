"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthBrand, AuthLandscape } from "@/components/auth/AuthVisual";
import { isAuthenticated, setSession } from "@/lib/auth/sessionAuth";
import { registerWithBackend } from "@/lib/auth/authApi";
import { RegisterError, RegisterFormData, validateRegisterForm } from "./registerValidation";

export default function PageRegister() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [generalError, setGeneralError] = useState("");
  const [errors, setErrors] = useState<RegisterError[]>([]);
  const [formData, setFormData] = useState<RegisterFormData>({ firstName: "", lastName: "", email: "", password: "", confirmPassword: "", termsAccepted: false });

  useEffect(() => {
    if (isAuthenticated()) router.replace("/platform/dashboard");
  }, [router]);

  const getFieldError = (field: keyof RegisterFormData) => errors.find((error) => error.field === field)?.message;
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, type, checked, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: type === "checkbox" ? checked : value }));
    setErrors((previous) => previous.filter((error) => error.field !== name));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccessMessage("");
    setGeneralError("");
    const validationErrors = validateRegisterForm(formData);
    if (validationErrors.length > 0) { setErrors(validationErrors); return; }
    setIsLoading(true);
    try {
      const session = await registerWithBackend(formData);
      if (session.accessToken) setSession(session);
      setSuccessMessage(`¡Cuenta creada exitosamente! Bienvenido ${formData.firstName}`);
      setFormData({ firstName: "", lastName: "", email: "", password: "", confirmPassword: "", termsAccepted: false });
      router.replace("/platform/dashboard");
    } catch (error) {
      setGeneralError(error instanceof Error ? error.message : "Error al crear la cuenta. Intenta de nuevo.");
    } finally { setIsLoading(false); }
  }

  const field = (name: Exclude<keyof RegisterFormData, "termsAccepted">, label: string, type: string, placeholder: string) => (
    <label key={name}><span>{label}</span><input type={type} name={name} required value={formData[name]} onChange={handleInputChange} placeholder={placeholder} disabled={isLoading} className={getFieldError(name) ? "has-error" : ""} />{getFieldError(name) && <small className="auth-field-error">{getFieldError(name)}</small>}</label>
  );

  return (
    <main className="auth-screen">
      <nav className="auth-topbar"><AuthBrand /><Link className="auth-back-home" href="/">Volver al inicio</Link></nav>
      <div className="auth-layout">
        <AuthLandscape mode="register" />
        <section className="auth-form-panel">
          <div className="auth-form-copy"><span className="overline">Tu punto de partida</span><h1>Crea tu<br /><em>propio camino.</em></h1><p>Guarda tus exploraciones y descubre cómo evoluciona tu mapa con el tiempo.</p></div>
          {successMessage && <div className="auth-message auth-message-success" role="status">{successMessage}</div>}
          {generalError && <div className="auth-message auth-message-error" role="alert">{generalError}</div>}
          <form className="auth-form" onSubmit={handleSubmit}>
            {field("firstName", "Nombres", "text", "¿Cómo quieres que te llamemos?")}
            {field("lastName", "Apellidos", "text", "Tus apellidos")}
            {field("email", "Correo electrónico", "email", "nombre@universidad.edu")}
            {field("password", "Contraseña", "password", "Mínimo 8 caracteres")}
            {field("confirmPassword", "Confirmar contraseña", "password", "Repite tu contraseña")}
            <label className="auth-terms-field">
              <input type="checkbox" name="termsAccepted" checked={formData.termsAccepted} onChange={handleInputChange} disabled={isLoading} />
              <span>Acepto los <Link href="/terms">términos y condiciones</Link> y el uso protegido de mis datos para el funcionamiento y fines investigativos de la plataforma.</span>
            </label>
            {getFieldError("termsAccepted") && <small className="auth-field-error">{getFieldError("termsAccepted")}</small>}
            <button className="auth-submit" type="submit" disabled={isLoading}>{isLoading ? "Creando cuenta..." : "Crear mi punto de partida"}<span aria-hidden="true">→</span></button>
          </form>
          <div className="auth-switch"><span>¿Ya comenzaste tu recorrido?</span><Link href="/login">Iniciar sesión</Link></div>
        </section>
      </div>
    </main>
  );
}
