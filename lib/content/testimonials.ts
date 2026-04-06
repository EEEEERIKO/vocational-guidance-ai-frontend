export type Metric = {
  value: string;
  label: string;
  tone: "primary" | "secondary" | "tertiary";
};

export type Testimonial = {
  track: string;
  quote: string;
  name: string;
  institution: string;
  image: string;
};

export type Mentor = {
  name: string;
  role: string;
  quote: string;
  image: string;
  tone: "primary" | "secondary" | "tertiary";
};

export const heroContent = {
  title: "Historias de Exito",
  description:
    "Descubre como la inteligencia artificial de OrientaAI ha transformado el futuro academico de miles de estudiantes en toda Latinoamerica.",
};

export const metrics: Metric[] = [
  { value: "10k+", label: "Carreras Encontradas", tone: "primary" },
  { value: "92%", label: "Satisfaccion Estudiantil", tone: "tertiary" },
  { value: "15%", label: "Reduccion de Abandono", tone: "secondary" },
];

export const featuredTestimonial: Testimonial = {
  track: "Ingenieria Biomedica",
  quote:
    '"Estaba completamente perdida entre medicina y diseno. OrientaAI analizo mis intereses y me mostro la Ingenieria Biomedica, una carrera que ni siquiera conocia. Hoy estoy en mi tercer ano y no podria estar mas feliz."',
  name: "Valeria Mendez",
  institution: "Universidad Nacional Autonoma",
  image:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDRMleKze27QPypykxHkeJht8vnHvHmIU3Fvhg33KTz3ubM-poRtl80hamajxLugWT9m30NQ9IZoZ8iKJWcbSdJWTJNXS54joj779QbPHcXbeSHgjtXJNfAK6poqAYIW-XUmXgVebLkFOiG_96I0Ho406ekf6zcMJvN3uzX6facaAvmfGQPZoqDgLpdmoxKJW2Db9a1u0RItsl25zUp6MgPegRzVaCjkpw33Cz8_v70IBegOjQXS_QEvlTUZ5cJFNwpieC6xSJq-2ep",
};

export const secondaryTestimonials: Testimonial[] = [
  {
    track: "Ciencias de Datos",
    quote:
      "La precision de los tests es asombrosa. Me ayudo a entender que mi pasion por las matematicas podia enfocarse en tecnologia de vanguardia.",
    name: "Mateo Rivera",
    institution: "ITAM",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCTHSCoMuZoTZGE5yFVIZtkaejDOoSgS731lyjQHIlqRhI14ms6ottssPdoOGiXbaqVh6tuipMHP6gO2yrZWoTPukC0mxR9QJTsv_P7HTpqYNZ8sEyllK2jI3eJMIVs-t6JG31JXITp-tBcqjKm8T_O8J4Q5JZ-6lB9PSBwCqz0w-_xVqnxy3bDtfSQZOhcUKi2Ox8QTcnnNQzLkxGcNEHmSjaWHOh7HW8tQFcTgkTh-SP5MtA1cbYP2DBiDl874XKzS-Y9nQcTs9Po",
  },
  {
    track: "Arquitectura Sostenible",
    quote:
      "Gracias a OrientaAI encontre la beca perfecta que se alineaba con mi perfil academico y mis necesidades economicas.",
    name: "Camila Torres",
    institution: "Universidad de Chile",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDqKb2PLGL3q6Db6zzFypPp7Tdsr4KvNuUvIHzeZv7we5Fawc1MTjTVTpA_Mh5HZ-eY2kBnjuzlYMGPzD1Sh3akN97usc38g3Ruw639aaK79kDxWI2URpcbLcVMqpFS-zyobbLVINUoci-MMYdgno7ppw79RAO9lYzz4PYq3VtDTyrBDvkW7538pb8NQY9TgGD1tpTkHj6lEUjU-rrY9jSa5lEXOm-nwY8I096unWWIJ0TWF7cYoDL211unG4pYS_hOn6lRp4ZthgHg",
  },
];

export const methodologySpotlight = {
  title: "La Inteligencia que Escucha",
  description:
    "No solo procesamos datos, entendemos suenos. Nuestro algoritmo esta disenado para detectar pasiones ocultas a traves de un dialogo fluido y natural.",
  action: "Ver metodologia",
  image:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCdezEicMWq7Ep6YkdwtZ1ygr7jjFZCLzHn08KNihCKr8YQYZFthokmLQ89BIcInld_HnUX6JmU1LXtLXmhGdxtlAp9Esc3ZoURFGfZYgga_XV0JVeHqdvLb2I0QSOdbmJ1ibwLAh0kYvsapTTc5fIqypw3QeKOmNPxM7P5ucxOMSJ48IbAj7MfpAE-Uf3lCGWoCP1rU_m-5uORGzToISqv3r34Xuomemte7O830DIhszxhew3UZyDXBXRb8xNWC-AT26O4H0jIBCUu",
};

export const mentors: Mentor[] = [
  {
    name: "Dr. Elena Ferran",
    role: "Ph.D. Psicopedagogia",
    quote:
      '"OrientaAI reduce el ruido. Permite que el estudiante llegue a la mentoria con una claridad que antes tardabamos meses en construir."',
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDfhW7okhM3PoYCL-G8M_LOV8MtfM3B8FkKbJ6OTYOI3dydX9LIDRjGioVz0fi-Rh4AMC9nrtzDVfi8-RmHN5LEOOZsWPf20DQnAKci9I0LXrz0ROen6RYcEXCyHMKM7d1hfaiTmQxCyRHMf-bmBaGi-0JN_7mcjcGTjmo_o04uQ4QRt3KyURXo5ughSCylTH3brmNnSozYi-6k1LxDh7PrkYxTlqpFD0RDy2J6iO_asiRQVX2nVHqNa4ALeqCgE6i8MmF-rSvdv6t1",
    tone: "primary",
  },
  {
    name: "Ing. Roberto K.",
    role: "Lead Career Coach",
    quote:
      '"La herramienta de mapeo de mercado laboral es revolucionaria para que los jovenes tomen decisiones basadas en realidad."',
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDQlF_ysxuPSO9cVA3SKZ67JFtOfyEZ1zJVKRywcU1nDUW5wHhBKCAq-iZquMXiciLKlGQV2UWKdVr3vSybnoO7n2qm1Cfd5Y9SaSO8OJSQ4CDse4lKTC5NK1t6QKIg9oX-pNBWupx5WbpU_MwjsfzyFPYHIKdpjbGV6YdP07Wc8RSqjlQfj24A_fJa72yQOxpC4wu3X5pzpiiUaDmlu3tfgmP_uI1prBI7-0kS3ZqwpoC6h8UEEM9ngKPEpmO0nJCgrFyY3sjmEW84",
    tone: "secondary",
  },
  {
    name: "Lic. Ana Sofia",
    role: "Orientadora Vocacional",
    quote:
      '"Nunca vi una herramienta tan empatica. Realmente logra conectar con la vulnerabilidad del estudiante ante su futuro."',
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBcZOdHpFIBDeuo74V1Wf0XMXDzQ_m6Cx_vA3Jkfrd0vrvD2tx4hVAM1P1QDd7YQgxLXq172Q7uJ86NlL4arytNXpLA6eFEoxIgRmvwYGgJLzLFQCF_9JCP9NtxpYvQ4bVsGBFfUeoED6we02Fq86a9PzShEbtAySXHbdYcFUwhmM_QIbm-NLGWPxo8FtbcGBX01a5y8qtGyNeJ2AATUguiQn3pFMoNVavENfdx9vVELhaA3-T32imQFwe3g4Ylco-7PzrohwGo0OKH",
    tone: "tertiary",
  },
];

export const partnerInstitutions = ["TEC MONTERREY", "UC CHILE", "UNAM", "UNI ANDES", "UBA", "PUCP"];

export const testimonialsCta = {
  title: "Listo para definir tu destino?",
  description:
    "Unete a los miles de estudiantes que ya encontraron su verdadera vocacion con nuestra guia inteligente.",
  primaryAction: "Comenzar mi evaluacion",
  secondaryAction: "Hablar con un asesor",
};
