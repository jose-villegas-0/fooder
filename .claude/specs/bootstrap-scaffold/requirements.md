# Requirements — bootstrap-scaffold (EARS)

> Fase 2. Cada requisito mapea a al menos un test. Notación EARS:
> "When <condición>, the system must <comportamiento>."

## Entorno y toolchain
- **REQ-1**: When `bash .claude/init.sh` runs after scaffold, the system must exit 0
  (node≥20, pnpm presente, deps instaladas, tsc limpio, tests verdes).
  → test: `.claude/init.sh` (ejecución manual / CI) — debe salir 0.
- **REQ-2**: When `pnpm exec tsc --noEmit` runs, the system must report zero errors
  under `strict: true`.
  → test: script `typecheck` en CI / `tests/typecheck` smoke.
- **REQ-3**: When `pnpm test --run` runs, all placeholder tests must pass.
  → test: corrida de vitest (verde).

## Costuras de confiabilidad (north-star §3-§5)
- **REQ-4**: The reg-engine module must exist at `lib/reg-engine/` and, when the
  architecture test runs, must contain no import of the AI client (`lib/ai/**`).
  → test: `tests/architecture.test.ts::reg-engine no importa el cliente AI`.
- **REQ-5**: The home for AI outputs must exist at `lib/inference/` exporting a
  placeholder so future `Inference<T>` has a single hogar.
  → test: `tests/architecture.test.ts::existe el hogar de Inference`.
- **REQ-6**: The trust-grade palette directory must exist at
  `components/trust-grade/` with a barrel (`index.ts`).
  → test: `tests/architecture.test.ts::existe la paleta trust-grade`.
- **REQ-7**: When the AI client wrapper is created at `lib/ai/client.ts`, it must
  read `ANTHROPIC_API_KEY` from env and never be imported by `lib/reg-engine/**`.
  → test: cubierto por REQ-4 (sentido de la flecha de dependencia).

## Higiene de repo
- **REQ-8**: The repo must ignore secrets and build artifacts; `.env.local` must be
  git-ignored and a `.env.local.example` with `ANTHROPIC_API_KEY=` must exist.
  → test: `tests/architecture.test.ts::.env.local.example presente y .gitignore cubre .env.local`.
- **REQ-9**: When the dev server builds, `next build` must succeed with the empty
  app shell (layout + home).
  → test: smoke de `next build` en CI (no bloqueante en local si falta red).

## Trazabilidad
Todo REQ-n tiene test. No hay salida AI en esta tarea, por lo que los REQ de
`Inference<T>`/render trust-grade aplican como *presencia de hogar*, no como
comportamiento (eso vive en `inference-type` y `trust-grade-ui-palette`).
