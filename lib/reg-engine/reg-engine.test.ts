import { describe, expect, it } from "vitest";
import { REG_ENGINE_READY } from "./index";

describe("reg-engine (placeholder)", () => {
  it("el módulo está listo para recibir las reglas de sellos", () => {
    expect(REG_ENGINE_READY).toBe(true);
  });
});
