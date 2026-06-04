import { Workbench } from "@/components/workbench/Workbench";

export default function Home() {
  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand__mark" aria-hidden>
            ◎
          </span>
          <span className="brand__name">Fooder</span>
          <span className="brand__tag">copiloto de (de)formulación · LATAM</span>
        </div>

        <div className="legend" aria-label="Las dos velocidades">
          <span className="legend__item">
            <span className="legend__chip legend__chip--fact" /> hecho calculado
          </span>
          <span className="legend__item">
            <span className="legend__chip legend__chip--inf" /> sugerencia para validar
          </span>
        </div>
      </header>

      <Workbench />

      <footer className="footnote">
        El sistema propone, el food scientist valida. Fooder augmenta, no certifica.
      </footer>
    </div>
  );
}
