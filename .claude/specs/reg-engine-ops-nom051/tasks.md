# Tasks — reg-engine-ops-nom051

> Fase 3. Atómicas. Unidad única (demo-speed). Umbrales provisionales.

- [x] T1 · lib/reg-engine/types.ts (Seal, SealNutrient, NormKey, NormProfile, SealResult) — REQ-1,6
- [x] T2 · lib/reg-engine/norms.ts (umbrales provisionales, provisional:true + source) — REQ-5
- [x] T3 · lib/reg-engine/index.ts (evaluateSeals, reemplaza placeholder) — REQ-1,2,3,6
- [x] T4 · lib/reg-engine/reg-engine.test.ts (bordes, base, bebida azucarada, campos del sello) — REQ-1,2,3,6
- [x] T5 · lib/reg-engine/norms.test.ts (provisional + source por norma) — REQ-5
- [x] T6 · tsc --noEmit + pnpm test --run + architecture.test verde (aislamiento) — REQ-4

## Resultado
tsc limpio · vitest 17/17 · reg-engine aislado del cliente AI.

## Nota del implementer
Umbrales PROVISIONALES de demo (estilo Chile, absolutos), compartidos por las 3
normas, marcados `provisional:true` + `source`. La tabla real diferenciada por
norma queda como tarea futura validada por el responsable regulatorio.
