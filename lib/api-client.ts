// API Client para conectar con el backend
// Use NEXT_PUBLIC_BACKEND_URL en .env.local si necesitas cambiar la URL

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001/api";

// Crear o autenticar un usuario
export async function apiAuthUser(email: string) {
  const response = await fetch(`${BACKEND_URL}/auth`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Error en autenticación");
  }

  return await response.json();
}

