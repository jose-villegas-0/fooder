import type { NormKey, NormProfile, SealNutrient } from "./types";

/**
 * ⚠️ UMBRALES PROVISIONALES DE DEMO — NO SON CIFRAS REGULATORIAS VALIDADAS.
 *
 * Decisión del producto (2026-06-04): "lo más fácil para la demo, el detalle
 * después". Se usan valores absolutos representativos (estilo ley chilena) para
 * que la demo muestre sellos disparándose. En el v0 las tres normas comparten
 * estos números. `provisional: true` y `source` lo declaran honestamente; la
 * tabla real, diferenciada por norma, se carga en una tarea futura validada por
 * el responsable regulatorio.
 */

const DEMO_THRESHOLDS: NormProfile["thresholds"] = {
  // por 100 g
  solid: { calories: 275, sugars: 10, saturatedFat: 4, sodium: 400 },
  // por 100 ml
  liquid: { calories: 70, sugars: 5, saturatedFat: 3, sodium: 100 },
};

const DEMO_SOURCE =
  "PROVISIONAL — valores de demo (referencia absoluta estilo Chile Ley 20.606). " +
  "Pendiente de validación regulatoria por norma.";

export const NORMS: Record<NormKey, NormProfile> = {
  OPS: {
    key: "OPS",
    name: "Perfil de nutrientes OPS/PAHO",
    provisional: true,
    source: DEMO_SOURCE,
    thresholds: DEMO_THRESHOLDS,
  },
  "NOM-051": {
    key: "NOM-051",
    name: "NOM-051 (México)",
    provisional: true,
    source: DEMO_SOURCE,
    thresholds: DEMO_THRESHOLDS,
  },
  "LEY-2120": {
    key: "LEY-2120",
    name: "Ley 2120 (Colombia)",
    provisional: true,
    source: DEMO_SOURCE,
    thresholds: DEMO_THRESHOLDS,
  },
};

/** Etiqueta del octágono por nutriente. */
export const SEAL_LABELS: Record<SealNutrient, string> = {
  calories: "ALTO EN CALORÍAS",
  sugars: "ALTO EN AZÚCARES",
  saturatedFat: "ALTO EN GRASAS SATURADAS",
  sodium: "ALTO EN SODIO",
};
