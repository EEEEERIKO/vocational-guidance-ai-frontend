"use client";

import { useEffect, useState } from "react";
import { useNavigate } from "@/components/guidance/react-router-shim";
import { ArrowRight, MessageSquare } from "lucide-react";
import { dismissFeedbackPrompt } from "@/lib/feedbackEligibility";

type Invitation = { context: "ADAPTIVE_ASSESSMENT" | "ICFES" | "CHASIDE" | "PLATFORM_GENERAL"; assessmentId?: string; title?: string; description?: string };
export function FeedbackPrompt() {
  const navigate = useNavigate();
  const [invitation, setInvitation] = useState<Invitation | null>(null);
  useEffect(() => { const open = (event: Event) => setInvitation((event as CustomEvent<Invitation>).detail); const manual = () => setInvitation({ context: "PLATFORM_GENERAL" }); window.addEventListener("app:feedback-invitation", open); window.addEventListener("app:open-feedback", manual); return () => { window.removeEventListener("app:feedback-invitation", open); window.removeEventListener("app:open-feedback", manual); }; }, []);
  if (!invitation) return null;
  return <aside className="feedback-prompt" role="dialog" aria-labelledby="feedback-prompt-title">
    <div className="feedback-prompt-card">
      <div className="feedback-prompt-icon"><MessageSquare size={21} /></div>
      <div className="feedback-prompt-copy">
        <span className="feedback-prompt-overline">Tu opinión cuenta</span>
        <h2 id="feedback-prompt-title">{invitation.title ?? "¿Qué te llevas de esta experiencia?"}</h2>
        <p>{invitation.description ?? "Tu experiencia nos ayuda a entender qué funciona y qué podemos mejorar."}</p>
      </div>
      <div className="feedback-prompt-actions">
        <button type="button" className="feedback-prompt-primary" onClick={() => { setInvitation(null); navigate("/feedback"); }}>Evaluar ahora <ArrowRight size={16} /></button>
        <button type="button" className="feedback-prompt-dismiss" onClick={() => { dismissFeedbackPrompt(invitation.context, invitation.assessmentId); setInvitation(null); }}>Ahora no</button>
      </div>
    </div>
  </aside>;
}
