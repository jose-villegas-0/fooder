import { z } from "zod";

/**
 * Tabla nutricional NORMALIZADA que consume el reg-engine.
 *
 * Valores expresados por 100 g (solid) o por 100 ml (liquid). La base importa:
 * los perfiles de nutrientes (OPS, NOM-051, Ley 2120) aplican umbrales distintos
 * a sólidos y líquidos. Todos los valores son no negativos.
 */

const grams = z.number().min(0);

export const nutritionTableSchema = z.object({
  /** Base de cálculo: por 100 g (sólido) o por 100 ml (líquido). */
  basis: z.enum(["solid", "liquid"]),
  energyKcal: z.number().min(0),
  /** Azúcares totales (g). */
  sugarsG: grams,
  /** Azúcares añadidos (g), si se conocen. */
  addedSugarsG: grams.optional(),
  sodiumMg: z.number().min(0),
  saturatedFatG: grams,
  transFatG: grams.optional(),
  totalFatG: grams.optional(),
  proteinG: grams.optional(),
  carbsG: grams.optional(),
});

export type NutritionTable = z.infer<typeof nutritionTableSchema>;
