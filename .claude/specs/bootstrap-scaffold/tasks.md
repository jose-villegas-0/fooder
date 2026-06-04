# Tasks — bootstrap-scaffold

> Fase 3. Tareas atómicas para el implementer. Marcá `[x]` a medida que avanzás.
> Aplicación: unidad única (Opción A del Gate). Cada tarea referencia su REQ + test.

- [x] T1 · corepack/pnpm + package.json con scripts dev/build/test/typecheck/lint/e2e — REQ-1, REQ-3
- [x] T2 · tsconfig.json strict + paths "@/*" — REQ-2
- [x] T3 · next.config.ts + app/layout.tsx (lang="es") + app/page.tsx placeholder — REQ-9
- [x] T4 · biome.json + .gitignore + .env.local.example (ANTHROPIC_API_KEY=) — REQ-8
- [x] T5 · vitest.config.ts + playwright.config.ts — REQ-3
- [x] T6 · lib/ai/client.ts (getAiClient, lee ANTHROPIC_API_KEY) — REQ-7
- [x] T7 · lib/reg-engine/index.ts (placeholder PURO) + reg-engine.test.ts — REQ-4
- [x] T8 · lib/inference/index.ts (placeholder, hogar de Inference<T>) — REQ-5
- [x] T9 · components/trust-grade/index.ts (barrel vacío) — REQ-6
- [x] T10 · lib/db/index.ts + drizzle.config.ts (sin tablas de negocio) — infra
- [x] T11 · tests/architecture.test.ts (aislamiento reg-engine, hogares, env) — REQ-4,5,6,8
- [x] T12 · pnpm install + tsc --noEmit + pnpm test --run + bash init.sh → código 0 — REQ-1,2,3

## Notas del implementer (desvíos del design, para el reviewer)
- pnpm vía `npm i -g pnpm` (la máquina no tenía corepack). Funcionalmente equivalente.
- Next **16.2.7** (estable actual) en vez de 15 — el design fijaba 15; uso el estable.
  TypeScript 6.0.3, React 19.2. Sin impacto en los REQ.
- `pnpm.onlyBuiltDependencies` migrado a `pnpm-workspace.yaml` (cambio de pnpm 11).
- REQ-9 (`next build`): pendiente de smoke — ver progress/current.md.
