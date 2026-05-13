"use client";

import { useEffect, useState } from "react";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { useRouter } from "next/navigation";
import { authService, AuthUser } from "@/lib/auth/authService";
import { Button } from "@/components/guidance/ui/button";
import { LogOut } from "lucide-react";

type AppShellHeaderProps = {
  active: "dashboard" | "results" | "risk" | "chaside";
};

export function AppShellHeader({ active }: AppShellHeaderProps) {
  const navigate = useNavigate();
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const authUser = authService.getUser();
    setUser(authUser);
  }, []);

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
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              OrientaAI
            </span>
          </div>

          <div className="hidden items-center gap-3 md:flex">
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
              className={active === "results" ? activeClass : inactiveClass}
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
          </div>

          <div className="relative">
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
        </div>
      </div>
    </div>
  );
}
