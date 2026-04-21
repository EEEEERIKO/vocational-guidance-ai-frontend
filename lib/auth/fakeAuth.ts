export const AUTH_KEY = "orientaai-auth";

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.localStorage.getItem(AUTH_KEY) === "true";
}

export function login(): void {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(AUTH_KEY, "true");
  }
}

export function logout(): void {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(AUTH_KEY);
  }
}
