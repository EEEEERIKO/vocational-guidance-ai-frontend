# Infraestructura de animación y gamificación

Esta capa prepara futuras interacciones visuales sin modificar las preguntas, el scoring ni la persistencia del test. Las animaciones no se disparan automáticamente en el cuestionario actual.

## Dependencias

- `motion`: primitivas React para transiciones, gestos y futuras tarjetas.
- `howler`: reproducción controlada de sonidos locales.
- `@tsparticles/react`, `@tsparticles/engine`, `@tsparticles/slim`: partículas bajo demanda.
- `framer-motion` continúa en uso en componentes existentes; no se reemplazó para evitar regresiones.
- Rive no se instaló: todavía no existe un personaje o asset interactivo que requiera ese runtime.

## Arquitectura

- `lib/animation/presets.ts`: presets neutrales (`fade`, `scale`, `slide`, `spring`, `cardEntrance`) con duración, easing, intensidad, alternativa para reduced-motion y asociación opcional de sonido.
- `lib/animation/controller.ts`: controlador tipado y agnóstico del render. Conoce eventos futuros como `answer:submitted`, `question:completed`, `phase:completed`, `card:selected` y `card:swiped`; deduplica por clave y permite cancelar o limpiar.
- `components/animation/AnimationInfrastructureProvider.tsx`: contexto global con controlador y preferencia `prefers-reduced-motion`.
- `components/animation/AnimatedCard.tsx`: primitiva preparada para entrada, selección y swipe. `interactive` es opt-in y todavía no se usa en preguntas reales.
- `components/guidance/MotionTrail.tsx`: registra un historial acotado del `MotionValue` de arrastre y construye una curva SVG que se actualiza por `requestAnimationFrame`; al soltar, se desvanece y limpia sus puntos.
- `components/guidance/ParticleCelebration.tsx`: celebra cada respuesta confirmada en un `canvas` de viewport completo con poblaciones independientes de confeti (220/260), estrellas (45/58), destellos y partículas luminosas; incluye emisiones laterales, ondas de luz, ráfagas radiales, gravedad, resistencia del aire, rotación y desvanecimiento.
- `components/guidance/QuestionAchievementTransition.tsx`: adaptador visual sin texto, insignias ni controles; conserva el contrato usado por el cuestionario y monta únicamente la celebración de partículas.
- `lib/animation/celebrationEngine.ts`: registro de ocho presets (`star-explosion`, `prism-wave`, `constellation`, `vortex`, `solar-pulse`, `stardust`, `mini-fireworks` y `falling-stars`), selector que evita repetir los últimos tres y audio procedural breve asociado a cada familia.
- `components/animation/ParticlesEffect.tsx`: wrapper de tsParticles. Es nulo si no se habilita o si el usuario prefiere reducir movimiento.
- `lib/animation/soundManager.ts`: registro, reproducción, mute, volumen maestro y descarga de sonidos locales.
- `lib/animation/tickSound.ts`: genera el tic breve de la ruleta de edad con Web Audio API, sin descargar ni distribuir audio externo.
  También ofrece sonidos breves para arrastre, depósito, apertura del editor y eliminación de tarjetas.

## Solicitar un efecto futuro

```tsx
"use client";

import { useAnimationInfrastructure } from "@/components/animation/AnimationInfrastructureProvider";

function FutureEffect() {
  const { controller } = useAnimationInfrastructure();

  function requestEffect() {
    const cancel = controller.request({
      effect: "card:selected",
      event: "card:selected",
      dedupeKey: "question-01-card",
      payload: { questionId: "future-question-id" },
    });
    // El componente que renderiza el efecto cancela al desmontarse o cambiar la pregunta.
    return cancel;
  }

  return null;
}
```

El controlador solo comunica una intención; no guarda respuestas ni llama al motor adaptativo. La integración debe solicitar efectos después de que `submitAnswer` y la persistencia exitosa confirmen el resultado, nunca antes.

## Sonido local

No hay assets de audio instalados ni se reproduce sonido al cargar la aplicación. Para añadir uno en una tarea posterior:

```ts
const sounds = createSoundManager();
sounds.register("cardSelected", { src: "/audio/card-selected.mp3", volume: 0.35 });
sounds.play("cardSelected"); // solo después de una interacción del usuario
```

Los archivos deben vivir en `public/audio/`. Si faltan, el navegador bloquea autoplay o falla la carga, `SoundManager` ignora el error y el test continúa funcionando.

## Partículas

`ParticlesEffect` acepta un `ISourceOptions` de tsParticles y permanece inactivo por defecto. La celebración activa usa el renderer Canvas propio para evitar duplicar motores; tsParticles queda disponible para efectos futuros que no requieran esta orquestación.

## Reduced motion

`useReducedMotionPreference()` escucha cambios del sistema. Los presets reducen duración e intensidad, la celebración conserva solo una confirmación breve, las tarjetas no permiten drag y la navegación y respuesta del test siguen disponibles. El control de sonido del encabezado guarda la preferencia en `localStorage`.

## Próximos puntos de integración

1. **Tres preguntas con tarjetas:** ya están conectadas en `components/guidance/pages/Questionnaire.tsx` para `base_04`, `base_06` y `base_08` (las preguntas 4, 6 y 8 de la fase `Perfil inicial`). `CardSorting.tsx` mantiene las tarjetas no clasificadas y dos pilas corregibles; el drag es la interacción principal y los controles de corrección permiten devolver una tarjeta al área activa.
2. **Efectos de las siete preguntas:** en `components/guidance/pages/Questionnaire.tsx`, `advanceWithAnswer` es el punto donde el motor confirma una respuesta. Los futuros efectos deben conectarse después de `submitAnswer` y de la confirmación de persistencia correspondiente, sin introducir esperas artificiales ni bloquear errores/reintentos.

### Contrato de las tarjetas

Las tarjetas son únicamente una presentación de la respuesta. Las opciones ubicadas en `Me interesa` se guardan en `multiSelectValue` y las de `No me interesa` se guardan temporalmente en `cardSortNoInterestValue`. Al continuar, `advanceWithAnswer()` envía al backend únicamente el array de opciones positivas, que es el mismo formato que utilizaban estas preguntas antes de la interfaz de dos pilas. No se envían las etiquetas de las pilas, no se crean endpoints nuevos y no se modifica el motor.

El botón solo se habilita cuando las 12 opciones únicas esperadas están clasificadas exactamente una vez. Al devolver una tarjeta a la zona activa, se eliminan sus dos clasificaciones y el botón vuelve a deshabilitarse.

### Ajustar la interacción

- Umbral de entrega: `info.offset.x <= -170` o `>= 170` en `CardSorting.tsx`, para evitar clasificaciones accidentales.
- Elasticidad y área de arrastre: `dragElastic` y `dragConstraints` en la tarjeta activa.
- Rotación y escala: `useTransform(dragX, ...)` en la misma clase.
- Apilado: `card-sort-pile__stack-card` usa offsets y rotaciones deterministas por índice en `globals.css`.
- Movimiento reducido: `reducedMotion` desactiva el drag y reduce las transiciones, manteniendo los botones de clasificación.

## Validación

Desde `frontend/`:

```bash
npx tsc --noEmit
npm run build
npm run lint
```

La infraestructura se considera correcta mientras la aplicación compile y el flujo actual no monte tarjetas, partículas ni sonidos automáticamente.
