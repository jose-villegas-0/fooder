# Requirements — reg-engine-ops-nom051 (EARS)

> Fase 2. Cada requisito mapea a un test. Umbrales: provisionales de demo (decisión
> humana: "lo más fácil para la demo, el detalle después").

- **REQ-1**: When a valid `NutritionTable` and a norm key are given, the system must
  return the set of seals triggered, evaluating the norm's thresholds for the
  table's `basis` (solid → por 100 g, liquid → por 100 ml).
  → test: `reg-engine.test.ts::dispara los sellos esperados de una bebida azucarada`.
- **REQ-2**: When a nutrient value is >= the norm threshold, the system must trigger
  that nutrient's seal; when strictly below, it must not.
  → test: `reg-engine.test.ts::bordes de umbral (just below / at / above)`.
- **REQ-3**: When `basis` is "liquid", the system must use the liquid thresholds, not
  the solid ones (y viceversa).
  → test: `reg-engine.test.ts::usa umbrales según la base`.
- **REQ-4**: `lib/reg-engine/**` must not import the AI client (determinismo).
  → test: `tests/architecture.test.ts::reg-engine no importa el cliente AI`.
- **REQ-5**: While thresholds are demo values, each norm profile must carry
  `provisional: true` and a `source` note, so la UI/aguas abajo pueda señalar que
  NO están validados (honestidad reliability-first aún en la capa determinística).
  → test: `norms.test.ts::cada norma es provisional y declara su fuente`.
- **REQ-6**: When a seal is triggered, the result must include the nutrient, el valor
  del producto y el umbral excedido, para display afirmativo y auditable.
  → test: `reg-engine.test.ts::cada sello expone nutriente, valor y umbral`.

## Trazabilidad
REQ-1..REQ-6 cubiertos por reg-engine.test.ts, norms.test.ts y architecture.test.ts.
La salida del reg-engine NO es `Inference<T>` (es un hecho determinístico); su
confiabilidad se apoya en REQ-5 (provisional + procedencia) y en los tests de borde.
