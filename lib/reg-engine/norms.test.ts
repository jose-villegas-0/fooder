import { describe, expect, it } from "vitest";
import { NORMS } from "./norms";

describe("NORMS (perfiles regulatorios)", () => {
  it("REQ-5: cada norma es provisional y declara su fuente mientras sean cifras de demo", () => {
    for (const profile of Object.values(NORMS)) {
      expect(profile.provisional).toBe(true);
      expect(profile.source).toMatch(/PROVISIONAL/);
    }
  });

  it("cada norma define umbrales para solid y liquid en los 4 nutrientes", () => {
    for (const profile of Object.values(NORMS)) {
      for (const basis of ["solid", "liquid"] as const) {
        const t = profile.thresholds[basis];
        expect(Object.keys(t).sort()).toEqual(["calories", "saturatedFat", "sodium", "sugars"]);
      }
    }
  });
});
