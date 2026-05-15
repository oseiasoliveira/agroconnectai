import { dealerDemand, partForecast } from "./agro-data";
import type { PartDemand } from "./types";

const riskLabels: Record<PartDemand["risk"], string> = {
  high: "Alto",
  medium: "Médio",
  low: "Baixo",
};

export function DealerDemandTable() {
  return (
    <section className="agro-dealer-only">
      <article className="agro-card">
        <div className="agro-section-title">
          <h3>Dashboard concessionária</h3>
          <a href="#">Ver todos</a>
        </div>

        <div className="agro-table-wrap">
          <table className="agro-table">
            <thead>
              <tr>
                <th>Peça</th>
                <th>Estoque</th>
                <th>Mínimo</th>
                <th>Demanda prevista</th>
                <th>Risco</th>
              </tr>
            </thead>
            <tbody>
              {dealerDemand.map((item) => (
                <tr key={item.part}>
                  <td>{item.part}</td>
                  <td>{item.stock}</td>
                  <td>{item.minimum}</td>
                  <td>{item.demand}</td>
                  <td>
                    <span className={`agro-risk ${item.risk}`}>
                      {riskLabels[item.risk]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </section>
  );
}

export function PartForecastTable() {
  return (
    <section className="agro-two-col">
      <article className="agro-card">
        <div className="agro-section-title">
          <h3>Previsão de demanda de peças</h3>
          <a href="#">Relatório completo</a>
        </div>

        <div className="agro-table-wrap">
          <table className="agro-table">
            <thead>
              <tr>
                <th>Peça</th>
                <th>Máquina</th>
                <th>Demanda</th>
                <th>Período</th>
                <th>Risco</th>
                <th>Ação</th>
              </tr>
            </thead>
            <tbody>
              {partForecast.map((item) => (
                <tr key={item.part}>
                  <td>{item.part}</td>
                  <td>{item.machine}</td>
                  <td>{item.demand}</td>
                  <td>{item.period}</td>
                  <td>
                    <span className={`agro-risk ${item.risk}`}>
                      {riskLabels[item.risk]}
                    </span>
                  </td>
                  <td>{item.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>

      <article className="agro-card">
        <div className="agro-section-title">
          <h3>Análise IA</h3>
        </div>

        <p className="agro-analysis-copy">
          A demanda de <strong>filtro hidráulico</strong> deve aumentar nos próximos
          30 dias devido ao início da colheita na região de Rio Verde.
        </p>

        <strong>Recomendação:</strong>
        <ul className="agro-recommendations">
          <li>Comprar 22 unidades</li>
          <li>Priorizar fornecedores A e B</li>
          <li>Estoque ideal: 34 unidades</li>
        </ul>
      </article>
    </section>
  );
}
