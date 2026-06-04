import type { Confidence, Inference, Provenance } from "@/lib/inference";
import { makeInference } from "@/lib/inference";
import type { NutritionTable } from "@/lib/nutrition/schema";
import type { SealResult } from "@/lib/reg-engine";
import type { CandidateFormula, Ingredient, ReformulationPath } from "./types";

/**
 * Generadores DEMO (sin LLM). Producen Inference<T> honestas: confianza moderada
 * y procedencia que declara que NO salieron de un modelo. Es el relleno del v1
 * hasta enchufar Claude en lib/agent/orchestrate.ts.
 */

const prov = (detail: string): Provenance[] => [
  { source: "Generador demo (sin LLM)", detail },
];

const round = (n: number) => Math.round(n * 100) / 100;

/** Deformula una tabla a una fórmula candidata plausible (heurística simple). */
export function demoCandidate(table: NutritionTable): Inference<CandidateFormula> {
  const ingredients: Ingredient[] = [];
  const sugar = table.sugarsG;
  const fat = table.totalFatG ?? table.saturatedFatG;
  const carbsRest = Math.max(0, (table.carbsG ?? sugar) - sugar);

  if (table.basis === "liquid") {
    const solids = round(sugar + fat + 1.2);
    ingredients.push({ name: "Agua", percent: round(Math.max(0, 100 - solids)) });
    if (sugar > 0) ingredients.push({ name: "Azúcar", percent: round(sugar) });
    if (fat > 0) ingredients.push({ name: "Materia grasa", percent: round(fat) });
    ingredients.push({ name: "Acidulante / regulador", percent: 0.2 });
    ingredients.push({ name: "Saborizantes y aditivos", percent: 1.0 });
  } else {
    ingredients.push({ name: "Base (harinas/almidón)", percent: round(Math.max(0, 100 - sugar - fat - carbsRest - 2)) });
    if (sugar > 0) ingredients.push({ name: "Azúcar", percent: round(sugar) });
    if (carbsRest > 0) ingredients.push({ name: "Otros carbohidratos", percent: round(carbsRest) });
    if (fat > 0) ingredients.push({ name: "Materia grasa", percent: round(fat) });
    ingredients.push({ name: "Sal y aditivos", percent: 2.0 });
  }

  const confidence: Confidence = { level: "media", score: 0.55 };
  return makeInference(
    {
      ingredients,
      rationale:
        "Fórmula de partida estimada por balance de macronutrientes de la tabla. " +
        "Punto de partida para el laboratorio, no una formulación final.",
    },
    confidence,
    prov(`base ${table.basis}, azúcares ${sugar} g, grasas ${round(fat)} g`),
  );
}

const PATH_BY_SEAL: Record<
  string,
  Omit<ReformulationPath, "targetSeal">
> = {
  "ALTO EN AZÚCARES": {
    title: "Reemplazo parcial de azúcar por edulcorantes",
    changes: [
      "Sustituir ~40% del azúcar por stevia + eritritol",
      "Ajustar acidez para compensar pérdida de cuerpo",
    ],
    costImpact: "sube",
    organolepticRisk: "medio",
    expectedEffect: "Baja los azúcares por debajo del umbral sin perder dulzor percibido.",
  },
  "ALTO EN SODIO": {
    title: "Reducción de sodio con sales modificadas",
    changes: [
      "Reemplazar parte del NaCl por cloruro de potasio",
      "Usar potenciadores de sabor para sostener salinidad percibida",
    ],
    costImpact: "neutro",
    organolepticRisk: "medio",
    expectedEffect: "Reduce el sodio manteniendo el perfil salino.",
  },
  "ALTO EN GRASAS SATURADAS": {
    title: "Sustitución de grasa saturada",
    changes: [
      "Reemplazar parte de la grasa por aceites altos en oleico",
      "Incorporar fibra o proteína para sostener textura",
    ],
    costImpact: "sube",
    organolepticRisk: "alto",
    expectedEffect: "Baja la grasa saturada cuidando la textura.",
  },
  "ALTO EN CALORÍAS": {
    title: "Reducción de densidad calórica",
    changes: [
      "Bajar azúcar y grasa simultáneamente",
      "Aumentar contenido de agua o fibra",
    ],
    costImpact: "baja",
    organolepticRisk: "medio",
    expectedEffect: "Reduce las calorías por porción bajo el umbral.",
  },
};

/** Un camino de reformulación por cada sello disparado. */
export function demoPaths(
  seals: SealResult,
  instruction?: string,
): Inference<ReformulationPath>[] {
  const note = instruction ? ` · ajustado por: "${instruction}"` : "";
  return seals.seals.map((seal) => {
    const template = PATH_BY_SEAL[seal.label] ?? {
      title: `Reducción de ${seal.label.toLowerCase()}`,
      changes: ["Revisar el ingrediente responsable y reducir su aporte"],
      costImpact: "neutro" as const,
      organolepticRisk: "medio" as const,
      expectedEffect: `Baja ${seal.label} bajo el umbral de ${seal.threshold} ${seal.unit}.`,
    };
    const path: ReformulationPath = { ...template, targetSeal: seal.label };
    if (instruction && /sin sucralosa|sin aspartamo|natural|stevia/i.test(instruction)) {
      path.changes = path.changes.map((c) => c.replace(/sucralosa|aspartamo/gi, "stevia"));
    }
    const confidence: Confidence = { level: "media", score: 0.5 };
    return makeInference(path, confidence, prov(`derivado del sello ${seal.label}${note}`));
  });
}
