"use client";

import { useState } from "react";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { useRouter } from "next/navigation";
import { authService, AuthUser } from "@/lib/auth/authService";
import { Button } from "@/components/guidance/ui/button";
import { LogOut, Menu, X } from "lucide-react";

type AppShellHeaderProps = {
  active: "dashboard" | "results" | "risk" | "chaside" | "feedback";
  minimal?: boolean;
};

export function AppShellHeader({ active, minimal = false }: AppShellHeaderProps) {
  const navigate = useNavigate();
  const router = useRouter();
  const [user] = useState<AuthUser | null>(() => authService.getUser());
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // La pantalla de resultados usa la navegación completa igual que el resto
  // de la plataforma. Solo las vistas que solicitan `minimal` deben ocultarla.
  const isMinimal = minimal;

  const handleLogout = () => {
    authService.logout();
    router.push("/login");
  };

  const getInitials = (value: string) => {
    return value
      .split("@")[0]
      .split(/[._-]/)
      .map((part) => part[0]?.toUpperCase())
      .join("")
      .slice(0, 2);
  };

  const activeClass = "bg-slate-800/60 text-white";
  const inactiveClass = "text-purple-300 hover:text-white";

  return (
    <div className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              OrientaAI
            </span>
          </div>

          {!isMinimal && <div className="hidden items-center gap-3 md:flex">
            <Button
              variant="ghost"
              onClick={() => navigate("/dashboard")}
              className={active === "dashboard" ? activeClass : inactiveClass}
            >
              Dashboard
            </Button>
            <Button
              variant="ghost"
              onClick={() => navigate("/results")}
              className={inactiveClass}
            >
              Resultados
            </Button>
            <Button
              variant="ghost"
              onClick={() => navigate("/chaside")}
              className={active === "chaside" ? activeClass : inactiveClass}
            >
              CHASIDE
            </Button>
            <Button
              variant="ghost"
              onClick={() => navigate("/dropout-risk")}
              className={active === "risk" ? activeClass : inactiveClass}
            >
              Riesgo
            </Button>
            <Button
              variant="ghost"
              onClick={() => navigate("/feedback")}
              className={active === "feedback" ? activeClass : inactiveClass}
            >
              Tu opinión
            </Button>
          </div>}

          <div className="relative hidden md:block">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-800/50 border border-purple-500/20 hover:border-purple-500/40 transition-all cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                {user ? getInitials(user.name || user.email || "Usuario") : "U"}
              </div>
              <div className="hidden sm:block">
                <div className="text-white font-semibold text-sm">{user?.name || user?.email || "Usuario"}</div>
                <div className="text-purple-300/70 text-xs">{user?.role || "user"}</div>
              </div>
            </button>

            {showDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-slate-900 border border-purple-500/20 rounded-xl shadow-lg overflow-hidden">
                <div className="px-4 py-3 border-b border-purple-500/20">
                  <p className="text-white font-semibold text-sm">{user?.name || user?.email || "Usuario"}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-4 py-3 text-red-400 hover:bg-red-500/10 transition-colors text-sm"
                >
                  <LogOut className="w-4 h-4" />
                  Cerrar sesión
                </button>
              </div>
            )}
          </div>

          {!isMinimal && <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-purple-500/20 bg-slate-800/50 p-2 text-white transition-colors hover:border-purple-500/40 md:hidden"
            onClick={() => setMobileMenuOpen((value) => !value)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>}
        </div>

        {!isMinimal && mobileMenuOpen ? (
          <div className="mt-4 rounded-2xl border border-purple-500/20 bg-slate-900/95 p-4 md:hidden">
            <div className="mb-4 flex items-center gap-3 rounded-xl border border-purple-500/20 bg-slate-800/60 px-4 py-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 text-white font-bold">
                {user ? getInitials(user.name || user.email || "Usuario") : "U"}
              </div>
              <div>
                <div className="text-white font-semibold text-sm">{user?.name || user?.email || "Usuario"}</div>
                <div className="text-purple-300/70 text-xs">{user?.role || "user"}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button variant="ghost" onClick={() => { setMobileMenuOpen(false); navigate("/dashboard"); }} className={active === "dashboard" ? activeClass : inactiveClass}>
                Dashboard
              </Button>
              <Button variant="ghost" onClick={() => { setMobileMenuOpen(false); navigate("/results"); }} className={inactiveClass}>
                Resultados
              </Button>
              <Button variant="ghost" onClick={() => { setMobileMenuOpen(false); navigate("/chaside"); }} className={active === "chaside" ? activeClass : inactiveClass}>
                CHASIDE
              </Button>
              <Button variant="ghost" onClick={() => { setMobileMenuOpen(false); navigate("/dropout-risk"); }} className={active === "risk" ? activeClass : inactiveClass}>
                Riesgo
              </Button>
              <Button variant="ghost" onClick={() => { setMobileMenuOpen(false); navigate("/feedback"); }} className={active === "feedback" ? activeClass : inactiveClass}>
                Tu opinión
              </Button>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleLogout();
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-semibold text-red-200 transition-colors hover:bg-red-500/20"
            >
              <LogOut className="w-4 h-4" />
              Cerrar sesión
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
