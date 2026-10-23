import { loginWithBackend, registerWithBackend } from "./authApi";
import { clearSession, getStoredSession, setSession } from "./sessionAuth";
import type { AuthSession, AuthUser } from "./sessionAuth";

export type { AuthUser, AuthSession };

export interface LoginCredentials {
  email: string;
  password: string;
  remember?: boolean;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  termsAccepted: boolean;
}

const AUTH_TOKEN_KEY = "accessToken";
const AUTH_USER_KEY = "authUser";

class AuthService {
  /**
   * Hacer login con email y password
   */
  async login(credentials: LoginCredentials): Promise<AuthSession> {
    const { remember, ...loginPayload } = credentials;
    const session = await loginWithBackend(loginPayload);
    this.setAuthData(session, remember ?? true);
    return session;
  }

  /**
   * Registrarse con nombre, email y password
   */
  async register(credentials: RegisterCredentials): Promise<AuthSession> {
    const session = await registerWithBackend({
      firstName: credentials.name,
      lastName: "",
      email: credentials.email,
      password: credentials.password,
      confirmPassword: credentials.password,
      termsAccepted: credentials.termsAccepted,
    });
    this.setAuthData(session);
    return session;
  }

  /**
   * Hacer logout y limpiar datos locales
   */
  logout(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      localStorage.removeItem(AUTH_USER_KEY);
      sessionStorage.removeItem(AUTH_TOKEN_KEY);
      sessionStorage.removeItem(AUTH_USER_KEY);
    }
    clearSession();
  }

  /**
   * Obtener el token JWT almacenado
   */
  getToken(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(AUTH_TOKEN_KEY) || sessionStorage.getItem(AUTH_TOKEN_KEY) || getStoredSession()?.accessToken || null;
  }

  /**
   * Obtener datos del usuario autenticado
   */
  getUser(): AuthUser | null {
    if (typeof window === "undefined") return null;
    const userStr = localStorage.getItem(AUTH_USER_KEY) || sessionStorage.getItem(AUTH_USER_KEY);
    if (!userStr) {
      return getStoredSession()?.user || null;
    }
    try {
      return JSON.parse(userStr);
    } catch {
      return getStoredSession()?.user || null;
    }
  }

  /**
   * Verificar si está autenticado
   */
  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  /**
   * Guardar datos de autenticación en localStorage
   */
  private setAuthData(session: AuthSession, remember = true): void {
    if (typeof window === "undefined") return;
    const target = remember ? localStorage : sessionStorage;
    const other = remember ? sessionStorage : localStorage;
    other.removeItem(AUTH_TOKEN_KEY);
    other.removeItem(AUTH_USER_KEY);
    setSession(session, remember);
    if (session.accessToken) {
      target.setItem(AUTH_TOKEN_KEY, session.accessToken);
    }
    if (session.user) {
      target.setItem(AUTH_USER_KEY, JSON.stringify(session.user));
    }
  }
}

export const authService = new AuthService();
