"use client";

export default function FeedbackFooterButton() {
  return (
    <button
      onClick={() => window.dispatchEvent(new CustomEvent('app:open-feedback'))}
      className="text-xs text-slate-400 underline underline-offset-2 hover:text-white"
    >
      Evaluación de la app
    </button>
  );
}
