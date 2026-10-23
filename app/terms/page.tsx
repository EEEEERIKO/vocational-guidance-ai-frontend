import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="legal-page">
      <div className="legal-shell">
        <Link className="legal-back" href="/login">← Volver al registro</Link>
        <article className="legal-content">
          <span className="overline">Orientación vocacional</span>
          <h1>Términos y condiciones</h1>
          <p className="legal-date">Versión 2026-10-23</p>

          <h2>1. ¿Para qué existe esta aplicación?</h2>
          <p>Esta aplicación acompaña a cada persona en la exploración de sus intereses, habilidades y posibles caminos de formación. Sus resultados son una orientación para reflexionar y no reemplazan el acompañamiento de un profesional, una institución educativa ni una decisión personal.</p>

          <h2>2. Uso de los datos</h2>
          <p>Los datos que compartas se usan para ofrecer las funciones de la plataforma, guardar tu recorrido y realizar análisis investigativos y académicos relacionados con la orientación vocacional. No se venden ni se usan para publicidad personalizada, para perjudicarte o para tomar decisiones injustas sobre ti.</p>

          <h2>3. Privacidad y protección</h2>
          <p>Tratamos tus datos con medidas razonables de seguridad y limitamos su acceso a las personas y servicios que necesitan utilizarlos para operar el proyecto. Respetamos tu privacidad y no solicitamos información que no sea necesaria para el propósito de la aplicación.</p>

          <h2>4. Respeto y trato digno</h2>
          <p>El proyecto promueve un trato respetuoso, sin discriminación, maltrato ni uso de la información para causar daño. Si detectas un problema o tienes una inquietud sobre tus datos, puedes comunicarlo al equipo responsable de la aplicación.</p>

          <h2>5. Tu decisión y tus derechos</h2>
          <p>Compartir tus datos y participar es una decisión voluntaria. Puedes dejar de usar la aplicación y solicitar orientación sobre tus datos a través de los canales definidos por el proyecto. Cuando actualicemos estas condiciones, mostraremos una nueva versión para que puedas revisarla.</p>

          <h2>6. Aceptación</h2>
          <p>Al marcar la casilla de aceptación confirmas que leíste estas condiciones y que comprendes el uso descrito. Guardaremos la fecha y la versión aceptada como constancia de tu consentimiento.</p>
        </article>
      </div>
    </main>
  );
}
