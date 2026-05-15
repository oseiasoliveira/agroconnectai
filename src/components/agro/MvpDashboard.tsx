"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  CircleDollarSign,
  Clock3,
  Package,
  Loader2,
  Send,
  Tractor,
  Wrench,
} from "lucide-react";
import { CopilotWidget } from "./CopilotWidget";
import type { AgroView } from "./types";

type ProducerMachine = {
  id?: string;
  name: string;
  type: string;
  hours: string;
  nextMaintenance: string;
  status: string;
};

type ProducerAlert = {
  title: string;
  risk: string;
  detail: string;
};

type ProducerForecast = {
  part: string;
  demand: string;
  action: string;
  risk: string;
  partId?: string;
  machineId?: string | null;
};

type ProducerData = {
  metrics: {
    machines: number;
    currentHours: string;
    maintenance: number;
    alerts: number;
  };
  machines: ProducerMachine[];
  alerts: ProducerAlert[];
  partForecast: ProducerForecast[];
};

type DealerStock = {
  part: string;
  stock: string;
  min: string;
  demand: string;
  risk: string;
  recommendation: string;
};

type DealerOpportunity = {
  source: string;
  part: string;
  status: string;
  machine: string;
};

type DealerData = {
  metrics: {
    stockItems: number;
    criticalParts: number;
    demand: number;
    opportunities: number;
  };
  stock: DealerStock[];
  opportunities: DealerOpportunity[];
};

const producerFallback: ProducerData = {
  metrics: {
    machines: 3,
    currentHours: "1.250 h",
    maintenance: 3,
    alerts: 3,
  },
  machines: [
    {
      name: "CLAAS Lexion 770",
      type: "Colheitadeira",
      hours: "1.250 h",
      nextMaintenance: "Revisão em 145 h",
      status: "Operacional",
    },
    {
      name: "John Deere 7230R",
      type: "Trator",
      hours: "890 h",
      nextMaintenance: "Revisão em 50 h",
      status: "Operacional",
    },
    {
      name: "New Holland CR 6.90",
      type: "Colheitadeira",
      hours: "1.480 h",
      nextMaintenance: "Verificar correia do rotor",
      status: "Atenção",
    },
  ],
  alerts: [
    {
      title: "Filtro hidráulico próximo da troca",
      risk: "Alto",
      detail: "Troca recomendada em até 10 dias",
    },
    {
      title: "Correia do rotor com desgaste",
      risk: "Médio",
      detail: "Verificar nas próximas 20 horas",
    },
    {
      title: "Revisão preventiva pendente",
      risk: "Médio",
      detail: "Agendar revisão antes do pico da safra",
    },
  ],
  partForecast: [
    { part: "Filtro hidráulico", demand: "18 un.", action: "Comprar 10", risk: "Alto" },
    { part: "Correia do rotor", demand: "9 un.", action: "Comprar 7", risk: "Alto" },
    { part: "Filtro combustível", demand: "12 un.", action: "Comprar 8", risk: "Médio" },
  ],
};

const dealerFallback: DealerData = {
  metrics: {
    stockItems: 33,
    criticalParts: 2,
    demand: 50,
    opportunities: 3,
  },
  stock: [
    { part: "Filtro hidráulico", stock: "12", min: "20", demand: "18 un.", risk: "Alto", recommendation: "Comprar 10" },
    { part: "Correia do rotor", stock: "5", min: "15", demand: "9 un.", risk: "Alto", recommendation: "Comprar 7" },
    { part: "Rolamento elevador", stock: "9", min: "10", demand: "6 un.", risk: "Médio", recommendation: "Comprar 4" },
    { part: "Kit revisão", stock: "7", min: "8", demand: "5 un.", risk: "Baixo", recommendation: "Comprar 3" },
  ],
  opportunities: [
    { source: "João Batista", part: "Filtro hidráulico", status: "Pendente", machine: "Lexion 770" },
    { source: "Fazenda Santa Helena", part: "Kit revisão", status: "Em análise", machine: "Lexion 770" },
    { source: "João Batista", part: "Correia do rotor", status: "Pendente", machine: "Lexion 770" },
  ],
};

type MvpDashboardProps = {
  view: AgroView;
};

export function MvpDashboard({ view }: MvpDashboardProps) {
  if (view === "dealer") {
    return <DealerDashboard />;
  }

  return <ProducerDashboard />;
}

function ProducerDashboard() {
  const [data, setData] = useState<ProducerData>(producerFallback);
  const [quoteStatus, setQuoteStatus] = useState<string | null>(null);
  const [requestingQuote, setRequestingQuote] = useState(false);
  const [loading, setLoading] = useState(true);
  const [dataMessage, setDataMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/api/dashboard/producer")
      .then((response) => (response.ok ? response.json() : null))
      .then((payload: (ProducerData & { ready?: boolean }) | null) => {
        if (active && payload?.ready) {
          setData(payload);
          setDataMessage(null);
        } else if (active) {
          setDataMessage("Usando dados demonstrativos enquanto o banco nao esta conectado.");
        }
      })
      .catch(() => {
        if (active) {
          setDataMessage("Nao foi possivel carregar o banco agora. Mantive os dados demonstrativos.");
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const highRiskForecast = useMemo(
    () => data.partForecast.find((item) => item.risk === "Alto") ?? data.partForecast[0],
    [data.partForecast],
  );

  async function requestQuote() {
    setRequestingQuote(true);
    setQuoteStatus("Enviando solicitação...");

    try {
      const response = await fetch("/api/quote-requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          partId: highRiskForecast?.partId,
          machineId: highRiskForecast?.machineId,
          partName: highRiskForecast?.part ?? "Filtro hidráulico",
          message:
            "Solicito orçamento para peça com previsão de alto risco operacional.",
        }),
      });

      const payload = (await response.json()) as { message?: string };
      setQuoteStatus(payload.message ?? "Solicitação enviada.");
    } catch {
      setQuoteStatus(
        "Não foi possível solicitar o orçamento agora. Verifique a conexão e tente novamente.",
      );
    } finally {
      setRequestingQuote(false);
    }
  }

  return (
    <section className="agro-dashboard-grid">
      <div className="agro-content-grid">
        <DashboardNotice loading={loading} message={dataMessage} />

        <section className="agro-kpi-grid">
          <MetricCard
            icon={Tractor}
            label="Máquinas da fazenda"
            value={String(data.metrics.machines)}
            detail="Operação da fazenda"
          />
          <MetricCard
            icon={Clock3}
            label="Horas atuais"
            value={data.metrics.currentHours}
            detail="Máquina principal"
          />
          <MetricCard
            icon={Wrench}
            label="Próximas manutenções"
            value={String(data.metrics.maintenance)}
            detail="Ordens preventivas"
          />
          <MetricCard
            icon={AlertTriangle}
            label="Alertas"
            value={String(data.metrics.alerts)}
            detail="Exigem acompanhamento"
            tone="orange"
          />
        </section>

        <section className="agro-list-grid">
          {data.machines.map((machine) => (
            <article className="agro-card agro-record-card" key={machine.id ?? machine.name}>
              <div className="agro-record-icon">
                <Tractor aria-hidden="true" />
              </div>
              <div>
                <h3>{machine.name}</h3>
                <p>{machine.type}</p>
                <div className="agro-record-meta">
                  <span
                    className={
                      machine.status === "Atenção"
                        ? "agro-risk medium"
                        : "agro-risk low"
                    }
                  >
                    {machine.status}
                  </span>
                  <span>{machine.hours}</span>
                </div>
                <small>{machine.nextMaintenance}</small>
              </div>
            </article>
          ))}
        </section>

        <section className="agro-two-col">
          <article className="agro-card">
            <div className="agro-section-title">
              <h3>Alertas</h3>
            </div>
            <div className="agro-stack-list">
              {data.alerts.map((alert) => (
                <div className="agro-compact-row" key={alert.title}>
                  <AlertTriangle aria-hidden="true" />
                  <div>
                    <strong>{alert.title}</strong>
                    <small>{alert.detail}</small>
                  </div>
                  <span
                    className={alert.risk === "Alto" ? "agro-risk high" : "agro-risk medium"}
                  >
                    {alert.risk}
                  </span>
                </div>
              ))}
            </div>
          </article>

          <article className="agro-card">
            <div className="agro-section-title">
              <h3>Previsão de peças</h3>
              <button
                className="agro-inline-action"
                type="button"
                onClick={requestQuote}
                disabled={requestingQuote}
              >
                <Send aria-hidden="true" />
                Solicitar orçamento
              </button>
            </div>
            <div className="agro-stack-list">
              {data.partForecast.map((forecast) => (
                <div className="agro-compact-row" key={forecast.part}>
                  <Package aria-hidden="true" />
                  <div>
                    <strong>{forecast.part}</strong>
                    <small>Demanda prevista: {forecast.demand}</small>
                  </div>
                  <span
                    className={forecast.risk === "Alto" ? "agro-risk high" : "agro-risk medium"}
                  >
                    {forecast.action}
                  </span>
                </div>
              ))}
            </div>
            {quoteStatus ? <p className="agro-action-status">{quoteStatus}</p> : null}
          </article>
        </section>
      </div>

      <CopilotWidget userType="producer" />
    </section>
  );
}

function DealerDashboard() {
  const [data, setData] = useState<DealerData>(dealerFallback);
  const [loading, setLoading] = useState(true);
  const [dataMessage, setDataMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    fetch("/api/dashboard/dealer")
      .then((response) => (response.ok ? response.json() : null))
      .then((payload: (DealerData & { ready?: boolean }) | null) => {
        if (active && payload?.ready) {
          setData(payload);
          setDataMessage(null);
        } else if (active) {
          setDataMessage("Usando dados demonstrativos enquanto o banco nao esta conectado.");
        }
      })
      .catch(() => {
        if (active) {
          setDataMessage("Nao foi possivel carregar o banco agora. Mantive os dados demonstrativos.");
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="agro-dashboard-grid">
      <div className="agro-content-grid">
        <DashboardNotice loading={loading} message={dataMessage} />

        <section className="agro-kpi-grid">
          <MetricCard
            icon={Boxes}
            label="Itens em estoque"
            value={String(data.metrics.stockItems)}
            detail="Peças monitoradas"
          />
          <MetricCard
            icon={AlertTriangle}
            label="Peças críticas"
            value={String(data.metrics.criticalParts)}
            detail="Risco alto de ruptura"
            tone="orange"
          />
          <MetricCard
            icon={ArrowUpRight}
            label="Demanda prevista"
            value={`${data.metrics.demand} un.`}
            detail="Próximos 30 dias"
          />
          <MetricCard
            icon={CircleDollarSign}
            label="Oportunidades"
            value={String(data.metrics.opportunities)}
            detail="Orçamentos recebidos"
          />
        </section>

        <article className="agro-card">
          <div className="agro-section-title">
            <h3>Estoque, risco de ruptura e recomendação de compra</h3>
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
                  <th>Recomendação</th>
                </tr>
              </thead>
              <tbody>
                {data.stock.map((item) => (
                  <tr key={item.part}>
                    <td>{item.part}</td>
                    <td>{item.stock}</td>
                    <td>{item.min}</td>
                    <td>{item.demand}</td>
                    <td>
                      <span
                        className={
                          item.risk === "Alto"
                            ? "agro-risk high"
                            : item.risk === "Médio"
                              ? "agro-risk medium"
                              : "agro-risk low"
                        }
                      >
                        {item.risk}
                      </span>
                    </td>
                    <td>{item.recommendation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="agro-card">
          <div className="agro-section-title">
            <h3>Oportunidades recebidas</h3>
          </div>
          <div className="agro-stack-list">
            {data.opportunities.map((opportunity) => (
              <div
                className="agro-compact-row"
                key={`${opportunity.source}-${opportunity.part}`}
              >
                <CheckCircle2 aria-hidden="true" />
                <div>
                  <strong>{opportunity.source}</strong>
                  <small>
                    {opportunity.part} para {opportunity.machine}
                  </small>
                </div>
                <span className="agro-risk medium">{opportunity.status}</span>
              </div>
            ))}
          </div>
        </article>
      </div>

      <CopilotWidget userType="dealer" />
    </section>
  );
}

function DashboardNotice({
  loading,
  message,
}: {
  loading: boolean;
  message: string | null;
}) {
  if (!loading && !message) {
    return null;
  }

  return (
    <div className="agro-dashboard-notice">
      {loading ? <Loader2 className="agro-spin" aria-hidden="true" /> : <AlertTriangle />}
      <span>{loading ? "Carregando dados do dashboard..." : message}</span>
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  detail,
  tone = "green",
}: {
  icon: typeof Tractor;
  label: string;
  value: string;
  detail: string;
  tone?: "green" | "orange";
}) {
  return (
    <article className="agro-card agro-kpi-card">
      <div className={`agro-kpi-icon agro-kpi-${tone}`}>
        <Icon aria-hidden="true" />
      </div>
      <div>
        <small>{label}</small>
        <h3>{value}</h3>
        <small className={tone === "orange" ? "agro-warning-text" : "agro-success-text"}>
          {detail}
        </small>
      </div>
    </article>
  );
}
