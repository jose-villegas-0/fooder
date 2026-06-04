import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();

function tsFilesIn(dir: string): string[] {
  const abs = join(root, dir);
  if (!existsSync(abs)) return [];
  const out: string[] = [];
  for (const entry of readdirSync(abs, { withFileTypes: true })) {
    const rel = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...tsFilesIn(rel));
    else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) out.push(rel);
  }
  return out;
}

describe("arquitectura de confiabilidad (north-star §3-§5)", () => {
  it("REQ-4: reg-engine NO importa el cliente AI", () => {
    const offenders: string[] = [];
    for (const file of tsFilesIn("lib/reg-engine")) {
      const src = readFileSync(join(root, file), "utf8");
      if (/from\s+["'](@\/lib\/ai|.*\/lib\/ai|@anthropic-ai\/sdk)/.test(src)) {
        offenders.push(file);
      }
    }
    expect(offenders, `reg-engine debe ser determinístico: ${offenders.join(", ")}`).toEqual([]);
  });

  it("REQ-5: existe el hogar de Inference<T> (lib/inference)", () => {
    expect(existsSync(join(root, "lib/inference/index.ts"))).toBe(true);
  });

  it("REQ-6: existe la paleta trust-grade (components/trust-grade)", () => {
    expect(existsSync(join(root, "components/trust-grade/index.ts"))).toBe(true);
  });

  it("REQ-8: .env.local.example con ANTHROPIC_API_KEY y .gitignore cubre .env.local", () => {
    const example = readFileSync(join(root, ".env.local.example"), "utf8");
    expect(example).toMatch(/ANTHROPIC_API_KEY=/);
    const gitignore = readFileSync(join(root, ".gitignore"), "utf8");
    expect(gitignore).toMatch(/\.env\.local/);
  });
});
