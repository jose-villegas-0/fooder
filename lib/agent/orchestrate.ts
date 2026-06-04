import type { NutritionTable } from "@/lib/nutrition/schema";
import { evaluateSeals, type NormKey } from "@/lib/reg-engine";
import { demoCandidate, demoPaths } from "./demo";
import type { AnalysisResult } from "./types";

/**
 * Orquesta una pasada del workbench (north-star §2, §7):
 *   gather → act(determinístico: sellos) → act(inferencia: deformular + reformular)
 *
 * HOY: los sellos son un HECHO real (evaluateSeals); las inferencias vienen del
 * generador demo. SEAM: cuando ANTHROPIC_API_KEY esté presente y se implementen
 * los tools, reemplazar demoCandidate/demoPaths por llamadas a Claude vía
 * lib/ai/client.ts, validando la salida con los Zod schemas de ./types y
 * envolviéndola en Inference<T>. La firma de esta función no cambia.
 */
export async function analyze(
  table: NutritionTable,
  norm: NormKey,
  instruction?: string,
): Promise<AnalysisResult> {
  const seals = evaluateSeals(table, norm); // HECHO determinístico

  // TODO(ai): si process.env.ANTHROPIC_API_KEY → tool-use con Claude.
  const candidate = demoCandidate(table);
  const paths = demoPaths(seals, instruction);

  return { table, norm, seals, candidate, paths, demo: true };
}
