export type Pillar = {
  title: string;
  description: string;
  tone: "primary" | "secondary" | "tertiary";
  icon: "evaluation" | "mapping" | "plan";
};

export type TechCard = {
  tag?: string;
  title: string;
  description: string;
  icon?: "monitoring";
};

export type FaqItem = {
  question: string;
  answer: string;
  tone: "primary" | "secondary" | "tertiary";
};

export const howItWorksHero = {
  title: "Como funciona la Inteligencia de OrientaAI",
  description:
    "Combinamos modelos avanzados de lenguaje con bases de datos del mercado laboral global para trazar el camino educativo mas preciso jamas creado. No es solo un test; es ciencia de datos aplicada a tu proposito.",
};

export const pillars: Pillar[] = [
  {
    title: "Evaluacion Profunda",
    description:
      "Analizamos mas de 200 variables cognitivas, rasgos de personalidad y areas de interes latentes a traves de una interfaz conversacional inteligente.",
    tone: "primary",
    icon: "evaluation",
  },
  {
    title: "Mapeo Predictivo",
    description:
      "Nuestra IA cruza tu perfil con millones de trayectorias profesionales reales y tendencias del mercado para identificar las carreras con mayor potencial de exito.",
    tone: "secondary",
    icon: "mapping",
  },
  {
    title: "Plan de Carrera",
    description:
      "Recibes un roadmap interactivo con universidades recomendadas, becas disponibles y una conexion directa con mentores especializados en tu area.",
    tone: "tertiary",
    icon: "plan",
  },
];

export const technologyCards = {
  main: {
    tag: "Neural Mapping",
    title: "Arquitectura de Decision Neuronal",
    description:
      "Utilizamos modelos de redes neuronales que evolucionan con cada interaccion, aprendiendo de las decisiones de miles de estudiantes exitosos para refinar tu recomendacion.",
  } satisfies TechCard,
  side: {
    title: "Real-time Market Data",
    description:
      "Analisis diario de ofertas laborales y tendencias de habilidades emergentes a nivel global.",
    icon: "monitoring",
  } satisfies TechCard,
  quote: {
    title: "Integridad Algoritmica",
    description:
      '"El futuro no es algo que sucede, es algo que disenas con los datos correctos."',
  } satisfies TechCard,
};

export const technologyStats = [
  { label: "Precision", value: "99%", tone: "primary" as const },
  { label: "Perfiles", value: "50k+", tone: "secondary" as const },
];

export const faqItems: FaqItem[] = [
  {
    question: "Los resultados estan sesgados por universidades patrocinadas?",
    answer:
      "Absolutamente no. OrientaAI opera de forma independiente; nuestras recomendaciones se basan estrictamente en la compatibilidad algoritmica y el potencial de mercado, no en acuerdos comerciales.",
    tone: "primary",
  },
  {
    question: "Que tan segura esta mi informacion personal?",
    answer:
      "Tus datos estan encriptados bajo estandares bancarios. Solo tu y los mentores que decidas contactar tendran acceso a tu perfil detallado.",
    tone: "secondary",
  },
  {
    question: "Puedo cambiar de opinion despues de recibir mi plan?",
    answer:
      "El plan es dinamico. Puedes reajustar tus preferencias en cualquier momento y la IA recalculara instantaneamente nuevas trayectorias.",
    tone: "tertiary",
  },
];

export const finalCta = {
  title: "Listo para ver tu futuro con claridad?",
  description:
    "Unete a miles de estudiantes que ya han encontrado su proposito real mediante la inteligencia aplicada.",
  action: "Comenzar mi viaje",
};

export const technologyVisualImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDEYl9xEP74kDHhnMY6IhAWnPu6XKQPhX8r6_rsVyBGbThu-LL1-MveXGyIUZ4NlzpoX1aCPE6SZgDZqHDuPI7pOgh-iJq_I8hWX7GrsORiXwMpzdY5-EXA7q0JhY3JzxYidu---JrQWAmrbZRh3NYQR27c1EV-B3cO36XzYoex3dKMvCsDk-LGJkpWmE2w9JlubF9e3NnN_sNeaRXQEXRYYpfaCKJE__bFAxq90nvneWSBXn_E420Ryk18uKMqtAFYP-pMejvSr_Si";
