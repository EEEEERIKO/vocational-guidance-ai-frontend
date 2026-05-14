"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, LogOut, LayoutDashboard } from "lucide-react";
import { navLinks } from "@/lib/content/landing";
import { authService } from "@/lib/auth/authService";

export function TopNavbar() {
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setIsAuthenticated(authService.isAuthenticated());
    setMenuOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    setMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/70 shadow-2xl shadow-primary/5 backdrop-blur-3xl">
      <div className="mx-auto flex w-full max-w-screen-2xl flex-col px-4 py-4 sm:px-6 md:px-8">
        <div className="flex items-center justify-between gap-4">
        <div className="bg-gradient-to-r from-primary to-primary-container bg-clip-text font-headline text-2xl font-bold tracking-tight text-transparent">
          OrientaAI
        </div>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.label}
                  className={
                    isActive
                      ? "border-b-2 border-primary pb-1 text-primary transition-all duration-300"
                      : "text-slate-400 transition-all duration-300 hover:border-b-2 hover:border-primary/40 hover:pb-1 hover:text-white"
                  }
                  href={link.href}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden items-center gap-2 md:flex md:gap-4">
            {isAuthenticated ? (
              <>
                
                
              </>
            ) : (
              <>
                
                <Link
                  href="/login/register"
                  className="rounded-full border border-primary/30 px-4 py-2 font-medium text-primary transition-colors hover:bg-primary/10"
                >
                  Crear cuenta
                </Link>
              </>
            )}
            <Link href="/platform/dashboard" className="rounded-full bg-gradient-to-r from-primary to-primary-container px-5 py-2.5 font-bold text-[#001e4a] transition-all hover:shadow-lg hover:shadow-primary/20 active:scale-95 md:px-6">
              Plataforma
            </Link>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMenuOpen((value) => !value)}
            className="inline-flex items-center justify-center rounded-xl border border-primary/20 bg-surface-container-high px-3 py-2 text-white transition-colors hover:border-primary/40 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen ? (
          <div className="mt-4 rounded-2xl border border-outline-variant/60 bg-surface-container/95 p-4 md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm text-slate-200 transition-colors hover:bg-surface-container-high"
                >
                  {link.label}
                </Link>
              ))}

              {isAuthenticated ? (
                <>
                  <Link
                    href="/platform/dashboard"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm text-slate-200 transition-colors hover:bg-surface-container-high"
                  >
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-red-300 transition-colors hover:bg-red-500/10"
                  >
                    <LogOut className="h-4 w-4" />
                    Cerrar sesión
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm text-slate-200 transition-colors hover:bg-surface-container-high"
                  >
                    Login
                  </Link>
                  <Link
                    href="/login/register"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm text-slate-200 transition-colors hover:bg-surface-container-high"
                  >
                    Crear cuenta
                  </Link>
                </>
              )}

              <Link
                href="/platform/dashboard"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-primary-container px-4 py-3 text-sm font-bold text-[#001e4a]"
              >
                <LayoutDashboard className="h-4 w-4" />
                Plataforma
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </nav>
  );
}
