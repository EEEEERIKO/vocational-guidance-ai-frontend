/**
 * Cliente HTTP reutilizable para hacer requests al backend
 * Maneja JWT automáticamente y errores comunes
 */

import { clearSession, getStoredSession } from "./auth/sessionAuth";
import { stripBasePath, withBasePath } from "./basePath";

const API_BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001/api";

interface RequestOptions extends RequestInit {
  noAuth?: boolean;
}

interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
  statusCode?: number;
}

class ApiClient {
  private getToken(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("accessToken") || getStoredSession()?.accessToken || null;
  }

  private async request<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<T> {
    const { noAuth = false, ...init } = options;

    const headers = new Headers(init.headers);
    const isFormData = typeof FormData !== "undefined" && init.body instanceof FormData;

    if (!isFormData) {
      headers.set("Content-Type", "application/json");
    }

    // Agregar JWT si no es una ruta pública
    if (!noAuth) {
      const token = this.getToken();
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...init,
      headers,
    });

    const responseText = await response.text();
    let data: ApiResponse<T> = {};
    try {
      data = responseText ? (JSON.parse(responseText) as ApiResponse<T>) : {};
    } catch {
      // Un proxy mal configurado puede devolver HTML o texto plano. Evitamos
      // que ese contenido provoque un SyntaxError en el navegador.
      data = { message: responseText.slice(0, 160) };
    }

    if (!response.ok) {
      if (response.status === 401 && typeof window !== "undefined") {
        clearSession();
        const pathname = stripBasePath(window.location.pathname);
        const currentPath = `${pathname}${window.location.search}`;
        if (!pathname.startsWith("/login")) {
          window.location.replace(withBasePath(`/login?redirect=${encodeURIComponent(currentPath)}`));
        }
      }
      const errorMessage = data.message || data.error || "Error desconocido";
      const error = new Error(errorMessage) as Error & { status: number };
      error.status = response.status;
      throw error;
    }

    return data as T;
  }

  async get<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: "GET" });
  }

  async post<T>(
    endpoint: string,
    body?: unknown,
    options?: RequestOptions
  ): Promise<T> {
    const requestBody = body instanceof FormData ? body : body ? JSON.stringify(body) : undefined;

    return this.request<T>(endpoint, {
      ...options,
      method: "POST",
      body: requestBody,
    });
  }

  async put<T>(
    endpoint: string,
    body?: unknown,
    options?: RequestOptions
  ): Promise<T> {
    const requestBody = body instanceof FormData ? body : body ? JSON.stringify(body) : undefined;

    return this.request<T>(endpoint, {
      ...options,
      method: "PUT",
      body: requestBody,
    });
  }

  async patch<T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> {
    const requestBody = body instanceof FormData ? body : body ? JSON.stringify(body) : undefined;
    return this.request<T>(endpoint, { ...options, method: "PATCH", body: requestBody });
  }

  async postFormData<T>(
    endpoint: string,
    body: FormData,
    options?: RequestOptions
  ): Promise<T> {
    return this.request<T>(endpoint, {
      ...options,
      method: "POST",
      body,
    });
  }

  async delete<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(endpoint, { ...options, method: "DELETE" });
  }
}

export const api = new ApiClient();
