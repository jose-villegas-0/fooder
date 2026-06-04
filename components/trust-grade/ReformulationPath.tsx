import type { Inference } from "@/lib/inference";
import type { ReformulationPath as PathData } from "@/lib/agent/types";
import { InferenceCard } from "./InferenceCard";

const COST_LABEL: Record<PathData["costImpact"], string> = {
  baja: "Costo ↓",
  neutro: "Costo =",
  sube: "Costo ↑",
};

/** <ReformulationPath> — un camino para bajar un sello, como inferencia. */
export function ReformulationPath({
  inference,
  onAdopt,
}: {
  inference: Inference<PathData>;
  onAdopt?: () => void;
}) {
  const path = inference.value;
  return (
    <InferenceCard
      title={path.title}
      inference={inference}
      onAdopt={onAdopt}
      highRiskLabel="Adoptar camino (validar en lab)"
    >
      <div className="path__target">
        <span className="path__targetLabel">Baja:</span>
        <span className="path__seal">{path.targetSeal}</span>
      </div>

      <ul className="path__changes">
        {path.changes.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>

      <p className="path__effect">{path.expectedEffect}</p>

      <div className="path__meta">
        <span className={`tag tag--cost-${path.costImpact}`}>{COST_LABEL[path.costImpact]}</span>
        <span className={`tag tag--risk-${path.organolepticRisk}`}>
          Riesgo organoléptico: {path.organolepticRisk}
        </span>
      </div>
    </InferenceCard>
  );
}
