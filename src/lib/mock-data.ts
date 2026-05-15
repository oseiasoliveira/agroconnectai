import {
  Activity,
  Boxes,
  CircleDollarSign,
  Clock3,
  CloudSun,
  Fuel,
  Gauge,
  Tractor,
  Warehouse,
  Wrench,
} from "lucide-react";
import type { Alert, Kpi, Machine, Prediction, StockItem } from "@/lib/types";

// Dados ficticios isolados para futura substituicao por API e banco.
export const produtorKpis: Kpi[] = [
  {
    label: "Maquinas ativas",
    value: "18",
    trend: "+3 em operacao hoje",
    tone: "green",
    icon: Tractor,
  },
  {
    label: "Custo por hectare",
    value: "R$ 214",
    trend: "-8% vs. safra anterior",
    tone: "slate",
    icon: CircleDollarSign,
  },
  {
    label: "Manutencoes pendentes",
    value: "5",
    trend: "2 criticas nas proximas 48h",
    tone: "amber",
    icon: Wrench,
  },
  {
    label: "Risco climatico",
    value: "Moderado",
    trend: "Janela de chuva em 72h",
    tone: "green",
    icon: CloudSun,
  },
];

export const concessionariaKpis: Kpi[] = [
  {
    label: "Frotas monitoradas",
    value: "126",
    trend: "+14 novas conexoes",
    tone: "green",
    icon: Gauge,
  },
  {
    label: "Estoque critico",
    value: "32",
    trend: "9 itens com ruptura prevista",
    tone: "red",
    icon: Boxes,
  },
  {
    label: "Chamados abertos",
    value: "47",
    trend: "Tempo medio 5h 20min",
    tone: "amber",
    icon: Clock3,
  },
  {
    label: "Receita pos-venda",
    value: "R$ 1,8 mi",
    trend: "+16% no trimestre",
    tone: "green",
    icon: Warehouse,
  },
];

export const produtorAlerts: Alert[] = [
  {
    title: "Filtro hidraulico perto do limite",
    description: "Trator JD 8370R deve trocar o filtro antes de 14 horas de uso.",
    priority: "Alta",
    time: "Agora",
  },
  {
    title: "Janela ideal de pulverizacao",
    description: "Talhao 08 tem vento e umidade favoraveis amanha cedo.",
    priority: "Media",
    time: "2h",
  },
  {
    title: "Consumo de combustivel acima da media",
    description: "Colheitadeira CR 7.90 consumiu 11% acima do previsto.",
    priority: "Baixa",
    time: "Hoje",
  },
];

export const concessionariaAlerts: Alert[] = [
  {
    title: "Ruptura provavel em correias AX-44",
    description: "A demanda regional deve superar o estoque em 6 dias.",
    priority: "Alta",
    time: "Agora",
  },
  {
    title: "Pico de manutencao preventiva",
    description: "22 maquinas de clientes atingem janela de revisao nesta semana.",
    priority: "Media",
    time: "1h",
  },
  {
    title: "Cliente premium sem SLA confirmado",
    description: "Fazenda Boa Vista aguarda aprovacao de atendimento remoto.",
    priority: "Alta",
    time: "3h",
  },
];

export const produtorPredictions: Prediction[] = [
  {
    item: "Plantio talhao 12",
    current: "67% concluido",
    forecast: "Finaliza em 2 dias",
    confidence: "91%",
    action: "Realocar trator auxiliar",
  },
  {
    item: "Oleos lubrificantes",
    current: "148 litros",
    forecast: "Baixo em 9 dias",
    confidence: "86%",
    action: "Comprar lote preventivo",
  },
  {
    item: "Horas de colheita",
    current: "312h mes",
    forecast: "+18% na proxima semana",
    confidence: "88%",
    action: "Antecipar revisao",
  },
];

export const concessionariaPredictions: Prediction[] = [
  {
    item: "Bicos pulverizadores",
    current: "420 un.",
    forecast: "Demanda +34%",
    confidence: "93%",
    action: "Reposicao em 48h",
  },
  {
    item: "Kits revisao 500h",
    current: "76 kits",
    forecast: "Ruptura em 11 dias",
    confidence: "89%",
    action: "Transferir estoque",
  },
  {
    item: "Tecnicos campo norte",
    current: "8 agendas",
    forecast: "Capacidade 96%",
    confidence: "84%",
    action: "Abrir escala extra",
  },
];

export const machines: Machine[] = [
  {
    name: "John Deere 8370R",
    farm: "Fazenda Santa Clara",
    status: "Operando",
    nextMaintenance: "14h",
    hours: "1.284h",
  },
  {
    name: "Case IH Axial-Flow 7250",
    farm: "Fazenda Boa Safra",
    status: "Atencao",
    nextMaintenance: "6h",
    hours: "2.041h",
  },
  {
    name: "New Holland CR 7.90",
    farm: "Fazenda Rio Verde",
    status: "Parada",
    nextMaintenance: "Em aberto",
    hours: "1.876h",
  },
];

export const stockItems: StockItem[] = [
  {
    sku: "AX-44",
    part: "Correia de transmissao",
    quantity: 18,
    min: 30,
    demand: "Alta",
  },
  {
    sku: "FH-209",
    part: "Filtro hidraulico",
    quantity: 64,
    min: 40,
    demand: "Media",
  },
  {
    sku: "OP-500",
    part: "Kit oleo premium 500h",
    quantity: 12,
    min: 22,
    demand: "Alta",
  },
  {
    sku: "SN-18",
    part: "Sensor de nivel",
    quantity: 41,
    min: 15,
    demand: "Baixa",
  },
];

export const operationalSignals = [
  {
    label: "Disponibilidade de frota",
    value: "94%",
    icon: Activity,
  },
  {
    label: "Combustivel economizado",
    value: "1.240 L",
    icon: Fuel,
  },
];
