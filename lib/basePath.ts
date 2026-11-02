// Prefijo cuando la app no se publica en la raíz del dominio, por ejemplo
// /~john.espejo/brujula. Se define con NEXT_PUBLIC_BASE_PATH al compilar.
// <Link> y useRouter lo agregan solos; window.location no.
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

/** Convierte una ruta interna en la URL real, para usar con window.location. */
export function withBasePath(path: string): string {
  return `${BASE_PATH}${path}`;
}

/** Convierte una URL real (window.location.pathname) en una ruta interna. */
export function stripBasePath(pathname: string): string {
  if (BASE_PATH && (pathname === BASE_PATH || pathname.startsWith(`${BASE_PATH}/`))) {
    return pathname.slice(BASE_PATH.length) || "/";
  }
  return pathname;
}
