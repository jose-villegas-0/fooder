import { describe, expect, it } from "vitest";
import { z } from "zod";
import { inferenceSchema, makeInference } from "./index";

const schema = inferenceSchema(z.string());

describe("Inference<T>", () => {
  it("makeInference produce isFinal:false y valida contra el schema", () => {
    const inf = makeInference(
      "stevia 0.5%",
      { level: "media", score: 0.6 },
      [{ source: "deformulación LLM", detail: "candidata de partida" }],
    );
    expect(inf.isFinal).toBe(false);
    expect(schema.parse(inf)).toEqual(inf);
  });

  it("rechaza isFinal:true (no existe la palabra final)", () => {
    expect(() =>
      schema.parse({
        value: "x",
        confidence: { level: "alta" },
        provenance: [{ source: "s" }],
        isFinal: true,
      }),
    ).toThrow();
  });

  it("exige al menos una fuente de procedencia", () => {
    expect(() =>
      schema.parse({
        value: "x",
        confidence: { level: "alta" },
        provenance: [],
        isFinal: false,
      }),
    ).toThrow();
  });
});
