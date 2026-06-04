import type { ReactNode } from "react";
import type { Inference } from "@/lib/inference";
import { ConfidenceChip } from "./ConfidenceChip";
import { ProvenanceTrail } from "./ProvenanceTrail";

/**
 * <InferenceCard> — capa PROBABILÍSTICA (north-star §3-§5). Envuelve TODA salida
 * AI con sus afordances de confianza horneadas: chip de confianza, procedencia y
 * el sello "sugerencia para validar". NO existe affordance de "palabra final".
 *
 * Visualmente NUNCA debe parecerse a un <SealResult> (dos velocidades epistémicas).
 */
export function InferenceCard<T>({
  title,
  inference,
  children,
  onAdopt,
  highRiskLabel = "Adoptar (requiere tu validación)",
}: {
  title: string;
  inference: Inference<T>;
  children: ReactNode;
  /** Acción de ALTO RIESGO: adoptar la sugerencia. Pide validación explícita. */
  onAdopt?: () => void;
  highRiskLabel?: string;
}) {
  return (
    <article className="inference">
      <header className="inference__head">
        <div className="inference__titleRow">
          <span className="inference__kind">SUGERENCIA · IA</span>
          <h3 className="inference__title">{title}</h3>
        </div>
        <ConfidenceChip confidence={inference.confidence} />
      </header>

      <div className="inference__body">{children}</div>

      <footer className="inference__foot">
        <p className="inference__disclaimer">
          El sistema propone, vos validás. <strong>Sugerencia para validar</strong> —
          nunca una etiqueta final.
        </p>
        <ProvenanceTrail provenance={inference.provenance} />
        {onAdopt ? (
          <button type="button" className="btn btn--highrisk" onClick={onAdopt}>
            {highRiskLabel}
          </button>
        ) : null}
      </footer>
    </article>
  );
}
