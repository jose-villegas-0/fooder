/** Nutrientes que pueden disparar un sello "ALTO EN". */
export type SealNutrient = "calories" | "sugars" | "saturatedFat" | "sodium";

/** Normas soportadas en el v0. */
export type NormKey = "OPS" | "NOM-051" | "LEY-2120";

export type Basis = "solid" | "liquid";

/** Un sello disparado, con el dato auditable que lo justifica. */
export interface Seal {
  nutrient: SealNutrient;
  label: string;
  value: number;
  threshold: number;
  unit: "g" | "mg" | "kcal";
}

/**
 * Perfil de una norma: umbrales por base. `provisional` marca cifras de demo NO
 * validadas; `source` documenta su procedencia (north-star §3: honestidad incluso
 * en la capa determinística).
 */
export interface NormProfile {
  key: NormKey;
  name: string;
  provisional: boolean;
  source: string;
  thresholds: Record<Basis, Record<SealNutrient, number>>;
}

/** Resultado determinístico: qué sellos dispara el producto bajo una norma. */
export interface SealResult {
  norm: NormKey;
  basis: Basis;
  seals: Seal[];
}
