"use client";

import { useNavigate } from "@/components/guidance/react-router-shim";
import { Button } from "@/components/guidance/ui/button";

type AppShellHeaderProps = {
  active: "dashboard" | "results" | "risk";
};

export function AppShellHeader({ active }: AppShellHeaderProps) {
  const navigate = useNavigate();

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
              onClick={() => navigate("/dropout-risk")}
              className={active === "risk" ? activeClass : inactiveClass}
            >
              Riesgo
            </Button>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-purple-500/20 bg-slate-800/50 px-4 py-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 text-sm font-bold text-white">
              MG
            </div>
            <span className="font-semibold text-white">Maria Gonzalez</span>
          </div>
        </div>
      </div>
    </div>
  );
}
