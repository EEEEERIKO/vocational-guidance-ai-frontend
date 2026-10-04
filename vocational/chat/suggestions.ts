import type { VocationalArea } from "@/vocational/types";

type AreaSuggestionCopy = {
  why: string;
  compare: (secondary: string) => string;
  next: string;
};

const AREA_SUGGESTION_COPY: Record<VocationalArea, AreaSuggestionCopy> = {
  A1: { why: "¿Por qué Tecnología?", compare: secondary => `Comparar Tecnología y ${secondary}`, next: "¿Cuál podría ser mi siguiente paso en Tecnología?" },
  A2: { why: "¿Por qué Ciencia?", compare: secondary => `Comparar Ciencia y ${secondary}`, next: "¿Cuál podría ser mi siguiente paso en Ciencia?" },
  A3: { why: "¿Por qué Salud?", compare: secondary => `Comparar Salud y ${secondary}`, next: "¿Cuál podría ser mi siguiente paso en Salud?" },
  A4: { why: "¿Por qué Psicología?", compare: secondary => `Comparar Psicología y ${secondary}`, next: "¿Cuál podría ser mi siguiente paso en Psicología?" },
  A5: { why: "¿Por qué Negocios?", compare: secondary => `Comparar Negocios y ${secondary}`, next: "¿Cuál podría ser mi siguiente paso en Negocios?" },
  A6: { why: "¿Por qué Economía?", compare: secondary => `Comparar Economía y ${secondary}`, next: "¿Cuál podría ser mi siguiente paso en Economía?" },
  A7: { why: "¿Por qué Comunicación?", compare: secondary => `Comparar Comunicación y ${secondary}`, next: "¿Cuál podría ser mi siguiente paso en Comunicación?" },
  A8: { why: "¿Por qué Diseño?", compare: secondary => `Comparar Diseño y ${secondary}`, next: "¿Cuál podría ser mi siguiente paso en Diseño?" },
  A9: { why: "¿Por qué Educación?", compare: secondary => `Comparar Educación y ${secondary}`, next: "¿Cuál podría ser mi siguiente paso en Educación?" },
  A10: { why: "¿Por qué Sociedad y Humanidades?", compare: secondary => `Comparar Sociedad y Humanidades y ${secondary}`, next: "¿Cuál podría ser mi siguiente paso en Sociedad y Humanidades?" },
  A11: { why: "¿Por qué Ingeniería?", compare: secondary => `Comparar Ingeniería y ${secondary}`, next: "¿Cuál podría ser mi siguiente paso en Ingeniería?" },
  A12: { why: "¿Por qué Naturaleza?", compare: secondary => `Comparar Naturaleza y ${secondary}`, next: "¿Cuál podría ser mi siguiente paso en Naturaleza?" },
};

const AREA_SHORT_NAMES: Record<VocationalArea, string> = {
  A1: "Tecnología", A2: "Ciencia", A3: "Salud", A4: "Psicología", A5: "Negocios", A6: "Economía",
  A7: "Comunicación", A8: "Diseño", A9: "Educación", A10: "Sociedad y Humanidades", A11: "Ingeniería", A12: "Naturaleza",
};

export function getChatSuggestions(primary?: VocationalArea, secondary?: VocationalArea): string[] {
  if (!primary) return ["¿Cómo puedo entender mi mapa?", "¿Qué áreas podrían complementar mi perfil?", "¿Cuál podría ser mi siguiente paso?"];
  const copy = AREA_SUGGESTION_COPY[primary];
  const secondaryName = secondary ? AREA_SHORT_NAMES[secondary] : "otra ruta";
  return [copy.why, copy.compare(secondaryName), copy.next];
}
