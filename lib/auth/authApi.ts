import type { AuthSession, AuthUser } from "./sessionAuth";

const BACKEND_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001/api").replace(/\/$/, "");
const LOGIN_PATH = process.env.NEXT_PUBLIC_AUTH_LOGIN_PATH || "/auth/login";
const REGISTER_PATH = process.env.NEXT_PUBLIC_AUTH_REGISTER_PATH || "/auth/register";
const ME_PATH = process.env.NEXT_PUBLIC_AUTH_ME_PATH || "/auth/me";

type AuthResponse = {
  token?: string;
  accessToken?: string;
  access_token?: string;
  refreshToken?: string;
  refresh_token?: string;
  expiresAt?: number;
  expires_in?: number;
  user?: AuthUser;
  data?: unknown;
  message?: string;
  error?: string;
};

type LoginCredentials = {
  email: string;
  password: string;
};

type RegisterPayload = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  termsAccepted: boolean;
};

type BackendRegisterPayload = {
  name: string;
  email: string;
  password: string;
  termsAccepted: boolean;
  lastName?: string;
  apellido?: string;
};

function buildUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return `${BACKEND_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

async function requestAuth<T extends AuthResponse>(path: string, body: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(buildUrl(path), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("No pudimos conectarnos con el servidor. Verifica que el backend esté activo e intenta nuevamente.");
  }

  const payload = (await response.json().catch(() => ({}))) as T;
  if (!response.ok) {
    const backendMessage = Array.isArray(payload.message) ? payload.message.join(" ") : payload.error || payload.message;
    if (response.status === 401) throw new Error("El correo o la contraseña son incorrectos.");
    if (response.status === 409) throw new Error("El correo ya está registrado.");
    if (response.status === 503) throw new Error(backendMessage || "El servicio no está disponible en este momento. Intenta nuevamente.");
    if (response.status >= 500) throw new Error("Ocurrió un error en el servidor. Intenta nuevamente más tarde.");
    throw new Error(backendMessage || "No se pudo completar la autenticación.");
  }
  return payload;
}

function resolveSession(payload: AuthResponse): AuthSession {
  const source = (payload.data && typeof payload.data === "object" ? payload.data : {}) as Record<string, unknown>;
  const token =
    payload.accessToken ||
    payload.access_token ||
    payload.token ||
    (source.accessToken as string | undefined) ||
    (source.access_token as string | undefined) ||
    (source.token as string | undefined);

  if (!token) {
    throw new Error("El backend no devolvió un token de autenticación");
  }

  const userFromData = source.user;
  const userFromRoot = payload.user;
  const user =
    (userFromRoot && typeof userFromRoot === "object" ? userFromRoot : null) ||
    (userFromData && typeof userFromData === "object" ? (userFromData as AuthUser) : undefined) ||
    undefined;

  return {
    accessToken: token,
    refreshToken: payload.refreshToken || payload.refresh_token,
    expiresAt: payload.expiresAt || (payload.expires_in ? Date.now() + payload.expires_in * 1000 : undefined),
    user,
  };
}

export async function loginWithBackend(credentials: LoginCredentials): Promise<AuthSession> {
  const payload = await requestAuth<AuthResponse>(LOGIN_PATH, {
    ...credentials,
    email: credentials.email.trim().toLowerCase(),
  });
  return resolveSession(payload);
}

export async function registerWithBackend(payload: RegisterPayload): Promise<AuthSession> {
  const registerBody: BackendRegisterPayload = {
    name: `${payload.firstName.trim()} ${payload.lastName.trim()}`,
    email: payload.email.trim().toLowerCase(),
    password: payload.password,
    termsAccepted: payload.termsAccepted,
  };

  const responsePayload = await requestAuth<AuthResponse>(REGISTER_PATH, registerBody);

  try {
    return resolveSession(responsePayload);
  } catch {
    // Algunos backends de register no retornan token, solo crean el usuario.
    return loginWithBackend({
      email: registerBody.email,
      password: registerBody.password,
    });
  }
}

/** Pide el correo con el enlace para restablecer la contraseña. Devuelve el mensaje del backend. */
export async function requestPasswordReset(email: string): Promise<string> {
  const payload = await requestAuth<AuthResponse>("/auth/forgot-password", { email: email.trim() });
  return payload.message || "Si el correo está registrado, te enviamos un enlace para restablecer tu contraseña.";
}

/** Guarda la nueva contraseña usando el token del enlace. Devuelve el mensaje del backend. */
export async function resetPasswordWithToken(token: string, password: string): Promise<string> {
  const payload = await requestAuth<AuthResponse>("/auth/reset-password", { token, password });
  return payload.message || "Tu contraseña se actualizó. Ya puedes iniciar sesión.";
}

export async function getCurrentUser(accessToken: string): Promise<AuthUser | null | undefined> {
  try {
    const response = await fetch(buildUrl(ME_PATH), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    });

    if (response.status === 404) {
      // Compatibilidad temporal con backends desplegados antes de existir
      // /auth/me. La validación completa se activa al redeployar el backend.
      return undefined;
    }

    if (!response.ok) {
      return null;
    }

    const payload = (await response.json().catch(() => ({}))) as AuthResponse;
    const user = payload.user ?? (payload.data && typeof payload.data === "object" ? (payload.data as { user?: AuthUser }).user : undefined);

    return user ?? null;
  } catch {
    return null;
  }
}
