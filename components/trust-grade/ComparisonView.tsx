import type { Ingredient } from "@/lib/agent/types";

/** <ComparisonView> — tu producto vs. el del competidor (formulación candidata). */
export function ComparisonView({
  ingredients,
  rationale,
}: {
  ingredients: Ingredient[];
  rationale: string;
}) {
  const total = ingredients.reduce((s, i) => s + i.percent, 0);
  return (
    <div className="formula">
      <ul className="formula__list">
        {ingredients.map((ing, i) => (
          <li key={`${ing.name}-${i}`} className="formula__row">
            <span className="formula__name">{ing.name}</span>
            <span className="formula__bar">
              <span
                className="formula__fill"
                style={{ width: `${Math.min(100, (ing.percent / Math.max(total, 1)) * 100)}%` }}
              />
            </span>
            <span className="formula__pct">{ing.percent}%</span>
          </li>
        ))}
      </ul>
      <p className="formula__rationale">{rationale}</p>
    </div>
  );
}
