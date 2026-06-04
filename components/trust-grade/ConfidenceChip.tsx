import type { Confidence } from "@/lib/inference";

/** Chip de confianza de una inferencia. Baja confianza se muestra, no se esconde. */
export function ConfidenceChip({ confidence }: { confidence: Confidence }) {
  const { level, score } = confidence;
  return (
    <span className={`chip chip--${level}`} title="Nivel de confianza de la sugerencia">
      <span className="chip__dot" aria-hidden />
      confianza {level}
      {typeof score === "number" ? ` · ${Math.round(score * 100)}%` : ""}
    </span>
  );
}
