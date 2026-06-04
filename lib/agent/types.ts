import { z } from "zod";
import type { Inference } from "@/lib/inference";
import type { NutritionTable } from "@/lib/nutrition/schema";
import type { NormKey, SealResult } from "@/lib/reg-engine";

/** Un ingrediente de una fórmula candidata. */
export const ingredientSchema = z.object({
  name: z.string().min(1),
  percent: z.number().min(0).max(100),
});
export type Ingredient = z.infer<typeof ingredientSchema>;

/** Fórmula candidata de partida (inferida — nunca un hecho). */
export const candidateFormulaSchema = z.object({
  ingredients: z.array(ingredientSchema).min(1),
  rationale: z.string(),
});
export type CandidateFormula = z.infer<typeof candidateFormulaSchema>;

/** Un camino de reformulación para bajar un sello. */
export const reformulationPathSchema = z.object({
  title: z.string(),
  targetSeal: z.string(), // p.ej. "ALTO EN AZÚCARES"
  changes: z.array(z.string()).min(1),
  costImpact: z.enum(["baja", "neutro", "sube"]),
  organolepticRisk: z.enum(["bajo", "medio", "alto"]),
  expectedEffect: z.string(),
});
export type ReformulationPath = z.infer<typeof reformulationPathSchema>;

/**
 * Resultado completo de una pasada del workbench.
 * `seals` es un HECHO (determinístico). `candidate` y `paths` son INFERENCIAS.
 */
export interface AnalysisResult {
  table: NutritionTable;
  norm: NormKey;
  seals: SealResult;
  candidate: Inference<CandidateFormula>;
  paths: Inference<ReformulationPath>[];
  /** true cuando las inferencias vienen del generador demo (sin LLM). */
  demo: boolean;
}
