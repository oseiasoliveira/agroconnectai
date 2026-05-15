import {
  BarChart3,
  Bell,
  Bot,
  CircleDollarSign,
  Clock3,
  FileText,
  Home,
  Package,
  ShieldAlert,
  Tractor,
  Wrench,
} from "lucide-react";
import type { KpiMetric, NavigationItem, PartDemand } from "./types";

export const producerKpis: KpiMetric[] = [
  {
    label: "Máquinas ativas",
    value: "4",
    helper: "Todas operacionais",
    tone: "green",
    icon: Tractor,
  },
  {
    label: "Próximas revisões",
    value: "2",
    helper: "Nos próximos 15 dias",
    tone: "orange",
    icon: Wrench,
  },
  {
    label: "Risco operacional",
    value: "Médio",
    helper: "Atenção necessária",
    tone: "red",
    icon: ShieldAlert,
  },
  {
    label: "Custo preventivo mês",
    value: "R$ 18.400",
    helper: "+12% vs mês anterior",
    tone: "green",
    icon: CircleDollarSign,
  },
];

export const dealerKpis: KpiMetric[] = [
  ...producerKpis.slice(0, 3),
  {
    label: "Demanda prevista 30 dias",
    value: "R$ 420.000",
    helper: "+12% vs mês anterior",
    tone: "green",
    icon: CircleDollarSign,
  },
];

export const navigationGroups: Array<{
  title?: string;
  items: NavigationItem[];
}> = [
  {
    items: [{ id: "dashboard", label: "Dashboard", icon: Home }],
  },
  {
    title: "Operação",
    items: [
      { id: "machines", label: "Máquinas", icon: Tractor },
      { id: "parts", label: "Peças", icon: Package },
      { id: "maintenance", label: "Manutenção", icon: Wrench },
      { id: "machine-hours", label: "Horas máquina", icon: Clock3 },
      { id: "alerts", label: "Alertas", icon: Bell },
    ],
  },
  {
    title: "Planejamento",
    items: [
      { id: "predictions", label: "Previsões", icon: BarChart3 },
      { id: "quotes", label: "Orçamentos", icon: FileText },
    ],
  },
  {
    title: "Inteligência",
    items: [
      { id: "copilot", label: "IA Copilot", icon: Bot },
    ],
  },
];

export const dealerDemand: PartDemand[] = [
  {
    part: "Filtro hidráulico",
    stock: 12,
    minimum: 20,
    demand: "34",
    risk: "high",
  },
  {
    part: "Correia do rotor",
    stock: 5,
    minimum: 15,
    demand: "14",
    risk: "high",
  },
  {
    part: "Rolamento elevador",
    stock: 3,
    minimum: 10,
    demand: "9",
    risk: "high",
  },
  {
    part: "Filtro combustível",
    stock: 18,
    minimum: 20,
    demand: "18",
    risk: "medium",
  },
];

export const partForecast: PartDemand[] = [
  {
    part: "Filtro hidráulico",
    machine: "Lexion 770",
    demand: "8 unidades",
    period: "30 dias",
    risk: "high",
    action: "Comprar 6",
  },
  {
    part: "Correia do rotor",
    machine: "Lexion 770",
    demand: "4 unidades",
    period: "30 dias",
    risk: "medium",
    action: "Comprar 2",
  },
  {
    part: "Rolamento elevador",
    machine: "Lexion 770",
    demand: "2 unidades",
    period: "45 dias",
    risk: "low",
    action: "Monitorar",
  },
];
