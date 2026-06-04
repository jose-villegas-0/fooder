# Design — bootstrap-scaffold

> Fase 2. Decisiones técnicas concretas. Requiere aprobación humana antes de tasks.md.

## Stack y versiones
- **Next.js 15** (App Router) + **React 19** + **TypeScript 5.x** (`strict: true`).
- **pnpm** vía `corepack enable` (la máquina no lo tiene instalado — paso 0).
- **Biome** (lint + format, un binario).
- **Vitest** (unit) + **Playwright** (E2E, instalado y configurado sin specs aún).
- **Drizzle ORM** + driver `postgres` (instalado y configurado; sin tablas de negocio).
- **@anthropic-ai/sdk** (cliente AI, solo el wrapper; sin uso real todavía).

## Árbol resultante
    fooder/
    ├── package.json              # scripts: dev, build, start, test, typecheck, lint, e2e
    ├── pnpm-lock.yaml
    ├── tsconfig.json             # strict, paths "@/*" → "./"
    ├── next.config.ts
    ├── biome.json
    ├── vitest.config.ts          # environment node; include lib/**, tests/**
    ├── playwright.config.ts
    ├── drizzle.config.ts
    ├── .gitignore                # node_modules, .next, .env.local, coverage
    ├── .env.local.example        # ANTHROPIC_API_KEY=
    ├── app/
    │   ├── layout.tsx            # shell mínimo, lang="es"
    │   └── page.tsx              # placeholder "Fooder — workbench (en construcción)"
    ├── lib/
    │   ├── reg-engine/
    │   │   ├── index.ts          # export const REG_ENGINE_READY = true (placeholder PURO)
    │   │   └── reg-engine.test.ts# test placeholder verde
    │   ├── inference/
    │   │   └── index.ts          # placeholder: hogar de Inference<T> (lo llena inference-type)
    │   ├── ai/
    │   │   └── client.ts         # wrapper Anthropic; lee ANTHROPIC_API_KEY; NO lo importa reg-engine
    │   └── db/
    │       └── index.ts          # cliente drizzle; sin schema de negocio
    ├── components/
    │   └── trust-grade/
    │       └── index.ts          # barrel vacío de la paleta (lo llena trust-grade-ui-palette)
    └── tests/
        └── architecture.test.ts  # enforcement de las costuras (REQ-4..REQ-8)

## Decisión clave: aislamiento del reg-engine (REQ-4)
El reg-engine es determinístico. Para que "no importa el cliente AI" sea
verificable hoy —sin esperar a tener dependency-cruiser/eslint-boundaries— el
test `tests/architecture.test.ts` escanea estáticamente los `.ts` de
`lib/reg-engine/` y falla si encuentra un import que resuelva a `lib/ai` o
`@anthropic-ai/sdk`. Es el mismo enfoque grep que usa el reviewer, pero como test
ejecutable. Cuando crezca, se migra a una regla de boundaries (tarea futura).

## Firmas / contenidos mínimos
- `lib/ai/client.ts`:
  `export function getAiClient(): Anthropic` — throw si falta `ANTHROPIC_API_KEY`.
- `lib/reg-engine/index.ts`: sin imports de red ni de `lib/ai`. Solo un export
  placeholder hasta la tarea `reg-engine-ops-nom051`.
- `tests/architecture.test.ts`: describe con 4 it() → REQ-4, REQ-5, REQ-6, REQ-8.

## Scripts package.json
    dev: next dev | build: next build | start: next start
    test: vitest | typecheck: tsc --noEmit | lint: biome check .
    e2e: playwright test

## init.sh tras esta tarea
Pasa de código 10 a código 0: package.json existe, deps instaladas, tsc limpio,
vitest verde. El harness queda operativo para el resto de las tareas.

## Workload (Gate del leader)
Estimado ~600L / ~15f → **supera 400L y 5f**. Recomendación y opciones para tu
decisión en el siguiente gate (spec_ready → in_progress):

- **Opción A — unidad única (recomendada)**: casi todo es boilerplate generado
  (configs, lockfile, placeholders) con bajo valor de review por línea. El review
  real se concentra en `tests/architecture.test.ts` y `lib/ai/client.ts` (~80 líneas).
  Se aplica como una sola tarea, marcando explícitamente que el grueso es generado.
- **Opción B — partir en dos**:
  - `scaffold-app-shell` (Next/TS/Biome/configs/app shell) — boilerplate.
  - `scaffold-reliability-seams` (reg-engine/inference/ai/trust-grade + architecture.test)
    — el código que de verdad importa revisar.
  Ventaja: el review queda enfocado. Costo: dos pasadas de ida y vuelta.

Mi recomendación como leader: **Opción A**, porque partir boilerplate no reduce
riesgo real y la costura crítica ya queda cubierta por un test que el reviewer
exige verde.
