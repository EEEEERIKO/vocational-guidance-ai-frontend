"use client";

import { useEffect, useMemo, useState } from "react";
import { runEngineAudit, type AuditCheck, type AuditStatus } from "@/vocational/audit/engineAudit";
import { getBackendAuditVerification, type BackendAuditVerification } from "@/lib/auditApi";

const STATUS_LABEL: Record<AuditStatus, string> = {
  pass: "Cumple",
  warning: "Revisar",
  fail: "Falla",
};

const STATUS_STYLE: Record<AuditStatus, string> = {
  pass: "border-emerald-200 bg-emerald-50 text-emerald-800",
  warning: "border-amber-200 bg-amber-50 text-amber-800",
  fail: "border-rose-200 bg-rose-50 text-rose-800",
};

function CheckCard({ check }: { check: AuditCheck }) {
  return (
    <article className="rounded-2xl border border-[rgba(23,63,55,.12)] bg-[#fffdf7] p-5 shadow-[0_12px_30px_rgba(23,63,55,.06)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.14em] text-[#7453a6]">{check.id}</p>
          <h2 className="mt-2 text-lg font-bold text-[#173f37]">{check.title}</h2>
        </div>
        <span className={`shrink-0 rounded-full border px-3 py-1 text-xs font-bold ${STATUS_STYLE[check.status]}`}>
          {STATUS_LABEL[check.status]}
        </span>
      </div>
      <p className="mt-4 text-2xl font-bold text-[#173f37]">{check.metric}</p>
      <p className="mt-3 text-sm leading-6 text-[rgba(23,63,55,.72)]">{check.explanation}</p>
      <div className="mt-4 rounded-xl bg-[#f1f3e7] p-3 text-sm leading-6 text-[rgba(23,63,55,.68)]">
        <strong className="text-[#173f37]">Evidencia:</strong> {check.evidence}
      </div>
    </article>
  );
}

export default function AuditPage() {
  const [run, setRun] = useState(0);
  const [backendAudit, setBackendAudit] = useState<BackendAuditVerification | null>(null);
  const [backendAuditError, setBackendAuditError] = useState(false);
  const report = useMemo(() => runEngineAudit(), [run]);

  useEffect(() => {
    getBackendAuditVerification().then(setBackendAudit).catch(() => setBackendAuditError(true));
  }, [run]);

  return (
    <main className="min-h-screen bg-[#f8f5eb] px-5 py-10 text-[#173f37] sm:px-8 lg:px-14">
      <div className="mx-auto max-w-6xl">
        <header className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#7453a6]">Auditoría reproducible</p>
          <h1 className="mt-4 text-4xl font-bold tracking-[-.05em] sm:text-6xl">¿El motor toma decisiones estables?</h1>
          <p className="mt-5 text-base leading-7 text-[rgba(23,63,55,.72)] sm:text-lg">
            Esta página ejecuta comprobaciones sobre el motor adaptativo que selecciona preguntas y calcula el mapa vocacional. Cada tarjeta muestra una propiedad, el resultado de la prueba y la evidencia observada.
          </p>
        </header>

        <section className="mt-8 grid gap-4 sm:grid-cols-3" aria-label="Resumen de auditoría">
          <div className="rounded-2xl bg-[#315e51] p-5 text-white"><p className="text-sm opacity-75">Pruebas cumplidas</p><strong className="mt-2 block text-4xl">{report.summary.passed}</strong></div>
          <div className="rounded-2xl bg-[#d7a565] p-5 text-[#173f37]"><p className="text-sm opacity-75">Para revisar</p><strong className="mt-2 block text-4xl">{report.summary.warnings}</strong></div>
          <div className="rounded-2xl bg-[#7453a6] p-5 text-white"><p className="text-sm opacity-75">Fallas detectadas</p><strong className="mt-2 block text-4xl">{report.summary.failed}</strong></div>
        </section>

        <section className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[rgba(23,63,55,.12)] bg-[#e5e8d1] p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.14em] text-[#7453a6]">Alcance</p>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-[rgba(23,63,55,.75)]">{report.scope} La ejecución no usa datos personales ni consulta la API de IA.</p>
          </div>
          <button type="button" onClick={() => setRun((value) => value + 1)} className="rounded-xl bg-[#7453a6] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#5b3c8d]">Ejecutar de nuevo</button>
        </section>

        <section className="mt-8 grid gap-5 lg:grid-cols-2" aria-label="Resultados de las pruebas">
          {report.checks.map((check) => <CheckCard check={check} key={check.id} />)}
        </section>

        <section className="mt-8 rounded-2xl border border-[rgba(116,83,166,.24)] bg-[#f4edf9] p-6" aria-label="Pilares de blindaje de la IA">
          <p className="text-xs font-bold uppercase tracking-[.14em] text-[#7453a6]">Blindaje de IA</p>
          <h2 className="mt-2 text-2xl font-bold text-[#173f37]">Cuatro pilares activos en el backend</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {report.aiGuardrails.map((guardrail) => (
              <div className="rounded-xl border border-[rgba(116,83,166,.18)] bg-[#fffdf7] p-4" key={guardrail.id}>
                <div className="flex items-center gap-2"><span className="rounded-full bg-[#7453a6] px-2 py-1 text-xs font-bold text-white">{guardrail.id}</span><strong className="text-sm text-[#173f37]">{guardrail.title}</strong></div>
                <p className="mt-3 text-sm leading-6 text-[rgba(23,63,55,.7)]">{guardrail.evidence}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs leading-5 text-[rgba(23,63,55,.62)]">La temperatura baja la variabilidad, pero no convierte un modelo generativo en una fuente matemática. La aplicación conserva los datos verificados y debe tratar la respuesta de IA como una explicación, no como el cálculo oficial.</p>
        </section>

        <section className="mt-8 rounded-2xl border border-[rgba(23,63,55,.12)] bg-[#fffdf7] p-6" aria-label="Verificación ICFES y contrato IA">
          <p className="text-xs font-bold uppercase tracking-[.14em] text-[#7453a6]">Verificación backend</p>
          <h2 className="mt-2 text-2xl font-bold text-[#173f37]">Lectura ICFES y fidelidad de la IA</h2>
          {backendAudit ? <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className={`rounded-xl border p-4 ${backendAudit.icfesParser.status === "pass" ? "border-emerald-200 bg-emerald-50" : "border-rose-200 bg-rose-50"}`}>
              <strong className="text-[#173f37]">{backendAudit.icfesParser.status === "pass" ? "✓" : "!"} Parser ICFES Saber 11</strong>
              <p className="mt-2 text-sm leading-6 text-[rgba(23,63,55,.72)]">{backendAudit.icfesParser.metric}. {backendAudit.icfesParser.evidence}</p>
              <p className="mt-2 text-xs text-[rgba(23,63,55,.62)]">Caso controlado: {backendAudit.icfesParser.extracted.globalScore}/500 · percentil {backendAudit.icfesParser.extracted.globalPercentile}.</p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <strong className="text-[#173f37]">✓ IA con contrato de interpretación</strong>
              <p className="mt-2 text-sm leading-6 text-[rgba(23,63,55,.72)]">Temperatura {backendAudit.aiInterpretation.temperature}. {backendAudit.aiInterpretation.evidence}</p>
              <p className="mt-2 text-xs text-[rgba(23,63,55,.62)]">Registro: {backendAudit.aiInterpretation.guardrailVersion}.</p>
            </div>
          </div> : <p className="mt-4 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">{backendAuditError ? "No fue posible consultar la verificación del backend. El resultado no se marca como aprobado." : "Consultando la verificación ejecutable del backend…"}</p>}
        </section>

        <section className="mt-8 rounded-2xl border border-[rgba(23,63,55,.12)] bg-[#fffdf7] p-6 text-sm leading-7 text-[rgba(23,63,55,.72)]">
          <h2 className="text-xl font-bold text-[#173f37]">Cómo interpretar esta demostración</h2>
          <p className="mt-3">“Cumple” significa que la propiedad se observó en esta ejecución controlada. “Revisar” indica una señal que merece análisis adicional; no equivale automáticamente a un error. Esta página no sustituye una validación psicométrica con participantes, confiabilidad test–retest real, validez de constructo ni revisión ética.</p>
          <p className="mt-3">Los informes de referencia también señalan riesgos en el motor heurístico CHASIDE del backend. Es una capa distinta de este test adaptativo y deberá auditarse con su propio conjunto de entradas y pruebas antes de afirmar que ambos motores están validados.</p>
          <p className="mt-4 text-xs text-[rgba(23,63,55,.55)]">Última ejecución: {new Date(report.generatedAt).toLocaleString("es-CO")}</p>
        </section>
      </div>
    </main>
  );
}
