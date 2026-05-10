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
};

type BackendRegisterPayload = {
  name: string;
  email: string;
  password: string;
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
  const response = await fetch(buildUrl(path), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const payload = (await response.json().catch(() => ({}))) as T;

  if (!response.ok) {
    throw new Error(payload.error || payload.message || "No se pudo completar la autenticación");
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
  const payload = await requestAuth<AuthResponse>(LOGIN_PATH, credentials);
  return resolveSession(payload);
}

export async function registerWithBackend(payload: RegisterPayload): Promise<AuthSession> {
  const normalizedLastName = payload.lastName.trim();
  const registerBody: BackendRegisterPayload = {
    name: payload.firstName.trim(),
    email: payload.email.trim().toLowerCase(),
    password: payload.password,
    ...(normalizedLastName ? { lastName: normalizedLastName, apellido: normalizedLastName } : {}),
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

export async function getCurrentUser(accessToken: string): Promise<AuthUser | null> {
  try {
    const response = await fetch(buildUrl(ME_PATH), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    });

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