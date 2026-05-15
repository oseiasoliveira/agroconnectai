import { Clock3, FileText, MessageSquareText, PackagePlus, Plus, Wrench } from "lucide-react";

const quickActions = [
  { label: "Adicionar máquina", icon: Plus },
  { label: "Registrar manutenção", icon: Wrench },
  { label: "Nova peça", icon: PackagePlus },
  { label: "Lançar horas", icon: Clock3 },
  { label: "Gerar relatório", icon: FileText },
  { label: "Fazer pergunta", icon: MessageSquareText },
];

export function ProducerInsights() {
  return (
    <section className="agro-three-col agro-producer-only">
      <article className="agro-card">
        <div className="agro-section-title">
          <h3>Risco de falha por máquina</h3>
          <a href="#">Ver todas</a>
        </div>
        <div className="agro-bar-chart" aria-label="Gráfico de risco por máquina">
          <div className="agro-bar red agro-bar-150" />
          <div className="agro-bar orange agro-bar-95" />
          <div className="agro-bar orange agro-bar-90" />
          <div className="agro-bar agro-bar-55" />
        </div>
        <small>Lexion 770 • JD 7230R • CR 6.90 • Valtra BT 210</small>
      </article>

      <article className="agro-card">
        <div className="agro-section-title">
          <h3>Custo de manutenção</h3>
          <select aria-label="Período do custo de manutenção">
            <option>Últimos 6 meses</option>
          </select>
        </div>
        <div className="agro-line-chart" aria-label="Gráfico de custo de manutenção" />
      </article>

      <article className="agro-card">
        <div className="agro-section-title">
          <h3>Ações rápidas</h3>
        </div>
        <div className="agro-quick-actions">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <button className="agro-quick-action" type="button" key={action.label}>
                <Icon aria-hidden="true" />
                <span>{action.label}</span>
              </button>
            );
          })}
        </div>
      </article>
    </section>
  );
}
