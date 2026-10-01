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

export function getStoredSession(): AuthSession | null {
  if (typeof window === "undefined") {
    return null;
  }

  const rawSession = window.localStorage.getItem(AUTH_SESSION_KEY);

  try {
    if (rawSession) {
      const session = JSON.parse(rawSession) as AuthSession;
      if (session?.accessToken) {
        return session;
      }
    }

    // Compatibilidad con sesiones guardadas por versiones anteriores.
    const accessToken = window.localStorage.getItem("accessToken");
    if (!accessToken) {
      return null;
    }

    const rawUser = window.localStorage.getItem("authUser");
    const user = rawUser ? (JSON.parse(rawUser) as AuthUser) : undefined;
    return { accessToken, user };
  } catch {
    return null;
  }
}

export function setSession(session: AuthSession): void {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
  }
}

export function clearSession(): void {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(AUTH_SESSION_KEY);
  }
}

export function isAuthenticated(): boolean {
  return Boolean(getStoredSession()?.accessToken);
}
