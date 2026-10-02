import Link from "next/link";

export function AuthBrand() {
  return (
    <Link className="auth-brand" href="/" aria-label="Volver al inicio">
      <span className="auth-brand-mark">
        <svg viewBox="0 0 34 34" aria-hidden="true">
          <path d="M4.5 25.5 11.7 14l4.1 5.4 4.1-7L29.5 25.5h-25Z" fill="currentColor" opacity=".18" />
          <path d="m17 5.5 2.8 8.8L17 20l-2.8-5.7L17 5.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="17" cy="14.3" r="1.8" fill="currentColor" />
          <path d="M8 27c2.8-3.7 5.4-2.6 7.2-5.5 1-1.6 1.4-3.1 1.8-4.8.5 2.5 1.1 4.2 2.7 5.5 1.7 1.4 3.8 1.7 6.3 4.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
      <span><strong>Brújula</strong><small>Orientación universitaria</small></span>
    </Link>
  );
}

export function AuthLandscape({ mode }: { mode: "login" | "register" }) {
  return (
    <div className="auth-landscape">
      <svg viewBox="0 0 700 760" preserveAspectRatio="xMidYMid slice" aria-label="Un sendero de montaña representa el comienzo de tu recorrido">
        <defs>
          <linearGradient id={`authSky-${mode}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={mode === "login" ? "#bcdcd7" : "#d6e6df"} /><stop offset="1" stopColor="#eee7c9" /></linearGradient>
          <linearGradient id={`authMountain-${mode}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#547b6e" /><stop offset="1" stopColor="#244e43" /></linearGradient>
        </defs>
        <rect width="700" height="760" rx="30" fill={`url(#authSky-${mode})`} />
        {mode === "login" ? <>
          <circle cx="528" cy="126" r="58" fill="#f2d797" /><g fill="#fff" opacity=".55"><path d="M80 150c18-31 61-29 76 3 30-11 55 5 59 30H46c4-23 14-34 34-33Z" /><path d="M455 235c13-22 44-21 55 2 21-8 40 3 43 21H431c3-16 10-24 24-23Z" /></g>
          <path d="M0 386 115 244l74 82 108-174 130 169 93-125 105 121 75-92v535H0V386Z" fill="#9eb5aa" /><path d="m297 152 48 63-34-16-18 25-27-21-30 27 61-78Zm223 44 39 50-28-11-14 20-22-18-21 17 46-58Z" fill="#edf0dc" /><path d="M0 478 126 354l92 105 104-113 115 112 91-86 88 81 84-88v395H0V478Z" fill={`url(#authMountain-${mode})`} /><path d="M0 565c120-62 220-21 310-49 113-36 205 3 390 46v198H0V565Z" fill="#dfe3c7" />
          <path d="M366 760c-20-76 91-91 73-168-11-46-77-55-57-112 12-35 55-44 67-81" fill="none" stroke="#d7a565" strokeWidth="75" strokeLinecap="round" /><path d="M366 760c-20-76 91-91 73-168-11-46-77-55-57-112 12-35 55-44 67-81" fill="none" stroke="#f1d199" strokeWidth="46" strokeLinecap="round" />
          <g transform="translate(427 365)"><circle cx="22" cy="22" r="21" fill="#fffaf0" stroke="#7453a6" strokeWidth="3" /><circle cx="22" cy="22" r="8" fill="#7453a6" /></g><g transform="translate(130 505)"><path d="M56 42v67" stroke="#70503b" strokeWidth="10" strokeLinecap="round" /><path d="M53 3H13L0 23l13 20h40c4 0 7-3 7-7V10c0-4-3-7-7-7Z" fill="#fffaf0" /><text x="30" y="27" textAnchor="middle" fill="#7453a6" fontSize="10" fontWeight="700">CONTINUAR</text></g><g transform="translate(289 611)" stroke="#173f37" strokeWidth="7" strokeLinecap="round"><path d="M10 29C-1 34-4 52 3 67l11-5V34l-4-5Z" fill="#7453a6" stroke="none" /><circle cx="23" cy="13" r="10" fill="#d7a565" stroke="none" /><path d="M23 26v39m0-22L6 56m17-13 18 12M23 65 8 88m15-23 18 23" /><path d="M13 35c7 0 10 5 10 13" stroke="#7453a6" strokeWidth="4" /></g><g className="auth-contours" fill="none" stroke="#fff" opacity=".18"><path d="M40 660c112-59 203-19 285-1s170 19 335-31" /><path d="M14 700c124-60 223-18 310 2s179 18 350-34" /></g>
        </> : <>
          <circle cx="350" cy="347" r="278" fill="#e4e8d1" /><circle cx="350" cy="347" r="226" fill="none" stroke="#bdc8b6" strokeWidth="2" /><circle cx="350" cy="347" r="166" fill="none" stroke="#bdc8b6" strokeWidth="2" /><g fill="none" stroke="#9eb2a6" strokeWidth="2" opacity=".7"><path d="M101 286c65-83 140-62 187-110s131-58 205-6 90 120 117 190" /><path d="M88 330c72-87 156-67 209-117s142-60 221-4 97 129 119 201" /><path d="M109 443c84 72 168 33 241 57s151 70 238-1" /></g>
          <path d="M166 607c-2-78 98-66 108-139 8-59-66-82-20-135 37-42 101-9 139-56 32-39 12-91 63-127" fill="none" stroke="#fffaf0" strokeWidth="39" strokeLinecap="round" /><path d="M166 607c-2-78 98-66 108-139 8-59-66-82-20-135 37-42 101-9 139-56 32-39 12-91 63-127" fill="none" stroke="#d7a565" strokeWidth="5" strokeDasharray="10 13" strokeLinecap="round" /><path d="M254 333c-61-14-104 3-153 45M393 277c65 7 111 37 154 91" fill="none" stroke="#b39d80" strokeWidth="4" strokeDasharray="8 12" />
          <g transform="translate(131 570)"><circle cx="35" cy="35" r="33" fill="#7453a6" /><circle cx="35" cy="35" r="19" fill="none" stroke="#fff" opacity=".55" /><circle cx="35" cy="35" r="6" fill="#fff" /></g><g fill="#315e51"><path d="m417 185 42-75 43 75h-85Z" /><path d="m478 206 33-58 34 58h-67Z" /><path d="m100 408 29-53 30 53h-59Z" /></g><g fill="#fffaf0" stroke="#7453a6" strokeWidth="3"><circle cx="456" cy="150" r="17" /><circle cx="548" cy="368" r="17" /><circle cx="103" cy="378" r="17" /></g><g fill="#7453a6" fontSize="14" fontWeight="700" textAnchor="middle"><text x="456" y="155">?</text><text x="548" y="373">?</text><text x="103" y="383">?</text></g>
          <g transform="translate(528 86)"><circle cx="57" cy="57" r="54" fill="#fffaf0" stroke="#7453a6" strokeWidth="3" /><path d="m57 17 12 40-12 40-12-40 12-40Z" fill="#7453a6" /><circle cx="57" cy="57" r="7" fill="#fffaf0" /><text x="57" y="13" textAnchor="middle" fill="#173f37" fontSize="10" fontWeight="700">N</text></g><g transform="translate(252 610)"><path d="M0 75V0" stroke="#70503b" strokeWidth="9" strokeLinecap="round" /><path d="M4 5h116l18 19-18 20H4V5Z" fill="#fffaf0" /><text x="61" y="29" textAnchor="middle" fill="#7453a6" fontSize="11" fontWeight="700">NUEVO MAPA</text></g>
        </>}
      </svg>
      <div className="auth-illustration-copy"><span><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="m15.7 8.3-2.1 5.3-5.3 2.1 2.1-5.3 5.3-2.1Z" /></svg></span><div><small>{mode === "login" ? "Tu mapa te espera" : "Un recorrido propio"}</small><strong>{mode === "login" ? "Retoma el camino donde lo dejaste." : "Cada gran ruta comienza con un primer paso."}</strong></div></div>
    </div>
  );
}
