export interface AuthUser {
  id?: string | number;
  firstName?: string;
  lastName?: string;
  name?: string;
  email?: string;
  role?: string;
  [key: string]: unknown;
}

export interface AuthSession {
  accessToken: string;
  refreshToken?: string;
  expiresAt?: number;
  user?: AuthUser;
}

export const AUTH_SESSION_KEY = "orientaai-auth-session";

function isExpiredToken(token: string): boolean {
  try {
    const payload = token.split(".")[1];
    if (!payload) return false;
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = JSON.parse(window.atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "="))) as { exp?: number };
    return typeof decoded.exp === "number" && decoded.exp * 1000 <= Date.now();
  } catch {
    // La firma la valida el backend. Aquí solo comprobamos expiración.
    return false;
  }
}

export function getStoredSession(): AuthSession | null {
  if (typeof window === "undefined") {
    return null;
  }

  const storageAreas = [window.localStorage, window.sessionStorage];

  try {
    for (const storage of storageAreas) {
        const rawSession = storage.getItem(AUTH_SESSION_KEY);
        if (rawSession) {
        const session = JSON.parse(rawSession) as AuthSession;
        if (session?.accessToken && !isExpiredToken(session.accessToken)) return session;
        if (session?.accessToken) storage.removeItem(AUTH_SESSION_KEY);
      }
    }

    // Compatibilidad con sesiones guardadas por versiones anteriores.
    const accessToken = storageAreas.map((storage) => storage.getItem("accessToken")).find(Boolean);
    if (!accessToken || isExpiredToken(accessToken)) {
      storageAreas.forEach((storage) => storage.removeItem("accessToken"));
      return null;
    }

    const rawUser = storageAreas.map((storage) => storage.getItem("authUser")).find(Boolean);
    const user = rawUser ? (JSON.parse(rawUser) as AuthUser) : undefined;
    return { accessToken, user };
  } catch {
    return null;
  }
}

export function setSession(session: AuthSession, remember = true): void {
  if (typeof window !== "undefined") {
    const target = remember ? window.localStorage : window.sessionStorage;
    const other = remember ? window.sessionStorage : window.localStorage;
    other.removeItem(AUTH_SESSION_KEY);
    target.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
  }
}

export function clearSession(): void {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(AUTH_SESSION_KEY);
    window.sessionStorage.removeItem(AUTH_SESSION_KEY);
    // También limpiamos las claves usadas por la primera versión de auth.
    // Si se conserva un JWT vencido aquí, las peticiones protegidas siguen
    // saliendo con ese token y el backend responde 401 después de un logout.
    window.localStorage.removeItem("accessToken");
    window.sessionStorage.removeItem("accessToken");
    window.localStorage.removeItem("authUser");
    window.sessionStorage.removeItem("authUser");
  }
}

export function isAuthenticated(): boolean {
  return Boolean(getStoredSession()?.accessToken);
}
