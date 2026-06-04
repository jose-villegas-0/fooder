import type { NutritionTable } from "@/lib/nutrition/schema";
import { NORMS, SEAL_LABELS } from "./norms";
import type { NormKey, Seal, SealNutrient, SealResult } from "./types";

/**
 * Motor regulatorio — cálculo DETERMINÍSTICO de sellos "ALTO EN".
 *
 * INVARIANTE (north-star §3-§4): módulo PURO. Calcula sellos por reglas, sin LLM.
 * PROHIBIDO importar `lib/ai/**` o `@anthropic-ai/sdk` (verificado por
 * tests/architecture.test.ts). La salida es un HECHO, no un Inference<T>.
 */

export type { Seal, SealResult, NormKey } from "./types";
export { NORMS, SEAL_LABELS } from "./norms";

/** Nutriente → (campo de la tabla, unidad). */
const FIELD: Record<SealNutrient, { key: keyof NutritionTable; unit: Seal["unit"] }> = {
  calories: { key: "energyKcal", unit: "kcal" },
  sugars: { key: "sugarsG", unit: "g" },
  saturatedFat: { key: "saturatedFatG", unit: "g" },
  sodium: { key: "sodiumMg", unit: "mg" },
};

const NUTRIENTS: SealNutrient[] = ["calories", "sugars", "saturatedFat", "sodium"];

/**
 * Devuelve los sellos que el producto dispara bajo una norma. Un sello se dispara
 * cuando el valor del nutriente alcanza o supera (`>=`) el umbral de la base
 * (solid → por 100 g, liquid → por 100 ml).
 */
export function evaluateSeals(table: NutritionTable, normKey: NormKey): SealResult {
  const thresholds = NORMS[normKey].thresholds[table.basis];
  const seals: Seal[] = [];

  for (const nutrient of NUTRIENTS) {
    const { key, unit } = FIELD[nutrient];
    const value = table[key];
    if (typeof value !== "number") continue;
    const threshold = thresholds[nutrient];
    if (value >= threshold) {
      seals.push({ nutrient, label: SEAL_LABELS[nutrient], value, threshold, unit });
    }
  }

  return { norm: normKey, basis: table.basis, seals };
}
