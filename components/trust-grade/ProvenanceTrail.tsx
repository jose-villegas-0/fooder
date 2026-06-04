import type { Provenance } from "@/lib/inference";

/** <ProvenanceTrail> — la procedencia ES la documentación inline (north-star §8). */
export function ProvenanceTrail({ provenance }: { provenance: Provenance[] }) {
  return (
    <details className="provenance">
      <summary>
        <span className="provenance__icon" aria-hidden>
          ⌖
        </span>
        ¿De dónde sale esto?
      </summary>
      <ul className="provenance__list">
        {provenance.map((p, i) => (
          <li key={`${p.source}-${i}`}>
            <span className="provenance__src">{p.source}</span>
            {p.detail ? <span className="provenance__detail"> — {p.detail}</span> : null}
          </li>
        ))}
      </ul>
    </details>
  );
}
