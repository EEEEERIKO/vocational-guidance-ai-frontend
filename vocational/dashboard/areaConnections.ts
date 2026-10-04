import { VOCATIONAL_AREAS, type VocationalArea } from "@/vocational/types";

/** Categorías narrativas usadas para describir la conexión entre dos áreas. */
export type ConnectionArea =
  | "Tecnología"
  | "Ciencias Exactas"
  | "Ciencias de la Salud"
  | "Ciencias Sociales y Humanas"
  | "Ciencias Económicas y Administrativas"
  | "Ciencias Agropecuarias y Ambientales"
  | "Ingeniería e Industria"
  | "Arte y Diseño"
  | "Educación y Pedagogía"
  | "Derecho y Ciencia Política"
  | "Comunicación y Periodismo"
  | "Arquitectura y Urbanismo";

export type AreaConnectionPhrases = Record<ConnectionArea, Partial<Record<ConnectionArea, string>>>;

/**
 * Frases editoriales para explicar la relación entre el área principal y la
 * dirección cercana. La clave exterior es el área principal y la interior la
 * secundaria. Las frases se mantienen como contenido editorial, sin
 * interpolaciones, para que puedan reutilizarse en dashboard y resultados.
 */
export const AREA_CONNECTION_PHRASES: AreaConnectionPhrases = {
  Tecnología: {
    "Ciencias Exactas": "La tecnología también nace de las preguntas que buscan una respuesta exacta.",
    "Ciencias de la Salud": "La tecnología también puede cuidar, sanar y mejorar vidas.",
    "Ciencias Sociales y Humanas": "La tecnología también sirve para entender a las personas.",
    "Ciencias Económicas y Administrativas": "La tecnología también puede convertir datos en decisiones.",
    "Ciencias Agropecuarias y Ambientales": "La tecnología también puede hacer crecer un futuro más sostenible.",
    "Ingeniería e Industria": "Construir también puede ocurrir fuera de la pantalla.",
    "Arte y Diseño": "La tecnología también puede convertir ideas en experiencias.",
    "Educación y Pedagogía": "La tecnología también puede abrir nuevas formas de aprender.",
    "Derecho y Ciencia Política": "La tecnología también puede transformar la forma en que construimos sociedad.",
    "Comunicación y Periodismo": "La tecnología también puede darle nuevas formas a una historia.",
    "Arquitectura y Urbanismo": "La tecnología también puede diseñar los espacios donde vivimos.",
  },
  "Ciencias Exactas": {
    Tecnología: "Resolver también puede convertirse en crear nuevas herramientas.",
    "Ciencias de la Salud": "Comprender lo exacto también puede ayudar a cuidar la vida.",
    "Ciencias Sociales y Humanas": "Los números también pueden ayudarnos a comprender a las personas.",
    "Ciencias Económicas y Administrativas": "Los datos también pueden convertirse en decisiones que generan valor.",
    "Ciencias Agropecuarias y Ambientales": "Medir y comprender la naturaleza también permite protegerla.",
    "Ingeniería e Industria": "Las ideas exactas también pueden convertirse en soluciones reales.",
    "Arte y Diseño": "La precisión también puede convertirse en belleza.",
    "Educación y Pedagogía": "Comprender cómo funciona el mundo también puede inspirar a enseñarlo.",
    "Derecho y Ciencia Política": "La lógica también puede ayudar a construir decisiones más justas.",
    "Comunicación y Periodismo": "Los datos también pueden contar historias que importan.",
    "Arquitectura y Urbanismo": "La precisión también puede convertirse en espacios para vivir.",
  },
  "Ciencias de la Salud": {
    Tecnología: "Cuidar también puede impulsarse con nuevas tecnologías.",
    "Ciencias Exactas": "Cuidar la vida también comienza por comprender cómo funciona.",
    "Ciencias Sociales y Humanas": "Cuidar también significa comprender a las personas.",
    "Ciencias Económicas y Administrativas": "Cuidar también requiere organizar recursos para llegar más lejos.",
    "Ciencias Agropecuarias y Ambientales": "La salud también comienza con un entorno saludable.",
    "Ingeniería e Industria": "Cuidar también puede significar diseñar mejores soluciones.",
    "Arte y Diseño": "Cuidar también puede transformar la experiencia de quienes nos rodean.",
    "Educación y Pedagogía": "Cuidar también es enseñar a vivir mejor.",
    "Derecho y Ciencia Política": "Cuidar también implica defender el derecho a una vida digna.",
    "Comunicación y Periodismo": "Cuidar también es saber comunicar lo que la salud necesita.",
    "Arquitectura y Urbanismo": "Cuidar también es crear espacios que favorezcan el bienestar.",
  },
  "Ciencias Sociales y Humanas": {
    Tecnología: "Comprender a las personas también puede transformar la tecnología.",
    "Ciencias Exactas": "Entender a las personas también puede comenzar con los datos.",
    "Ciencias de la Salud": "Comprender a las personas también es una forma de cuidar.",
    "Ciencias Económicas y Administrativas": "Comprender a las personas también ayuda a entender cómo se mueve el mundo.",
    "Ciencias Agropecuarias y Ambientales": "Comprender a las personas también implica comprender su relación con la tierra.",
    "Ingeniería e Industria": "Las mejores soluciones también comienzan por entender a quienes las necesitan.",
    "Arte y Diseño": "Comprender a las personas también puede convertirse en una forma de expresión.",
    "Educación y Pedagogía": "Comprender a las personas también es descubrir cómo aprenden y crecen.",
    "Derecho y Ciencia Política": "Comprender a las personas también es entender cómo construyen sociedad.",
    "Comunicación y Periodismo": "Comprender a las personas también es aprender a contar sus historias.",
    "Arquitectura y Urbanismo": "Comprender cómo vivimos también puede transformar los espacios que habitamos.",
  },
  "Ciencias Económicas y Administrativas": {
    Tecnología: "Tomar mejores decisiones también puede comenzar con la tecnología.",
    "Ciencias Exactas": "Los números también pueden convertirse en decisiones que generan valor.",
    "Ciencias de la Salud": "Administrar recursos también puede significar cuidar mejor a las personas.",
    "Ciencias Sociales y Humanas": "Entender a las personas también ayuda a construir mejores organizaciones.",
    "Ciencias Agropecuarias y Ambientales": "Gestionar recursos también significa pensar en lo que dejamos para el futuro.",
    "Ingeniería e Industria": "Optimizar recursos también puede convertirse en soluciones que transforman.",
    "Arte y Diseño": "Crear valor también puede comenzar con una buena idea.",
    "Educación y Pedagogía": "Gestionar también es aprender a desarrollar el potencial de otros.",
    "Derecho y Ciencia Política": "Tomar decisiones también implica entender las reglas que mueven la sociedad.",
    "Comunicación y Periodismo": "Una buena estrategia también necesita saber cómo comunicarla.",
    "Arquitectura y Urbanismo": "Gestionar proyectos también es imaginar cómo crecerán nuestros espacios.",
  },
  "Ciencias Agropecuarias y Ambientales": {
    Tecnología: "Cultivar también puede comenzar con una nueva tecnología.",
    "Ciencias Exactas": "Cuidar la tierra también requiere entender cómo funciona.",
    "Ciencias de la Salud": "Cuidar el ambiente también es cuidar nuestra salud.",
    "Ciencias Sociales y Humanas": "Cuidar la tierra también implica comprender a quienes la habitan.",
    "Ciencias Económicas y Administrativas": "Cuidar los recursos también requiere saber cómo gestionarlos.",
    "Ingeniería e Industria": "Trabajar la tierra también puede encontrar soluciones en la ingeniería.",
    "Arte y Diseño": "La naturaleza también puede inspirar nuevas formas de crear.",
    "Educación y Pedagogía": "Cuidar el planeta también comienza por aprender a conocerlo.",
    "Derecho y Ciencia Política": "Cuidar el territorio también implica defender las reglas que lo protegen.",
    "Comunicación y Periodismo": "Cuidar la naturaleza también requiere contar su historia.",
    "Arquitectura y Urbanismo": "Cuidar el entorno también significa diseñar mejor dónde vivimos.",
  },
  "Ingeniería e Industria": {
    Tecnología: "Construir soluciones también puede comenzar con una idea digital.",
    "Ciencias Exactas": "Toda gran solución también necesita precisión.",
    "Ciencias de la Salud": "Diseñar soluciones también puede significar mejorar vidas.",
    "Ciencias Sociales y Humanas": "Construir soluciones también requiere entender a quienes las necesitan.",
    "Ciencias Económicas y Administrativas": "Optimizar procesos también es una forma de crear valor.",
    "Ciencias Agropecuarias y Ambientales": "Transformar también significa encontrar mejores formas de aprovechar los recursos.",
    "Arte y Diseño": "La ingeniería también puede convertir la creatividad en realidad.",
    "Educación y Pedagogía": "Construir soluciones también implica compartir cómo hacerlas posibles.",
    "Derecho y Ciencia Política": "Transformar la sociedad también requiere construir dentro de sus reglas.",
    "Comunicación y Periodismo": "Una gran solución también necesita saber cómo comunicarla.",
    "Arquitectura y Urbanismo": "Construir también puede transformar los espacios que habitamos.",
  },
  "Arte y Diseño": {
    Tecnología: "La creatividad también puede cobrar vida a través de la tecnología.",
    "Ciencias Exactas": "La belleza también puede encontrarse en la precisión.",
    "Ciencias de la Salud": "Crear también puede ser una forma de cuidar y sanar.",
    "Ciencias Sociales y Humanas": "El arte también puede expresar lo que nos hace humanos.",
    "Ciencias Económicas y Administrativas": "La creatividad también puede convertirse en ideas que generan valor.",
    "Ciencias Agropecuarias y Ambientales": "La naturaleza también puede ser el origen de grandes creaciones.",
    "Ingeniería e Industria": "Imaginar también puede ser el primer paso para construir.",
    "Educación y Pedagogía": "Crear también puede ser una forma de inspirar y enseñar.",
    "Derecho y Ciencia Política": "El arte también puede dar voz a quienes buscan justicia.",
    "Comunicación y Periodismo": "Una imagen también puede contar historias que las palabras no alcanzan.",
    "Arquitectura y Urbanismo": "La creatividad también puede transformar los espacios que habitamos.",
  },
  "Educación y Pedagogía": {
    Tecnología: "Enseñar también puede encontrar nuevas formas en la tecnología.",
    "Ciencias Exactas": "Enseñar también es ayudar a descubrir cómo funciona el mundo.",
    "Ciencias de la Salud": "Educar también es enseñar a cuidar la vida.",
    "Ciencias Sociales y Humanas": "Enseñar también comienza por comprender a las personas.",
    "Ciencias Económicas y Administrativas": "Educar también es preparar para tomar mejores decisiones.",
    "Ciencias Agropecuarias y Ambientales": "Enseñar también puede despertar el deseo de cuidar nuestro entorno.",
    "Ingeniería e Industria": "Aprender también puede convertirse en la capacidad de construir soluciones.",
    "Arte y Diseño": "Enseñar también puede despertar nuevas formas de crear.",
    "Derecho y Ciencia Política": "Educar también es formar personas capaces de construir sociedad.",
    "Comunicación y Periodismo": "Enseñar también es aprender a comunicar ideas que transforman.",
    "Arquitectura y Urbanismo": "Educar también puede transformar la forma en que habitamos el mundo.",
  },
  "Derecho y Ciencia Política": {
    Tecnología: "Transformar la sociedad también implica entender las nuevas tecnologías.",
    "Ciencias Exactas": "Construir justicia también requiere valorar la evidencia.",
    "Ciencias de la Salud": "Defender derechos también significa proteger la vida y el bienestar.",
    "Ciencias Sociales y Humanas": "Comprender la sociedad también es entender cómo convivimos.",
    "Ciencias Económicas y Administrativas": "Las reglas también dan forma a cómo se mueve la economía.",
    "Ciencias Agropecuarias y Ambientales": "Proteger el territorio también es defender el futuro que compartimos.",
    "Ingeniería e Industria": "Transformar el mundo también requiere construir dentro de sus reglas.",
    "Arte y Diseño": "La libertad también puede encontrar una voz a través del arte.",
    "Educación y Pedagogía": "Construir ciudadanía también comienza por aprender nuestros derechos.",
    "Comunicación y Periodismo": "La justicia también necesita historias que lleguen a todos.",
    "Arquitectura y Urbanismo": "Construir ciudades también es construir espacios para convivir.",
  },
  "Comunicación y Periodismo": {
    Tecnología: "Contar historias también puede encontrar nuevas formas en la tecnología.",
    "Ciencias Exactas": "Una buena historia también puede comenzar con un dato.",
    "Ciencias de la Salud": "Comunicar también es ayudar a cuidar y prevenir.",
    "Ciencias Sociales y Humanas": "Contar historias también es comprender a quienes las viven.",
    "Ciencias Económicas y Administrativas": "Comunicar bien también puede transformar ideas en oportunidades.",
    "Ciencias Agropecuarias y Ambientales": "Contar lo que ocurre en la tierra también puede inspirar a protegerla.",
    "Ingeniería e Industria": "Comunicar una idea también es parte de hacerla realidad.",
    "Arte y Diseño": "Una historia también puede contarse con imágenes, sonidos y formas.",
    "Educación y Pedagogía": "Comunicar también es una forma de enseñar y despertar curiosidad.",
    "Derecho y Ciencia Política": "Informar también es ayudar a las personas a conocer sus derechos.",
    "Arquitectura y Urbanismo": "Los espacios también pueden contar historias sobre quienes los habitan.",
  },
  "Arquitectura y Urbanismo": {
    Tecnología: "Contar historias también puede encontrar nuevas formas en la tecnología.",
    "Ciencias Exactas": "Una buena historia también puede comenzar con un dato.",
    "Ciencias de la Salud": "Comunicar también es ayudar a cuidar y prevenir.",
    "Ciencias Sociales y Humanas": "Contar historias también es comprender a quienes las viven.",
    "Ciencias Económicas y Administrativas": "Comunicar bien también puede transformar ideas en oportunidades.",
    "Ciencias Agropecuarias y Ambientales": "Contar lo que ocurre en la tierra también puede inspirar a protegerla.",
    "Ingeniería e Industria": "Comunicar una idea también es parte de hacerla realidad.",
    "Arte y Diseño": "Una historia también puede contarse con imágenes, sonidos y formas.",
    "Educación y Pedagogía": "Comunicar también es una forma de enseñar y despertar curiosidad.",
    "Derecho y Ciencia Política": "Informar también es ayudar a las personas a conocer sus derechos.",
    "Comunicación y Periodismo": "Los espacios también pueden contar historias sobre quienes los habitan.",
  },
};

const VOCATIONAL_AREA_TO_CONNECTION_AREA: Partial<Record<VocationalArea, ConnectionArea>> = {
  A1: "Tecnología",
  A2: "Ciencias Exactas",
  A3: "Ciencias de la Salud",
  A4: "Ciencias Sociales y Humanas",
  A5: "Ciencias Económicas y Administrativas",
  A6: "Ciencias Económicas y Administrativas",
  A7: "Comunicación y Periodismo",
  A8: "Arte y Diseño",
  A9: "Educación y Pedagogía",
  A10: "Derecho y Ciencia Política",
  A11: "Ingeniería e Industria",
  A12: "Ciencias Agropecuarias y Ambientales",
};

const VOCATIONAL_AREA_IDS = new Set<VocationalArea>(Object.keys(VOCATIONAL_AREAS) as VocationalArea[]);

function isVocationalArea(value: string): value is VocationalArea {
  return VOCATIONAL_AREA_IDS.has(value as VocationalArea);
}

export function getConnectionArea(area: VocationalArea): ConnectionArea | undefined {
  return VOCATIONAL_AREA_TO_CONNECTION_AREA[area];
}

export function getAreaConnectionPhrase(primary: VocationalArea, secondary: VocationalArea): string | undefined {
  const primaryArea = getConnectionArea(primary);
  const secondaryArea = getConnectionArea(secondary);
  return primaryArea && secondaryArea ? AREA_CONNECTION_PHRASES[primaryArea][secondaryArea] : undefined;
}

/** Resuelve un nombre proveniente de un resultado persistido al ID vocacional. */
export function getVocationalAreaByName(name: string): VocationalArea | undefined {
  const normalizedName = name.trim().toLocaleLowerCase();
  return (Object.entries(VOCATIONAL_AREAS) as Array<[VocationalArea, { name: string }]>).find(([, area]) => area.name.toLocaleLowerCase() === normalizedName)?.[0];
}

/** Variante segura para datos que pueden llegar como ID o nombre desde el backend. */
export function getAreaConnectionPhraseFromValues(primary: string, secondary: string): string | undefined {
  const primaryId = isVocationalArea(primary) ? primary : getVocationalAreaByName(primary);
  const secondaryId = isVocationalArea(secondary) ? secondary : getVocationalAreaByName(secondary);
  return primaryId && secondaryId ? getAreaConnectionPhrase(primaryId, secondaryId) : undefined;
}
