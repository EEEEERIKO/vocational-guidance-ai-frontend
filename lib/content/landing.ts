export type BenefitItem = {
  title: string;
  description: string;
  icon: "verified" | "trendingDown" | "speed";
  iconColor: string;
};

export type StepItem = {
  title: string;
  description: string;
  icon: "evaluation" | "mapping" | "route";
  iconClass: string;
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "How it Works", href: "/how-it-works" },
  { label: "Testimonials", href: "/testimonials" },
];

export const howItWorksSteps: StepItem[] = [
  {
    title: "Evaluacion Profunda",
    description:
      "No es un test vocacional comun. Analizamos patrones cognitivos, intereses latentes y proyecciones de mercado en tiempo real.",
    icon: "evaluation",
    iconClass: "text-primary",
  },
  {
    title: "Mapeo Predictivo",
    description:
      "Nuestra IA cruza tus datos con miles de perfiles de exito para predecir tu tasa de satisfaccion en diferentes carreras.",
    icon: "mapping",
    iconClass: "text-secondary",
  },
  {
    title: "Plan de Carrera",
    description:
      "Recibe una hoja de ruta personalizada, recomendaciones de universidades y mentores alineados con tu perfil.",
    icon: "route",
    iconClass: "text-tertiary",
  },
];

export const benefitItems: BenefitItem[] = [
  {
    title: "Decisiones Basadas en Datos",
    description:
      "Elimina el sesgo emocional y las presiones externas con analisis objetivo.",
    icon: "verified",
    iconColor: "text-tertiary",
  },
  {
    title: "Reduce el Abandono",
    description:
      "Asegurate de que la carrera elegida sea la correcta desde el primer dia.",
    icon: "trendingDown",
    iconColor: "text-secondary",
  },
  {
    title: "Resultados Instantaneos",
    description:
      "Obten tu reporte detallado en menos de 15 minutos con nuestra IA.",
    icon: "speed",
    iconColor: "text-primary",
  },
];

export const students = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuArO3AifUHr493FdaOQW0Mqu-8YrXzGP5WKnvYWmEoZfolJeijUZEzNaRRdIyBltZPDdK-MkEWztEAvspm0MLCWVKzoWzAxWpu-medUTpBNfjmhkv2ZBTfY9N_35N2tmr0ZhglEr8eCkirT15eiEa1KWjHg7LUgVHzsXHBeHecNjeeYkE8H7Keohl_wZKHzRUMxTVhd2cfyTsMEhsla3cRvyOGL231VTVZelcHdpjkXAI9Ok-Upb9nEbAph60Bp3LUvkTS0hVpmTpL-",
    alt: "Estudiante sonriendo en retrato universitario",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoVqPiZ9qhd8bJZQWe3Rj8tlDiLC5wt9-Ddm19sw5L21tIWMRgNbeWCqoRRZkGnxQEfujVurpW7zqE8TZxswFe0IK0Vpihuor6Kh_UI1hmFm2AWWqvBsD3o6-dxmPKCN9Ug2UWYz_7BqM1RfteymG4g_XVbdEwhFVxXqzMc3wqGFgVCTAyfr5fc_8Ftc1rU7VZIJEgRum4AkYJ9itehS14t93qs33gNEaoz9i-8muT5MPxsE8wzyxclb7Apz8h-1zKlP446yR8_Ul9",
    alt: "Estudiante con gafas mirando a camara",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKJZS00ieopzB-XU5nNJIoTK7yKZGNY_oM8TQdgdYMHwIFjpAbTo4IypXZ1JhTHQRdAi0oVjieihhamdBiWZUQ01KRAEO3dJKuWjY2bYNL4xF5wpZLXsOtWBy1L-lL-7ukhyH-MOEnvYAgLFWMgoyA3avKqX7t_EUkKRwfvjfSiNAUUDBBAl9ghOqGQrYq80kqABsWsYwAo0FnuhlYVUmwVmxKW6ic1LJS4EOF8BnwTRvrfYNqw0IyWbr3qXYWiOfLSBhBPKb3wh7k",
    alt: "Estudiante en biblioteca",
  },
];
