import {
  AlertTriangle,
  BarChart3,
  Bot,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Link2,
  Package,
  Tractor,
  Users,
  Warehouse,
  Wrench,
} from "lucide-react";
import { DealerDemandTable, PartForecastTable } from "./DemandTables";
import type { AgroSection, AgroView } from "./types";

type AgroSectionViewProps = {
  section: AgroSection;
  view: AgroView;
};

const sectionMeta: Record<
  AgroSection,
  {
    title: string;
    subtitle: string;
    icon: typeof Tractor;
  }
> = {
  dashboard: {
    title: "Dashboard",
    subtitle: "Visão executiva da operação.",
    icon: BarChart3,
  },
  machines: {
    title: "Máquinas",
    subtitle: "Frota conectada, status operacional e próximas revisões.",
    icon: Tractor,
  },
  parts: {
    title: "Peças",
    subtitle: "Catálogo, disponibilidade e itens críticos para reposição.",
    icon: Package,
  },
  maintenance: {
    title: "Manutenção",
    subtitle: "Ordens preventivas, corretivas e prioridades do campo.",
    icon: Wrench,
  },
  "machine-hours": {
    title: "Horas máquina",
    subtitle: "Apontamentos de uso por equipamento, fazenda e período.",
    icon: Clock3,
  },
  alerts: {
    title: "Alertas",
    subtitle: "Sinais operacionais priorizados por severidade.",
    icon: AlertTriangle,
  },
  predictions: {
    title: "Previsões",
    subtitle: "Demandas, riscos e recomendações preditivas da IA.",
    icon: BarChart3,
  },
  quotes: {
    title: "Orçamentos",
    subtitle: "Solicitações abertas entre produtor e concessionária.",
    icon: FileText,
  },
  "crop-planning": {
    title: "Planejamento de safra",
    subtitle: "Janelas operacionais, cultura, área e disponibilidade de frota.",
    icon: CalendarDays,
  },
  costs: {
    title: "Custos",
    subtitle: "Custos preventivos, manutenção e impacto por máquina.",
    icon: BarChart3,
  },
  copilot: {
    title: "IA Copilot",
    subtitle: "Perguntas operacionais e recomendações assistidas por IA.",
    icon: Bot,
  },
  reports: {
    title: "Análises e relatórios",
    subtitle: "Indicadores consolidados para tomada de decisão.",
    icon: FileText,
  },
  documents: {
    title: "Documentos técnicos",
    subtitle: "Manuais, notas técnicas e evidências de manutenção.",
    icon: FileText,
  },
  farm: {
    title: "Fazenda",
    subtitle: "Cadastro operacional da propriedade e talhões.",
    icon: Warehouse,
  },
  users: {
    title: "Usuários",
    subtitle: "Perfis, permissões e vínculos de acesso.",
    icon: Users,
  },
  integrations: {
    title: "Integrações",
    subtitle: "Conectores futuros com ERPs, telemetria e fornecedores.",
    icon: Link2,
  },
};

export function AgroSectionView({ section, view }: AgroSectionViewProps) {
  const meta = sectionMeta[section];
  const Icon = meta.icon;

  return (
    <>
      <section className="agro-section-hero">
        <span>
          <Icon aria-hidden="true" />
        </span>
        <div>
          <h2>{meta.title}</h2>
          <p>{meta.subtitle}</p>
        </div>
      </section>

      {renderSection(section, view)}
    </>
  );
}

function renderSection(section: AgroSection, view: AgroView) {
  switch (section) {
    case "machines":
      return <MachinesSection view={view} />;
    case "parts":
      return <PartsSection />;
    case "maintenance":
      return <MaintenanceSection />;
    case "machine-hours":
      return <MachineHoursSection />;
    case "alerts":
      return <AlertsSection />;
    case "predictions":
      return <PartForecastTable />;
    case "quotes":
      return <QuotesSection />;
    case "crop-planning":
      return <CropPlanningSection />;
    case "costs":
      return <CostsSection />;
    case "copilot":
      return <CopilotSection />;
    case "reports":
      return <ReportsSection />;
    case "documents":
      return <DocumentsSection />;
    case "farm":
      return <FarmSection />;
    case "users":
      return <UsersSection />;
    case "integrations":
      return <IntegrationsSection />;
    default:
      return null;
  }
}

function MachinesSection({ view }: { view: AgroView }) {
  return (
    <section className="agro-list-grid">
      {[
        ["CLAAS Lexion 770", "Operacional", "1.250 h", "Próxima revisão em 145 h"],
        ["John Deere 7230R", "Operacional", "890 h", "Próxima revisão em 50 h"],
        ["New Holland CR 6.90", "Atenção", "1.480 h", "Verificar correia do rotor"],
        ["Valtra BT 210", "Operacional", "620 h", "Revisão preventiva em dia"],
      ].map(([name, status, hours, detail]) => (
        <article className="agro-card agro-record-card" key={name}>
          <div className="agro-record-icon">
            <Tractor aria-hidden="true" />
          </div>
          <div>
            <h3>{name}</h3>
            <p>{view === "dealer" ? "Cliente: Fazenda Santa Helena" : "Fazenda Santa Helena"}</p>
            <div className="agro-record-meta">
              <span className={status === "Atenção" ? "agro-risk medium" : "agro-risk low"}>
                {status}
              </span>
              <span>{hours}</span>
            </div>
            <small>{detail}</small>
          </div>
        </article>
      ))}
    </section>
  );
}

function PartsSection() {
  return (
    <>
      <DealerDemandTable />
      <section className="agro-list-grid">
        {["Filtro hidráulico", "Correia do rotor", "Rolamento elevador", "Filtro combustível"].map(
          (part, index) => (
            <article className="agro-card agro-record-card" key={part}>
              <div className="agro-record-icon">
                <Package aria-hidden="true" />
              </div>
              <div>
                <h3>{part}</h3>
                <p>SKU AG-{String(index + 1).padStart(3, "0")}</p>
                <div className="agro-record-meta">
                  <span className={index < 2 ? "agro-risk high" : "agro-risk medium"}>
                    {index < 2 ? "Crítico" : "Monitorar"}
                  </span>
                  <span>Demanda 30 dias</span>
                </div>
              </div>
            </article>
          ),
        )}
      </section>
    </>
  );
}

function MaintenanceSection() {
  return <SimpleTable rows={[
    ["Lexion 770", "Troca filtro hidráulico", "Alta", "Aberta"],
    ["CR 6.90", "Inspeção correia rotor", "Média", "Agendada"],
    ["JD 7230R", "Revisão preventiva", "Baixa", "Concluída"],
  ]} headers={["Máquina", "Serviço", "Prioridade", "Status"]} />;
}

function MachineHoursSection() {
  return <SimpleTable rows={[
    ["CLAAS Lexion 770", "36 h", "Colheita", "Hoje"],
    ["John Deere 7230R", "18 h", "Transbordo", "Ontem"],
    ["Valtra BT 210", "12 h", "Preparo de solo", "Semana atual"],
  ]} headers={["Máquina", "Horas", "Operação", "Período"]} />;
}

function AlertsSection() {
  return (
    <section className="agro-list-grid">
      {[
        ["Filtro hidráulico próximo da troca", "Alta", "Ação recomendada em até 10 dias"],
        ["Correia do rotor com desgaste", "Média", "Verificar nas próximas 20h"],
        ["Revisão preventiva em dia", "Baixa", "Nenhuma ação imediata"],
      ].map(([title, severity, detail]) => (
        <article className="agro-card agro-record-card" key={title}>
          <div className="agro-record-icon warning">
            {severity === "Baixa" ? <CheckCircle2 aria-hidden="true" /> : <AlertTriangle aria-hidden="true" />}
          </div>
          <div>
            <h3>{title}</h3>
            <p>{detail}</p>
            <span className={severity === "Alta" ? "agro-risk high" : severity === "Média" ? "agro-risk medium" : "agro-risk low"}>
              {severity}
            </span>
          </div>
        </article>
      ))}
    </section>
  );
}

function CropPlanningSection() {
  return <SimpleTable rows={[
    ["Soja 2026", "1.240 ha", "Plantio", "72% concluído"],
    ["Milho safrinha", "820 ha", "Planejado", "Início em 38 dias"],
    ["Cobertura", "300 ha", "Monitoramento", "Baixo risco"],
  ]} headers={["Safra", "Área", "Etapa", "Status"]} />;
}

function CostsSection() {
  return <SimpleTable rows={[
    ["Manutenção preventiva", "R$ 18.400", "+12%", "Dentro do previsto"],
    ["Peças críticas", "R$ 42.800", "+21%", "Repor estoque"],
    ["Paradas evitadas", "R$ 96.000", "-8%", "Economia estimada"],
  ]} headers={["Categoria", "Valor", "Variação", "Leitura"]} />;
}

function CopilotSection() {
  return (
    <article className="agro-card agro-empty-state">
      <Bot aria-hidden="true" />
      <h3>Copilot pronto para evoluir</h3>
      <p>
        O painel lateral já responde perguntas com regras locais. O próximo passo será
        conectar recomendações reais sem expor detalhes técnicos ao usuário.
      </p>
    </article>
  );
}

function QuotesSection() {
  return <SimpleTable rows={[
    ["João Batista", "Filtro hidráulico", "Pendente", "Lexion 770"],
    ["Fazenda Santa Helena", "Kit revisão", "Em análise", "Lexion 770"],
    ["João Batista", "Correia do rotor", "Pendente", "Lexion 770"],
  ]} headers={["Solicitante", "Peça", "Status", "Máquina"]} />;
}

function ReportsSection() {
  return <SimpleTable rows={[
    ["Resumo de frota", "PDF", "Atualizado hoje", "Disponível"],
    ["Demanda de peças", "Planilha", "Últimos 30 dias", "Disponível"],
    ["Risco operacional", "Dashboard", "Tempo real", "Disponível"],
  ]} headers={["Relatório", "Formato", "Período", "Status"]} />;
}

function DocumentsSection() {
  return <SimpleTable rows={[
    ["Manual Lexion 770", "Técnico", "Máquina", "Ativo"],
    ["Plano preventivo 500h", "Manutenção", "Frota", "Ativo"],
    ["Checklist colheita", "Operacional", "Safra", "Rascunho"],
  ]} headers={["Documento", "Tipo", "Vínculo", "Status"]} />;
}

function FarmSection() {
  return <SimpleTable rows={[
    ["Fazenda Santa Helena", "Rio Verde - GO", "1.240 ha", "Produtor"],
    ["Talhão Norte", "Soja", "420 ha", "Em operação"],
    ["Talhão Oeste", "Milho", "280 ha", "Planejado"],
  ]} headers={["Nome", "Local/Cultura", "Área", "Status"]} />;
}

function UsersSection() {
  return <SimpleTable rows={[
    ["João Martins", "Produtor", "Administrador", "Ativo"],
    ["Lucas Almeida", "Concessionária", "Pós-venda", "Ativo"],
    ["Marina Costa", "Operação", "Leitura", "Pendente"],
  ]} headers={["Usuário", "Perfil", "Permissão", "Status"]} />;
}

function IntegrationsSection() {
  return <SimpleTable rows={[
    ["Telemetria de máquinas", "Futuro", "Horas operacionais", "Planejado"],
    ["ERP concessionária", "Futuro", "Estoque e orçamentos", "Planejado"],
    ["Clima regional", "Futuro", "Previsões operacionais", "Planejado"],
  ]} headers={["Integração", "Fase", "Área preparada", "Status"]} />;
}

function SimpleTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <article className="agro-card">
      <div className="agro-table-wrap">
        <table className="agro-table">
          <thead>
            <tr>
              {headers.map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.join("-")}>
                {row.map((cell) => (
                  <td key={cell}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}
