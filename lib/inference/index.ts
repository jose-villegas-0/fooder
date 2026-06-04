import { z } from "zod";

/**
 * Inference<T> — envoltorio reliability-first de TODA salida AI (north-star §3).
 *
 * El sistema propone, el humano valida. Por eso:
 * - `isFinal` es SIEMPRE el literal `false`: no existe la "palabra final".
 * - `provenance` es obligatorio y no vacío: toda inferencia muestra de dónde sale.
 * - `confidence` señala el nivel; baja confianza se muestra, no se esconde.
 */

export const confidenceSchema = z.object({
  level: z.enum(["alta", "media", "baja"]),
  score: z.number().min(0).max(1).optional(),
});

export const provenanceSchema = z.object({
  /** Origen de la inferencia: modelo, regla, dato de entrada, etc. */
  source: z.string().min(1),
  /** Detalle opcional para auditar (prompt, campo de la etiqueta, etc.). */
  detail: z.string().optional(),
});

/** Factory de schema: envuelve cualquier schema de valor en un Inference. */
export function inferenceSchema<T extends z.ZodTypeAny>(value: T) {
  return z.object({
    value,
    confidence: confidenceSchema,
    provenance: z.array(provenanceSchema).min(1),
    isFinal: z.literal(false),
  });
}

export type Confidence = z.infer<typeof confidenceSchema>;
export type ConfidenceLevel = Confidence["level"];
export type Provenance = z.infer<typeof provenanceSchema>;

export interface Inference<T> {
  value: T;
  confidence: Confidence;
  provenance: Provenance[];
  isFinal: false;
}

/** Construye un Inference<T> garantizando `isFinal: false`. */
export function makeInference<T>(
  value: T,
  confidence: Confidence,
  provenance: Provenance[],
): Inference<T> {
  return { value, confidence, provenance, isFinal: false };
}
