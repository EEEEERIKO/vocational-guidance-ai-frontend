import { authService } from "./auth/authService";

const BACKEND_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001/api").replace(/\/$/, "");

export async function downloadVocationalReport(assessmentId: string): Promise<Blob> {
  const token = authService.getToken();
  if (!token) throw new Error("Tu sesión expiró. Vuelve a iniciar sesión.");
  const response = await fetch(`${BACKEND_URL}/reports/vocational/${encodeURIComponent(assessmentId)}/pdf`, { headers: { Authorization: `Bearer ${token}`, Accept: "application/pdf" } });
  if (!response.ok) {
    const body = await response.json().catch(() => null) as { message?: string } | null;
    throw new Error(body?.message || "No pudimos generar el reporte en este momento.");
  }
  return response.blob();
}
