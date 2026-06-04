import { describe, expect, it } from "vitest";
import type { NutritionTable } from "@/lib/nutrition/schema";
import { evaluateSeals } from "./index";
import { NORMS } from "./norms";

const base = (over: Partial<NutritionTable>): NutritionTable => ({
  basis: "solid",
  energyKcal: 0,
  sugarsG: 0,
  sodiumMg: 0,
  saturatedFatG: 0,
  ...over,
});

describe("evaluateSeals", () => {
  it("REQ-1/6: una bebida azucarada dispara AZÚCARES y CALORÍAS con dato auditable", () => {
    // liquid: sugars≥5, calories≥70
    const drink = base({ basis: "liquid", energyKcal: 180, sugarsG: 10.6, sodiumMg: 12 });
    const result = evaluateSeals(drink, "NOM-051");
    const nutrients = result.seals.map((s) => s.nutrient).sort();
    expect(nutrients).toEqual(["calories", "sugars"]);
    const sugar = result.seals.find((s) => s.nutrient === "sugars");
    expect(sugar).toMatchObject({ label: "ALTO EN AZÚCARES", value: 10.6, threshold: 5, unit: "g" });
  });

  it("REQ-2: bordes de umbral (just below / at / above) para sodio sólido (400 mg)", () => {
    const below = evaluateSeals(base({ sodiumMg: 399.9 }), "OPS");
    const at = evaluateSeals(base({ sodiumMg: 400 }), "OPS");
    const above = evaluateSeals(base({ sodiumMg: 400.1 }), "OPS");
    expect(below.seals.some((s) => s.nutrient === "sodium")).toBe(false);
    expect(at.seals.some((s) => s.nutrient === "sodium")).toBe(true);
    expect(above.seals.some((s) => s.nutrient === "sodium")).toBe(true);
  });

  it("REQ-3: usa umbrales según la base (sugars=6 dispara en liquid pero no en solid)", () => {
    const asLiquid = evaluateSeals(base({ basis: "liquid", sugarsG: 6 }), "LEY-2120");
    const asSolid = evaluateSeals(base({ basis: "solid", sugarsG: 6 }), "LEY-2120");
    expect(asLiquid.seals.some((s) => s.nutrient === "sugars")).toBe(true); // ≥5
    expect(asSolid.seals.some((s) => s.nutrient === "sugars")).toBe(false); // <10
  });

  it("un producto liviano no dispara ningún sello", () => {
    const result = evaluateSeals(base({ energyKcal: 30, sugarsG: 1, sodiumMg: 10, saturatedFatG: 0.5 }), "OPS");
    expect(result.seals).toEqual([]);
  });

  it("evalúa contra todas las normas soportadas", () => {
    for (const key of Object.keys(NORMS) as Array<keyof typeof NORMS>) {
      const r = evaluateSeals(base({ saturatedFatG: 10 }), key);
      expect(r.norm).toBe(key);
      expect(r.seals.some((s) => s.nutrient === "saturatedFat")).toBe(true);
    }
  });
});
