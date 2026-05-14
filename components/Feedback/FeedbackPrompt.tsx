"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/guidance/ui/button";
import { Textarea } from "@/components/guidance/ui/textarea";
import { api } from "@/lib/api";

export function FeedbackPrompt() {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const storageKey = "appFeedbackPromptShown";

  useEffect(() => {
    function handler(e: any) {
      const already = window.localStorage.getItem(storageKey);
      if (already) return;
      setOpen(true);
      // mark as shown once
      window.localStorage.setItem(storageKey, "1");
    }

    function openDirect() {
      setOpen(true);
    }

    window.addEventListener("app:show-feedback-prompt", handler as EventListener);
    window.addEventListener("app:open-feedback", openDirect as EventListener);

    return () => {
      window.removeEventListener("app:show-feedback-prompt", handler as EventListener);
      window.removeEventListener("app:open-feedback", openDirect as EventListener);
    };
  }, []);

  async function submit() {
    if (sending) return;
    setSending(true);
    try {
      await api.post("/feedback", { source: "APP_PROMPT", rating, message });
      setOpen(false);
      setRating(null);
      setMessage("");
    } catch (e) {
      // ignore for now
    } finally {
      setSending(false);
    }
  }

  return open ? (
    <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-slate-900 p-6 shadow-xl">
        <h3 className="text-lg font-semibold text-white">¿Nos ayudas a mejorar la app?</h3>
        <p className="mt-2 text-sm text-slate-300">Tu opinión es valiosa. Responde rápido o deja un comentario.</p>

        <div className="mt-4 flex gap-2">
          {[5,4,3,2,1].map((n) => (
            <button
              key={n}
              onClick={() => setRating(n)}
              className={`rounded-full px-3 py-1 text-sm ${rating===n? 'bg-primary text-white':'bg-surface-container-high text-white/80'}`}>
              {n}
            </button>
          ))}
        </div>

        <div className="mt-4">
          <Textarea value={message} onChange={(e:any) => setMessage(e.target.value)} placeholder="¿Qué podríamos mejorar? (opcional)" />
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setOpen(false)}>Cerrar</Button>
          <Button onClick={submit} disabled={sending}>
            {sending ? 'Enviando...' : 'Enviar feedback'}
          </Button>
        </div>
      </div>
    </div>
  ) : null;
}
