import { describe, expect, it } from "vitest";
import { nutritionTableSchema } from "./schema";

describe("nutritionTableSchema", () => {
  it("valida una bebida azucarada (base líquida)", () => {
    const table = {
      basis: "liquid" as const,
      energyKcal: 180,
      sugarsG: 10.6,
      sodiumMg: 12,
      saturatedFatG: 0,
    };
    expect(nutritionTableSchema.parse(table)).toEqual(table);
  });

  it("rechaza valores negativos", () => {
    expect(() =>
      nutritionTableSchema.parse({
        basis: "solid",
        energyKcal: 100,
        sugarsG: -1,
        sodiumMg: 50,
        saturatedFatG: 2,
      }),
    ).toThrow();
  });

  it("exige la base (solid/liquid)", () => {
    expect(() =>
      nutritionTableSchema.parse({
        energyKcal: 100,
        sugarsG: 5,
        sodiumMg: 50,
        saturatedFatG: 2,
      }),
    ).toThrow();
  });
});
