"use client";

import { useState } from "react";
import type { AnalysisResult } from "@/lib/agent/types";
import type { NutritionTable } from "@/lib/nutrition/schema";
import {
  ComparisonView,
  InferenceCard,
  ReformulationPath,
  SealResult,
} from "@/components/trust-grade";

type NormKey = "OPS" | "NOM-051" | "LEY-2120";
type Basis = "solid" | "liquid";

interface FormState {
  basis: Basis;
  norm: NormKey;
  energyKcal: string;
  sugarsG: string;
  sodiumMg: string;
  saturatedFatG: string;
  totalFatG: string;
  carbsG: string;
}

const EMPTY: FormState = {
  basis: "liquid",
  norm: "NOM-051",
  energyKcal: "",
  sugarsG: "",
  sodiumMg: "",
  saturatedFatG: "",
  totalFatG: "",
  carbsG: "",
};

const PRESETS: { label: string; hint: string; state: Partial<FormState> }[] = [
  {
    label: "Bebida láctea achocolatada",
    hint: "líquido · por 100 ml",
    state: { basis: "liquid", norm: "NOM-051", energyKcal: "85", sugarsG: "11", sodiumMg: "60", saturatedFatG: "3.2", totalFatG: "3.5", carbsG: "13" },
  },
  {
    label: "Galletas dulces",
    hint: "sólido · por 100 g",
    state: { basis: "solid", norm: "LEY-2120", energyKcal: "480", sugarsG: "28", sodiumMg: "420", saturatedFatG: "9", totalFatG: "20", carbsG: "64" },
  },
];

const LOOP_STEPS = (norm: NormKey) => [
  "Leyendo la tabla nutricional",
  `Calculando sellos (${norm})`,
  "Deformulando la fórmula de partida",
  "Buscando caminos de reformulación",
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function Workbench() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [running, setRunning] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);
  const [error, setError] = useState<string | null>(null);
  const [steering, setSteering] = useState("");
  const [adopted, setAdopted] = useState<Set<string>>(new Set());
  const [confirm, setConfirm] = useState<{ id: string; label: string } | null>(null);

  const set = (k: keyof FormState, v: string) =>
    setForm((f) => ({ ...f, [k]: v }) as FormState);
  const applyPreset = (p: Partial<FormState>) => {
    setForm({ ...EMPTY, ...p });
    setResult(null);
    setAdopted(new Set());
    setError(null);
  };

  function toTable(): NutritionTable | null {
    const num = (s: string) => (s.trim() === "" ? Number.NaN : Number(s));
    const energyKcal = num(form.energyKcal);
    const sugarsG = num(form.sugarsG);
    const sodiumMg = num(form.sodiumMg);
    const saturatedFatG = num(form.saturatedFatG);
    if ([energyKcal, sugarsG, sodiumMg, saturatedFatG].some(Number.isNaN)) return null;
    const table: NutritionTable = { basis: form.basis, energyKcal, sugarsG, sodiumMg, saturatedFatG };
    if (form.totalFatG.trim()) table.totalFatG = Number(form.totalFatG);
    if (form.carbsG.trim()) table.carbsG = Number(form.carbsG);
    return table;
  }

  async function run(instruction?: string) {
    const table = toTable();
    if (!table) {
      setError("Completá energía, azúcares, sodio y grasas saturadas con números válidos.");
      return;
    }
    setError(null);
    setRunning(true);
    if (!instruction) setResult(null);

    const steps = LOOP_STEPS(form.norm);
    for (let i = 0; i < steps.length; i++) {
      setActiveStep(i);
      await sleep(420);
    }

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ table, norm: form.norm, instruction }),
      });
      if (!res.ok) throw new Error("La pasada falló");
      const data: AnalysisResult = await res.json();
      setResult(data);
    } catch {
      setError("No se pudo completar la pasada. Reintentá.");
    } finally {
      setRunning(false);
      setActiveStep(-1);
    }
  }

  function requestAdopt(id: string, label: string) {
    setConfirm({ id, label });
  }
  function doAdopt() {
    if (!confirm) return;
    setAdopted((s) => new Set(s).add(confirm.id));
    setConfirm(null);
  }

  const steps = LOOP_STEPS(form.norm);

  return (
    <div className="wb">
      {/* ───────────── Dock de input ───────────── */}
      <aside className="dock">
        <div className="dock__section">
          <h2 className="dock__h">Producto a analizar</h2>
          <p className="dock__lead">
            Cargá la tabla nutricional —tuya o del competidor— y dejá que el copiloto
            calcule sellos y proponga caminos.
          </p>
          <div className="presets">
            {PRESETS.map((p) => (
              <button key={p.label} type="button" className="preset" onClick={() => applyPreset(p.state)}>
                <span className="preset__label">{p.label}</span>
                <span className="preset__hint">{p.hint}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="dock__section">
          <div className="seg">
            <label className={`seg__opt ${form.basis === "liquid" ? "is-on" : ""}`}>
              <input type="radio" name="basis" checked={form.basis === "liquid"} onChange={() => set("basis", "liquid")} />
              Líquido · 100 ml
            </label>
            <label className={`seg__opt ${form.basis === "solid" ? "is-on" : ""}`}>
              <input type="radio" name="basis" checked={form.basis === "solid"} onChange={() => set("basis", "solid")} />
              Sólido · 100 g
            </label>
          </div>

          <label className="field">
            <span className="field__label">Norma / país</span>
            <select className="field__input" value={form.norm} onChange={(e) => set("norm", e.target.value)}>
              <option value="NOM-051">NOM-051 · México</option>
              <option value="LEY-2120">Ley 2120 · Colombia</option>
              <option value="OPS">Perfil OPS / PAHO</option>
            </select>
          </label>

          <div className="grid2">
            <NumberField label="Energía" unit="kcal" value={form.energyKcal} onChange={(v) => set("energyKcal", v)} />
            <NumberField label="Azúcares" unit="g" value={form.sugarsG} onChange={(v) => set("sugarsG", v)} />
            <NumberField label="Sodio" unit="mg" value={form.sodiumMg} onChange={(v) => set("sodiumMg", v)} />
            <NumberField label="Grasas sat." unit="g" value={form.saturatedFatG} onChange={(v) => set("saturatedFatG", v)} />
            <NumberField label="Grasas tot." unit="g" value={form.totalFatG} onChange={(v) => set("totalFatG", v)} optional />
            <NumberField label="Carbohidratos" unit="g" value={form.carbsG} onChange={(v) => set("carbsG", v)} optional />
          </div>

          {error ? <p className="error">{error}</p> : null}

          <button type="button" className="btn btn--primary" disabled={running} onClick={() => run()}>
            {running ? "Analizando…" : "Analizar producto"}
          </button>
          <p className="dock__norm">
            ⚠️ Umbrales provisionales de demo — no son cifras regulatorias validadas.
          </p>
        </div>
      </aside>

      {/* ───────────── Canvas / taller ───────────── */}
      <main className="canvas">
        {running ? <AgentLoop steps={steps} active={activeStep} /> : null}

        {!running && !result ? (
          <div className="empty">
            <div className="empty__mark">◎</div>
            <h2 className="empty__h">El taller está vacío</h2>
            <p className="empty__p">
              Elegí un ejemplo o cargá una tabla y presioná <strong>Analizar</strong>.
              Vas a ver el copiloto trabajar paso a paso: hechos en negro, sugerencias
              para validar en violeta.
            </p>
          </div>
        ) : null}

        {result && !running ? (
          <div className="results">
            <SealResult data={result.seals} />

            <InferenceCard
              title="Fórmula candidata de partida"
              inference={result.candidate}
              onAdopt={() => requestAdopt("candidate", "la fórmula candidata")}
            >
              <ComparisonView
                ingredients={result.candidate.value.ingredients}
                rationale={result.candidate.value.rationale}
              />
              {adopted.has("candidate") ? <AdoptedTag /> : null}
            </InferenceCard>

            {result.paths.length > 0 ? (
              <div className="paths">
                <h2 className="paths__h">Caminos de reformulación</h2>
                <div className="paths__grid">
                  {result.paths.map((p, i) => (
                    <div key={i}>
                      <ReformulationPath
                        inference={p}
                        onAdopt={() => requestAdopt(`path-${i}`, `el camino “${p.value.title}”`)}
                      />
                      {adopted.has(`path-${i}`) ? <AdoptedTag /> : null}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="paths__none">Sin sellos que bajar: no hay caminos que proponer.</p>
            )}

            {/* Steering: el volante en lenguaje natural */}
            <form
              className="steer"
              onSubmit={(e) => {
                e.preventDefault();
                if (steering.trim()) run(steering.trim());
              }}
            >
              <input
                className="steer__input"
                placeholder="Dirigí al copiloto… p. ej. “sin sucralosa, mantené el costo”"
                value={steering}
                onChange={(e) => setSteering(e.target.value)}
              />
              <button type="submit" className="btn btn--ghost" disabled={running}>
                Recalcular
              </button>
            </form>
          </div>
        ) : null}
      </main>

      {/* Confirmación de alto riesgo */}
      {confirm ? (
        <div className="modal" role="dialog" aria-modal>
          <div className="modal__card">
            <h3 className="modal__h">Antes de adoptar</h3>
            <p className="modal__p">
              Vas a adoptar <strong>{confirm.label}</strong> como punto de partida.
              Esto <strong>no es una etiqueta final</strong>: lo validás en laboratorio.
            </p>
            <div className="modal__actions">
              <button type="button" className="btn btn--ghost" onClick={() => setConfirm(null)}>
                Cancelar
              </button>
              <button type="button" className="btn btn--highrisk" onClick={doAdopt}>
                Confirmo — lo validaré
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function NumberField({
  label,
  unit,
  value,
  onChange,
  optional,
}: {
  label: string;
  unit: string;
  value: string;
  onChange: (v: string) => void;
  optional?: boolean;
}) {
  return (
    <label className="field">
      <span className="field__label">
        {label} {optional ? <span className="field__opt">(opc.)</span> : null}
      </span>
      <span className="field__wrap">
        <input
          className="field__input"
          type="number"
          inputMode="decimal"
          min="0"
          step="any"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <span className="field__unit">{unit}</span>
      </span>
    </label>
  );
}

function AgentLoop({ steps, active }: { steps: string[]; active: number }) {
  return (
    <div className="loop" aria-live="polite">
      <span className="loop__badge">copiloto trabajando</span>
      <ol className="loop__list">
        {steps.map((s, i) => {
          const state = i < active ? "done" : i === active ? "now" : "todo";
          return (
            <li key={s} className={`loop__item loop__item--${state}`}>
              <span className="loop__dot" aria-hidden />
              {s}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function AdoptedTag() {
  return <p className="adopted">✓ Adoptada — pendiente de validación en laboratorio</p>;
}
