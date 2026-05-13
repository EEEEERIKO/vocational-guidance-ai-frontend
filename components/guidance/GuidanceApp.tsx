"use client";

import { Dashboard } from "@/components/guidance/pages/Dashboard";
import { ChasideTest } from "@/components/guidance/pages/ChasideTest";
import { DropoutRisk } from "@/components/guidance/pages/DropoutRisk";
import { Landing } from "@/components/guidance/pages/Landing";
import { NotFound } from "@/components/guidance/pages/NotFound";
import { Onboarding } from "@/components/guidance/pages/Onboarding";
import { Questionnaire } from "@/components/guidance/pages/Questionnaire";
import { Results } from "@/components/guidance/pages/Results";

type GuidanceAppProps = {
  slug?: string[];
};

export function GuidanceApp({ slug }: GuidanceAppProps) {
  const route = slug?.[0] ?? "";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 dark">
      {route === "" && <Landing />}
      {route === "onboarding" && <Onboarding />}
      {route === "questionnaire" && <Questionnaire />}
      {route === "results" && <Results />}
      {route === "chaside" && <ChasideTest />}
      {route === "dropout-risk" && <DropoutRisk />}
      {route === "dashboard" && <Dashboard />}
      {!["", "onboarding", "questionnaire", "chaside", "results", "dropout-risk", "dashboard"].includes(route) && <NotFound />}
    </div>
  );
}
