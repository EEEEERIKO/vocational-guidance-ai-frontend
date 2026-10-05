import { useNavigate } from "@/components/guidance/react-router-shim";
import { ArrowRight, Compass, Route } from "lucide-react";
import { Button } from "@/components/guidance/ui/button";
import { startNewVocationalTest } from "@/components/guidance/pages/Questionnaire";

export function Onboarding() {
  const navigate = useNavigate();
  const startAssessment = () => { startNewVocationalTest(); navigate("/questionnaire"); };

  return <main className="onboarding-intro">
    <button className="intro-back" type="button" onClick={() => navigate("/")}>← Volver</button>
    <section className="intro-screen">
      <div className="intro-map">
        <svg viewBox="0 0 620 620" role="img" aria-label="Mapa con varios caminos por descubrir">
          <circle cx="310" cy="310" r="240" fill="#e5e8cf" /><circle cx="310" cy="310" r="193" fill="none" stroke="#c9cdb4" /><circle cx="310" cy="310" r="135" fill="none" stroke="#c9cdb4" />
          <path d="M143 516c61-79 121-49 137-116 15-60-44-94-6-151 34-51 113-34 117-106" fill="none" stroke="#fff9ec" strokeWidth="44" strokeLinecap="round" />
          <path className="intro-route" d="M143 516c61-79 121-49 137-116 15-60-44-94-6-151 34-51 113-34 117-106" fill="none" stroke="#d5a65f" strokeWidth="4" strokeDasharray="8 12" strokeLinecap="round" />
          <path d="M273 249c61 18 102 2 152-49M280 399c68 8 117 33 156 84" fill="none" stroke="#b7ac94" strokeWidth="3" strokeDasharray="7 11" />
          <g transform="translate(114 477)"><circle cx="30" cy="30" r="28" fill="#7352a3" /><circle cx="30" cy="30" r="17" fill="none" stroke="#fff" opacity=".6" /><circle cx="30" cy="30" r="5" fill="#fff" /></g>
          <g fill="#345e51"><path d="m355 160 40-68 40 68h-80Z" /><path d="m409 176 30-51 30 51h-60Z" /></g>
          <g className="unknown-points"><circle cx="428" cy="198" r="19" fill="#fff" /><text x="428" y="205" textAnchor="middle">?</text><circle cx="441" cy="483" r="19" fill="#fff" /><text x="441" y="490" textAnchor="middle">?</text></g>
        </svg>
        <div className="you-are-here"><span /><small>Tu punto de partida</small></div>
      </div>
      <div className="intro-copy">
        <span className="overline">Antes de comenzar</span>
        <h1>Primero,<br /><em>orientémonos.</em></h1>
        <p>Durante este recorrido explorarás diferentes situaciones, actividades y entornos. Tus elecciones nos ayudarán a construir una visión de tus preferencias.</p>
        <ul>
          <li><span><Compass size={18} /></span><div><strong>Elige lo que se parezca más a ti</strong><small>No lo que creas que “deberías” elegir.</small></div></li>
          <li><span><Route size={18} /></span><div><strong>Todos los caminos son válidos</strong><small>Puedes cambiar de dirección cuando quieras.</small></div></li>
        </ul>
        <Button className="intro-primary-button" type="button" onClick={startAssessment}>Ubicarme en el mapa <ArrowRight size={17} /></Button>
      </div>
    </section>
  </main>;
}
