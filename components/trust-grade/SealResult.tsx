import type { SealResult as SealResultData } from "@/lib/reg-engine";

/**
 * <SealResult> — capa DETERMINÍSTICA (north-star §4). Renderiza los octágonos
 * "ALTO EN" como HECHO: negro, sólido, afirmativo, SIN hedge. Nunca debe
 * parecerse a una inferencia.
 */
export function SealResult({ data }: { data: SealResultData }) {
  const { seals } = data;
  return (
    <section className="tg-fact" aria-label="Sellos de advertencia">
      <header className="tg-fact__head">
        <span className="tg-fact__badge">HECHO · CALCULADO</span>
        <span className="tg-fact__norm">{normName(data.norm)}</span>
      </header>

      {seals.length === 0 ? (
        <p className="tg-fact__clear">
          No dispara sellos de advertencia bajo esta norma.
        </p>
      ) : (
        <div className="tg-octagons">
          {seals.map((seal) => (
            <figure key={seal.nutrient} className="octagon">
              <div className="octagon__shape">
                <span className="octagon__alto">ALTO EN</span>
                <span className="octagon__nutrient">{nutrientWord(seal.label)}</span>
              </div>
              <figcaption className="octagon__data">
                {fmt(seal.value)} {seal.unit} · umbral {fmt(seal.threshold)} {seal.unit}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}

function nutrientWord(label: string): string {
  return label.replace(/^ALTO EN\s*/i, "");
}
function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}
function normName(norm: string): string {
  const names: Record<string, string> = {
    OPS: "Perfil OPS/PAHO",
    "NOM-051": "NOM-051 · México",
    "LEY-2120": "Ley 2120 · Colombia",
  };
  return names[norm] ?? norm;
}
