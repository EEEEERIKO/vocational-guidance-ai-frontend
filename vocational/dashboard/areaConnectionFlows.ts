import { VOCATIONAL_AREAS, type VocationalArea } from "@/vocational/types";
import { getConnectionArea, getVocationalAreaByName, type ConnectionArea } from "@/vocational/dashboard/areaConnections";

export type AreaConnectionFlow = { from: string; verb: string; to: string };
export type AreaConnectionFlows = Record<ConnectionArea, Partial<Record<ConnectionArea, AreaConnectionFlow>>>;

/**
 * Correlaciones que se muestran como un recorrido visual entre áreas.
 * El orden de cada flujo es siempre: origen → acción → resultado.
 */
export const AREA_CONNECTION_FLOWS: AreaConnectionFlows = {
  Tecnología: {
    "Ciencias Exactas": { from: "CÓDIGO", verb: "CALCULAR", to: "DATOS" },
    "Ciencias de la Salud": { from: "CÓDIGO", verb: "CUIDAR", to: "VIDAS" },
    "Ciencias Sociales y Humanas": { from: "CÓDIGO", verb: "CONECTAR", to: "PERSONAS" },
    "Ciencias Económicas y Administrativas": { from: "CÓDIGO", verb: "OPTIMIZAR", to: "RECURSOS" },
    "Ciencias Agropecuarias y Ambientales": { from: "CÓDIGO", verb: "CULTIVAR", to: "FUTURO" },
    "Ingeniería e Industria": { from: "CÓDIGO", verb: "CONSTRUIR", to: "SOLUCIONES" },
    "Arte y Diseño": { from: "CÓDIGO", verb: "CREAR", to: "EXPERIENCIAS" },
    "Educación y Pedagogía": { from: "CÓDIGO", verb: "ENSEÑAR", to: "CONOCIMIENTO" },
    "Derecho y Ciencia Política": { from: "CÓDIGO", verb: "TRANSFORMAR", to: "SOCIEDAD" },
    "Comunicación y Periodismo": { from: "CÓDIGO", verb: "COMUNICAR", to: "HISTORIAS" },
    "Arquitectura y Urbanismo": { from: "CÓDIGO", verb: "DISEÑAR", to: "ESPACIOS" },
  },
  "Ciencias Exactas": {
    Tecnología: { from: "DATOS", verb: "CALCULAR", to: "CÓDIGO" },
    "Ciencias de la Salud": { from: "DATOS", verb: "ANALIZAR", to: "SALUD" },
    "Ciencias Sociales y Humanas": { from: "DATOS", verb: "COMPRENDER", to: "PERSONAS" },
    "Ciencias Económicas y Administrativas": { from: "DATOS", verb: "ANALIZAR", to: "DECISIONES" },
    "Ciencias Agropecuarias y Ambientales": { from: "DATOS", verb: "MEDIR", to: "NATURALEZA" },
    "Ingeniería e Industria": { from: "DATOS", verb: "RESOLVER", to: "PROBLEMAS" },
    "Arte y Diseño": { from: "DATOS", verb: "DESCUBRIR", to: "PATRONES" },
    "Educación y Pedagogía": { from: "DATOS", verb: "EXPLICAR", to: "CONOCIMIENTO" },
    "Derecho y Ciencia Política": { from: "DATOS", verb: "EVALUAR", to: "EVIDENCIA" },
    "Comunicación y Periodismo": { from: "DATOS", verb: "REVELAR", to: "HISTORIAS" },
    "Arquitectura y Urbanismo": { from: "DATOS", verb: "CALCULAR", to: "ESTRUCTURAS" },
  },
  "Ciencias de la Salud": {
    Tecnología: { from: "SALUD", verb: "INNOVAR", to: "TECNOLOGÍA" },
    "Ciencias Exactas": { from: "SALUD", verb: "ANALIZAR", to: "DATOS" },
    "Ciencias Sociales y Humanas": { from: "SALUD", verb: "COMPRENDER", to: "PERSONAS" },
    "Ciencias Económicas y Administrativas": { from: "SALUD", verb: "GESTIONAR", to: "RECURSOS" },
    "Ciencias Agropecuarias y Ambientales": { from: "SALUD", verb: "PROTEGER", to: "NATURALEZA" },
    "Ingeniería e Industria": { from: "SALUD", verb: "DISEÑAR", to: "SOLUCIONES" },
    "Arte y Diseño": { from: "SALUD", verb: "EXPRESAR", to: "BIENESTAR" },
    "Educación y Pedagogía": { from: "SALUD", verb: "ENSEÑAR", to: "HÁBITOS" },
    "Derecho y Ciencia Política": { from: "SALUD", verb: "DEFENDER", to: "DERECHOS" },
    "Comunicación y Periodismo": { from: "SALUD", verb: "COMUNICAR", to: "PREVENCIÓN" },
    "Arquitectura y Urbanismo": { from: "SALUD", verb: "DISEÑAR", to: "ESPACIOS" },
  },
  "Ciencias Sociales y Humanas": {
    Tecnología: { from: "PERSONAS", verb: "CONECTAR", to: "TECNOLOGÍA" },
    "Ciencias Exactas": { from: "PERSONAS", verb: "ANALIZAR", to: "DATOS" },
    "Ciencias de la Salud": { from: "PERSONAS", verb: "COMPRENDER", to: "BIENESTAR" },
    "Ciencias Económicas y Administrativas": { from: "PERSONAS", verb: "ORGANIZAR", to: "RECURSOS" },
    "Ciencias Agropecuarias y Ambientales": { from: "PERSONAS", verb: "HABITAR", to: "TERRITORIO" },
    "Ingeniería e Industria": { from: "PERSONAS", verb: "RESOLVER", to: "NECESIDADES" },
    "Arte y Diseño": { from: "PERSONAS", verb: "EXPRESAR", to: "IDEAS" },
    "Educación y Pedagogía": { from: "PERSONAS", verb: "APRENDER", to: "CONOCIMIENTO" },
    "Derecho y Ciencia Política": { from: "PERSONAS", verb: "CONSTRUIR", to: "SOCIEDAD" },
    "Comunicación y Periodismo": { from: "PERSONAS", verb: "CONTAR", to: "HISTORIAS" },
    "Arquitectura y Urbanismo": { from: "PERSONAS", verb: "HABITAR", to: "ESPACIOS" },
  },
  "Ciencias Económicas y Administrativas": {
    Tecnología: { from: "RECURSOS", verb: "OPTIMIZAR", to: "TECNOLOGÍA" },
    "Ciencias Exactas": { from: "RECURSOS", verb: "ANALIZAR", to: "DATOS" },
    "Ciencias de la Salud": { from: "RECURSOS", verb: "GESTIONAR", to: "BIENESTAR" },
    "Ciencias Sociales y Humanas": { from: "RECURSOS", verb: "COMPRENDER", to: "PERSONAS" },
    "Ciencias Agropecuarias y Ambientales": { from: "RECURSOS", verb: "GESTIONAR", to: "TERRITORIO" },
    "Ingeniería e Industria": { from: "RECURSOS", verb: "OPTIMIZAR", to: "PROCESOS" },
    "Arte y Diseño": { from: "RECURSOS", verb: "CREAR", to: "VALOR" },
    "Educación y Pedagogía": { from: "RECURSOS", verb: "DESARROLLAR", to: "TALENTO" },
    "Derecho y Ciencia Política": { from: "RECURSOS", verb: "REGULAR", to: "SOCIEDAD" },
    "Comunicación y Periodismo": { from: "RECURSOS", verb: "COMUNICAR", to: "ESTRATEGIAS" },
    "Arquitectura y Urbanismo": { from: "RECURSOS", verb: "PLANIFICAR", to: "ESPACIOS" },
  },
  "Ciencias Agropecuarias y Ambientales": {
    Tecnología: { from: "NATURALEZA", verb: "INNOVAR", to: "TECNOLOGÍA" },
    "Ciencias Exactas": { from: "NATURALEZA", verb: "MEDIR", to: "DATOS" },
    "Ciencias de la Salud": { from: "NATURALEZA", verb: "CUIDAR", to: "BIENESTAR" },
    "Ciencias Sociales y Humanas": { from: "NATURALEZA", verb: "CONVIVIR", to: "PERSONAS" },
    "Ciencias Económicas y Administrativas": { from: "NATURALEZA", verb: "GESTIONAR", to: "RECURSOS" },
    "Ingeniería e Industria": { from: "NATURALEZA", verb: "TRANSFORMAR", to: "SOLUCIONES" },
    "Arte y Diseño": { from: "NATURALEZA", verb: "INSPIRAR", to: "CREATIVIDAD" },
    "Educación y Pedagogía": { from: "NATURALEZA", verb: "ENSEÑAR", to: "CONCIENCIA" },
    "Derecho y Ciencia Política": { from: "NATURALEZA", verb: "PROTEGER", to: "TERRITORIO" },
    "Comunicación y Periodismo": { from: "NATURALEZA", verb: "CONTAR", to: "HISTORIAS" },
    "Arquitectura y Urbanismo": { from: "NATURALEZA", verb: "INTEGRAR", to: "ESPACIOS" },
  },
  "Ingeniería e Industria": {
    Tecnología: { from: "SOLUCIONES", verb: "INNOVAR", to: "TECNOLOGÍA" },
    "Ciencias Exactas": { from: "SOLUCIONES", verb: "CALCULAR", to: "DATOS" },
    "Ciencias de la Salud": { from: "SOLUCIONES", verb: "MEJORAR", to: "VIDAS" },
    "Ciencias Sociales y Humanas": { from: "SOLUCIONES", verb: "RESPONDER", to: "NECESIDADES" },
    "Ciencias Económicas y Administrativas": { from: "SOLUCIONES", verb: "OPTIMIZAR", to: "RECURSOS" },
    "Ciencias Agropecuarias y Ambientales": { from: "SOLUCIONES", verb: "TRANSFORMAR", to: "RECURSOS" },
    "Arte y Diseño": { from: "SOLUCIONES", verb: "CREAR", to: "EXPERIENCIAS" },
    "Educación y Pedagogía": { from: "SOLUCIONES", verb: "ENSEÑAR", to: "CONOCIMIENTO" },
    "Derecho y Ciencia Política": { from: "SOLUCIONES", verb: "TRANSFORMAR", to: "SOCIEDAD" },
    "Comunicación y Periodismo": { from: "SOLUCIONES", verb: "COMUNICAR", to: "IDEAS" },
    "Arquitectura y Urbanismo": { from: "SOLUCIONES", verb: "CONSTRUIR", to: "ESPACIOS" },
  },
  "Arte y Diseño": {
    Tecnología: { from: "CREATIVIDAD", verb: "EXPERIMENTAR", to: "TECNOLOGÍA" },
    "Ciencias Exactas": { from: "CREATIVIDAD", verb: "EXPLORAR", to: "PATRONES" },
    "Ciencias de la Salud": { from: "CREATIVIDAD", verb: "EXPRESAR", to: "BIENESTAR" },
    "Ciencias Sociales y Humanas": { from: "CREATIVIDAD", verb: "EXPRESAR", to: "IDENTIDAD" },
    "Ciencias Económicas y Administrativas": { from: "CREATIVIDAD", verb: "GENERAR", to: "VALOR" },
    "Ciencias Agropecuarias y Ambientales": { from: "CREATIVIDAD", verb: "INSPIRAR", to: "NATURALEZA" },
    "Ingeniería e Industria": { from: "CREATIVIDAD", verb: "IMAGINAR", to: "SOLUCIONES" },
    "Educación y Pedagogía": { from: "CREATIVIDAD", verb: "INSPIRAR", to: "APRENDIZAJE" },
    "Derecho y Ciencia Política": { from: "CREATIVIDAD", verb: "EXPRESAR", to: "LIBERTAD" },
    "Comunicación y Periodismo": { from: "CREATIVIDAD", verb: "CONTAR", to: "HISTORIAS" },
    "Arquitectura y Urbanismo": { from: "CREATIVIDAD", verb: "DISEÑAR", to: "ESPACIOS" },
  },
  "Educación y Pedagogía": {
    Tecnología: { from: "APRENDIZAJE", verb: "INNOVAR", to: "TECNOLOGÍA" },
    "Ciencias Exactas": { from: "APRENDIZAJE", verb: "DESCUBRIR", to: "CONOCIMIENTO" },
    "Ciencias de la Salud": { from: "APRENDIZAJE", verb: "CUIDAR", to: "BIENESTAR" },
    "Ciencias Sociales y Humanas": { from: "APRENDIZAJE", verb: "COMPRENDER", to: "PERSONAS" },
    "Ciencias Económicas y Administrativas": { from: "APRENDIZAJE", verb: "DESARROLLAR", to: "TALENTO" },
    "Ciencias Agropecuarias y Ambientales": { from: "APRENDIZAJE", verb: "CONOCER", to: "NATURALEZA" },
    "Ingeniería e Industria": { from: "APRENDIZAJE", verb: "CONSTRUIR", to: "SOLUCIONES" },
    "Arte y Diseño": { from: "APRENDIZAJE", verb: "DESPERTAR", to: "CREATIVIDAD" },
    "Derecho y Ciencia Política": { from: "APRENDIZAJE", verb: "FORMAR", to: "CIUDADANÍA" },
    "Comunicación y Periodismo": { from: "APRENDIZAJE", verb: "COMUNICAR", to: "IDEAS" },
    "Arquitectura y Urbanismo": { from: "APRENDIZAJE", verb: "TRANSFORMAR", to: "ESPACIOS" },
  },
  "Derecho y Ciencia Política": {
    Tecnología: { from: "SOCIEDAD", verb: "REGULAR", to: "TECNOLOGÍA" },
    "Ciencias Exactas": { from: "SOCIEDAD", verb: "ARGUMENTAR", to: "EVIDENCIA" },
    "Ciencias de la Salud": { from: "SOCIEDAD", verb: "PROTEGER", to: "BIENESTAR" },
    "Ciencias Sociales y Humanas": { from: "SOCIEDAD", verb: "COMPRENDER", to: "PERSONAS" },
    "Ciencias Económicas y Administrativas": { from: "SOCIEDAD", verb: "REGULAR", to: "RECURSOS" },
    "Ciencias Agropecuarias y Ambientales": { from: "SOCIEDAD", verb: "PROTEGER", to: "TERRITORIO" },
    "Ingeniería e Industria": { from: "SOCIEDAD", verb: "REGULAR", to: "SOLUCIONES" },
    "Arte y Diseño": { from: "SOCIEDAD", verb: "EXPRESAR", to: "LIBERTAD" },
    "Educación y Pedagogía": { from: "SOCIEDAD", verb: "FORMAR", to: "CIUDADANÍA" },
    "Comunicación y Periodismo": { from: "SOCIEDAD", verb: "INFORMAR", to: "CIUDADANÍA" },
    "Arquitectura y Urbanismo": { from: "SOCIEDAD", verb: "REGULAR", to: "ESPACIOS" },
  },
  "Comunicación y Periodismo": {
    Tecnología: { from: "HISTORIAS", verb: "CONECTAR", to: "TECNOLOGÍA" },
    "Ciencias Exactas": { from: "HISTORIAS", verb: "SUSTENTAR", to: "DATOS" },
    "Ciencias de la Salud": { from: "HISTORIAS", verb: "INFORMAR", to: "PREVENCIÓN" },
    "Ciencias Sociales y Humanas": { from: "HISTORIAS", verb: "COMPRENDER", to: "PERSONAS" },
    "Ciencias Económicas y Administrativas": { from: "HISTORIAS", verb: "COMUNICAR", to: "ESTRATEGIAS" },
    "Ciencias Agropecuarias y Ambientales": { from: "HISTORIAS", verb: "VISIBILIZAR", to: "NATURALEZA" },
    "Ingeniería e Industria": { from: "HISTORIAS", verb: "EXPLICAR", to: "SOLUCIONES" },
    "Arte y Diseño": { from: "HISTORIAS", verb: "EXPRESAR", to: "CREATIVIDAD" },
    "Educación y Pedagogía": { from: "HISTORIAS", verb: "ENSEÑAR", to: "CONOCIMIENTO" },
    "Derecho y Ciencia Política": { from: "HISTORIAS", verb: "INFORMAR", to: "CIUDADANÍA" },
    "Arquitectura y Urbanismo": { from: "HISTORIAS", verb: "NARRAR", to: "ESPACIOS" },
  },
  "Arquitectura y Urbanismo": {
    Tecnología: { from: "ESPACIOS", verb: "INNOVAR", to: "TECNOLOGÍA" },
    "Ciencias Exactas": { from: "ESPACIOS", verb: "CALCULAR", to: "ESTRUCTURAS" },
    "Ciencias de la Salud": { from: "ESPACIOS", verb: "CUIDAR", to: "BIENESTAR" },
    "Ciencias Sociales y Humanas": { from: "ESPACIOS", verb: "CONECTAR", to: "PERSONAS" },
    "Ciencias Económicas y Administrativas": { from: "ESPACIOS", verb: "PLANIFICAR", to: "RECURSOS" },
    "Ciencias Agropecuarias y Ambientales": { from: "ESPACIOS", verb: "INTEGRAR", to: "NATURALEZA" },
    "Ingeniería e Industria": { from: "ESPACIOS", verb: "CONSTRUIR", to: "SOLUCIONES" },
    "Arte y Diseño": { from: "ESPACIOS", verb: "EXPRESAR", to: "CREATIVIDAD" },
    "Educación y Pedagogía": { from: "ESPACIOS", verb: "INSPIRAR", to: "APRENDIZAJE" },
    "Derecho y Ciencia Política": { from: "ESPACIOS", verb: "ORGANIZAR", to: "SOCIEDAD" },
    "Comunicación y Periodismo": { from: "ESPACIOS", verb: "CONTAR", to: "HISTORIAS" },
  },
};

const VOCATIONAL_AREA_IDS = new Set<VocationalArea>(Object.keys(VOCATIONAL_AREAS) as VocationalArea[]);

function resolveArea(value: string): VocationalArea | undefined {
  return VOCATIONAL_AREA_IDS.has(value as VocationalArea) ? value as VocationalArea : getVocationalAreaByName(value);
}

export function getAreaConnectionFlow(primary: VocationalArea, secondary: VocationalArea): AreaConnectionFlow | undefined {
  const primaryCategory = getConnectionArea(primary);
  const secondaryCategory = getConnectionArea(secondary);
  return primaryCategory && secondaryCategory ? AREA_CONNECTION_FLOWS[primaryCategory][secondaryCategory] : undefined;
}

export function getAreaConnectionFlowFromValues(primary: string, secondary: string): AreaConnectionFlow | undefined {
  const primaryId = resolveArea(primary);
  const secondaryId = resolveArea(secondary);
  return primaryId && secondaryId ? getAreaConnectionFlow(primaryId, secondaryId) : undefined;
}
