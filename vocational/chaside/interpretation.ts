export type ChasideCode = "C" | "H" | "A" | "S" | "I" | "D" | "E";

export type ChasideCategory = {
  code: ChasideCode;
  name: string;
  description: string;
};

export const CHASIDE_CATEGORIES: ChasideCategory[] = [
  { code: "C", name: "Administrativa", description: "organización, planificación, coordinación y gestión de recursos" },
  { code: "H", name: "Humanidades y ciencias sociales", description: "lenguaje, cultura, justicia y comprensión de la experiencia humana" },
  { code: "A", name: "Artística", description: "creatividad, expresión, sensibilidad estética y elaboración de ideas" },
  { code: "S", name: "Ciencias de la salud", description: "ayuda, cuidado, precisión y atención al bienestar de otras personas" },
  { code: "I", name: "Enseñanzas técnicas", description: "análisis, cálculo, planificación, precisión y resolución práctica de problemas" },
  { code: "D", name: "Defensa y seguridad", description: "liderazgo, colaboración, respuesta ante situaciones exigentes y sentido de justicia" },
  { code: "E", name: "Ciencias experimentales", description: "investigación, observación, clasificación y trabajo metódico" },
];

export type ChasideScoreEntry = ChasideCategory & { score: number; visualWidth: number; rank: number };

export function getChasideProfile(scores: unknown): ChasideScoreEntry[] {
  if (!scores || typeof scores !== "object" || Array.isArray(scores)) return [];
  const source = scores as Record<string, unknown>;
  const entries = CHASIDE_CATEGORIES.map((category) => ({
    ...category,
    score: typeof source[category.code] === "number" && Number.isFinite(source[category.code])
      ? source[category.code] as number
      : 0,
  }));
  const max = Math.max(...entries.map((entry) => entry.score), 0);
  if (max <= 0) return [];

  return entries
    .sort((left, right) => right.score - left.score || left.code.localeCompare(right.code))
    .map((entry, index) => ({
      ...entry,
      visualWidth: Math.max(4, Math.round((entry.score / max) * 100)),
      rank: index + 1,
    }));
}

export function getChasideProfileSummary(profile: ChasideScoreEntry[]): string {
  if (profile.length === 0) return "Todavía no hay puntuaciones suficientes para interpretar este resultado.";
  const main = profile.slice(0, 2).map((entry) => entry.name).join(" y ");
  return `Tus respuestas muestran mayor presencia relativa en ${main}. Estas áreas sirven como punto de partida para explorar actividades y opciones formativas; no determinan por sí solas una carrera, profesión ni un ambiente de trabajo.`;
}
