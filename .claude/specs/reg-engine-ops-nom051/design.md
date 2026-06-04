# Design — reg-engine-ops-nom051

> Fase 2. Decisiones técnicas. Umbrales PROVISIONALES de demo (no regulatorios).

## Archivos
    lib/reg-engine/
    ├── types.ts          # Seal, SealNutrient, NormKey, NormProfile, SealResult
    ├── norms.ts          # tabla de umbrales por norma (PROVISIONAL, provisional:true)
    ├── index.ts          # evaluateSeals() — reemplaza el placeholder
    ├── reg-engine.test.ts# REQ-1,2,3,6
    └── norms.test.ts     # REQ-5

## Tipos (types.ts)
    type SealNutrient = "calories" | "sugars" | "saturatedFat" | "sodium";
    type NormKey = "OPS" | "NOM-051" | "LEY-2120";
    interface Seal {
      nutrient: SealNutrient;
      label: string;        // "ALTO EN AZÚCARES", etc.
      value: number;        // valor del producto en la base usada
      threshold: number;    // umbral excedido
      unit: "g" | "mg" | "kcal";
    }
    interface NormProfile {
      key: NormKey;
      name: string;
      provisional: boolean; // true mientras sean cifras de demo
      source: string;       // procedencia / nota "a validar"
      thresholds: Record<"solid" | "liquid", Record<SealNutrient, number>>;
    }
    interface SealResult {
      norm: NormKey;
      basis: "solid" | "liquid";
      seals: Seal[];
    }

## Mapeo nutriente → campo de NutritionTable
    calories     → energyKcal     (unit kcal)
    sugars       → sugarsG        (unit g)
    saturatedFat → saturatedFatG  (unit g)
    sodium       → sodiumMg       (unit mg)

## Umbrales PROVISIONALES de demo (norms.ts)
Valores representativos estilo ley chilena (absolutos, fáciles para demo). Las 3
normas comparten estos números en el v0 de demo; `provisional: true` y `source`
lo declaran. El detalle real por norma se carga después (tarea futura).

    solid  (por 100 g):  calories 275 kcal · sugars 10 g · saturatedFat 4 g · sodium 400 mg
    liquid (por 100 ml): calories 70 kcal  · sugars 5 g  · saturatedFat 3 g · sodium 100 mg

## Lógica (index.ts)
    evaluateSeals(table: NutritionTable, normKey: NormKey): SealResult
      - profile = NORMS[normKey]
      - thr = profile.thresholds[table.basis]
      - para cada nutriente: value = mapField(table); si value >= thr[nutriente]
        → push Seal { nutrient, label, value, threshold, unit }
      - return { norm: normKey, basis: table.basis, seals }
    Pura, sin imports de lib/ai ni red. Importa NutritionTable (schema, no AI).

## Etiquetas
    calories → "ALTO EN CALORÍAS"
    sugars → "ALTO EN AZÚCARES"
    saturatedFat → "ALTO EN GRASAS SATURADAS"
    sodium → "ALTO EN SODIO"

## Workload (Gate del leader)
~6 archivos / ~300-350L, de los cuales norms.ts es tabla de datos. Recomendación:
**unidad única** (Opción A) — el grueso es dato de bajo costo de review y la lógica
real (evaluateSeals) son ~30 líneas. Decisión tomada: unidad única, demo-speed.
