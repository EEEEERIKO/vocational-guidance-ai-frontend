# Career Guidance Platform "Brújula" – Frontend

## Overview

This project is the frontend of an AI-powered university guidance platform designed to help students make better academic decisions.

The system provides:

* Adaptive questionnaires
* Personalized career recommendations
* Dropout risk visualization

Built with modern web technologies, the application focuses on user experience, performance, and scalability.

---

## Tech Stack

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* ShadCN UI
* React Hook Form
* Zod

---

## Features

* Interactive and adaptive questionnaire system
* Dynamic question rendering
* Real-time progress tracking
* Results dashboard with recommendations
* Clean and responsive UI
* Integration with backend AI services

---

## Project Structure

/app → pages and routes
/components → reusable UI components
/services → API communication
/hooks → custom hooks
/types → TypeScript types

---

## How It Works

1. The user starts the assessment
2. Answers are collected progressively
3. Data is sent to the backend API
4. Results are displayed with visual insights

---

## Getting Started

```bash
npm install
npm run dev
```

---

## Deployment

This project is optimized for deployment on Vercel.

---

## Purpose

This project is part of a university research initiative focused on reducing student dropout rates using artificial intelligence.

### Animation and gamification infrastructure

The reusable, intentionally inactive animation layer is documented in [`docs/ANIMATION_INFRASTRUCTURE.md`](docs/ANIMATION_INFRASTRUCTURE.md). It covers motion presets, typed orchestration, reduced-motion support, local sound management, tsParticles and the future card/submission integration points. The current assessment questions and answer semantics are not changed by this layer.

---

## Auditoría reproducible del motor vocacional

La auditoría está disponible públicamente en la ruta `/audit` y también se enlaza desde la landing. Su objetivo es que una persona pueda revisar qué se verificó, con qué evidencia y cuáles son los límites de cada comprobación.

### Qué verifica el frontend

El módulo `vocational/audit/engineAudit.ts` ejecuta comprobaciones deterministas sobre el motor adaptativo:

- repite el inicio y el recorrido adaptativo 100 veces con las mismas respuestas controladas;
- comprueba que no se repitan preguntas, que las fases no retrocedan y que la ruta y el ranking final sean estables;
- detecta IDs u opciones duplicadas en el banco de preguntas;
- verifica que el resultado no dependa del orden de las señales recibidas, que los puntajes estén dentro de sus límites y que los empates tengan un desempate canónico.

La página también consulta `GET /api/audit/verification` del backend para mostrar la verificación del contrato del lector ICFES y de las garantías de interpretación de la IA. Si el backend no está disponible, la interfaz lo informa y no marca esa parte como aprobada.

### Cómo ejecutarlo localmente

Desde `frontend/`:

```bash
npm install
npx tsc --noEmit
npm run build
```

Para ver la auditoría completa, inicia el backend con su configuración local, inicia el frontend y abre `http://localhost:3000/audit` (o el puerto que use Next.js).

### Alcance y límites

Estas pruebas demuestran propiedades del software bajo los casos controlados definidos en el repositorio. No sustituyen una validación psicométrica con participantes, pruebas test-retest, validez de constructo ni una evaluación independiente de los instrumentos. La auditoría tampoco afirma que una respuesta generada por IA sea una fuente de puntajes: los resultados numéricos provienen del motor y la IA solo los interpreta bajo las reglas documentadas por el backend.
