"use client";

import { useEffect, useState } from "react";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { ArrowRight, MessageSquare } from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { dismissFeedbackPrompt } from "@/lib/feedbackEligibility";

type Invitation = { context: "ADAPTIVE_ASSESSMENT" | "ICFES" | "CHASIDE" | "PLATFORM_GENERAL"; assessmentId?: string; title?: string; description?: string };
export function FeedbackPrompt() {
  const navigate = useNavigate();
  const [invitation, setInvitation] = useState<Invitation | null>(null);
  useEffect(() => { const open = (event: Event) => setInvitation((event as CustomEvent<Invitation>).detail); const manual = () => setInvitation({ context: "PLATFORM_GENERAL" }); window.addEventListener("app:feedback-invitation", open); window.addEventListener("app:open-feedback", manual); return () => { window.removeEventListener("app:feedback-invitation", open); window.removeEventListener("app:open-feedback", manual); }; }, []);
  if (!invitation) return null;
  return <div className="fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-md"><div className="rounded-3xl border border-cyan-300/20 bg-slate-900/95 p-5 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl"><MessageSquare className="h-7 w-7 text-cyan-200" /><h2 className="mt-3 text-lg font-bold text-white">{invitation.title ?? "¿Qué te llevas de esta experiencia?"}</h2><p className="mt-1 text-sm text-purple-100/70">{invitation.description ?? "Tu experiencia nos ayuda a entender qué funciona y qué podemos mejorar."}</p><div className="mt-4 flex flex-wrap gap-3"><Button onClick={() => { setInvitation(null); navigate("/feedback"); }} className="bg-cyan-300 text-slate-950">Evaluar ahora <ArrowRight className="ml-2 h-4 w-4" /></Button><Button variant="ghost" onClick={() => { dismissFeedbackPrompt(invitation.context, invitation.assessmentId); setInvitation(null); }} className="text-purple-100/70 hover:bg-white/10 hover:text-white">Ahora no</Button></div></div></div>;
}
