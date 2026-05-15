import { CheckCircle2, TriangleAlert } from "lucide-react";

export function MachineOverview() {
  return (
    <section className="agro-two-col agro-producer-only">
      <article className="agro-card">
        <div className="agro-section-title">
          <h3>Visão geral das máquinas</h3>
          <a href="#">Ver todas</a>
        </div>

        <div className="agro-machine-feature">
          <div className="agro-machine-img" />
          <div>
            <h3>CLAAS Lexion 770</h3>
            <span className="agro-tag">Operacional</span>

            <div className="agro-machine-stats">
              <div>
                <h3>1.250 h</h3>
                <small>Horas atuais</small>
              </div>
              <div>
                <h3>145 h</h3>
                <small>Próxima revisão</small>
              </div>
            </div>
          </div>
        </div>
      </article>

      <article className="agro-card">
        <div className="agro-section-title">
          <h3>Alertas inteligentes</h3>
          <a href="#">Ver todos</a>
        </div>

        <div className="agro-alert">
          <div className="agro-alert-icon agro-bg-red">
            <TriangleAlert aria-hidden="true" />
          </div>
          <div>
            <strong>Filtro hidráulico próximo da troca</strong>
            <br />
            <small>Lexion 770 • Troca recomendada em até 10 dias</small>
          </div>
        </div>

        <div className="agro-alert">
          <div className="agro-alert-icon agro-bg-orange">
            <TriangleAlert aria-hidden="true" />
          </div>
          <div>
            <strong>Correia do rotor com desgaste acima da média</strong>
            <br />
            <small>Verificar nas próximas 20h</small>
          </div>
        </div>

        <div className="agro-alert">
          <div className="agro-alert-icon agro-bg-green">
            <CheckCircle2 aria-hidden="true" />
          </div>
          <div>
            <strong>Revisão preventiva em dia</strong>
            <br />
            <small>John Deere 7230R • Próxima revisão em 50h</small>
          </div>
        </div>
      </article>
    </section>
  );
}
