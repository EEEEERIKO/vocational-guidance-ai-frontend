import type { Metadata } from "next";

// La URL de esta página trae el token para restablecer la contraseña: con
// no-referrer el navegador no lo envía a otros sitios (fuentes, imágenes).
export const metadata: Metadata = {
  title: "Restablecer contraseña · OrientaAI",
  referrer: "no-referrer",
};

export default function ResetPasswordLayout({ children }: { children: React.ReactNode }) {
  return children;
}
