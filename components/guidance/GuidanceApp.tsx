"use client";

import { Dashboard } from "@/components/guidance/pages/Dashboard";
import { ChasideTest } from "@/components/guidance/pages/ChasideTest";
import { DropoutRisk } from "@/components/guidance/pages/DropoutRisk";
import { Landing } from "@/components/guidance/pages/Landing";
import { NotFound } from "@/components/guidance/pages/NotFound";
import { Onboarding } from "@/components/guidance/pages/Onboarding";
import { Questionnaire } from "@/components/guidance/pages/Questionnaire";
import { Results } from "@/components/guidance/pages/Results";
import { AssessmentFeedback } from "@/components/guidance/pages/AssessmentFeedback";

type GuidanceAppProps = { slug?: string[] };

export function GuidanceApp({ slug }: GuidanceAppProps) {
  const route = slug?.[0] ?? "";
  const routes = ["", "onboarding", "questionnaire", "chaside", "results", "feedback", "dropout-risk", "dashboard"];
  const appShellClass = route === "dashboard"
    ? "dashboard-app-shell"
    : route === "chaside"
      ? "chaside-app-shell"
      : route === "feedback"
        ? "feedback-app-shell"
        : "min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 dark";

  return <div className={appShellClass}>
    {route === "" && <Landing />}
    {route === "onboarding" && <Onboarding />}
    {route === "questionnaire" && <Questionnaire />}
    {route === "results" && <Results />}
    {route === "feedback" && <AssessmentFeedback />}
    {route === "chaside" && <ChasideTest />}
    {route === "dropout-risk" && <DropoutRisk />}
    {route === "dashboard" && <Dashboard />}
    {!routes.includes(route) && <NotFound />}
  </div>;
}
