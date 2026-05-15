import type { LucideIcon } from "lucide-react";

export type UserRole = "produtor" | "concessionaria";

export type Kpi = {
  label: string;
  value: string;
  trend: string;
  tone: "green" | "amber" | "slate" | "red";
  icon: LucideIcon;
};

export type Alert = {
  title: string;
  description: string;
  priority: "Alta" | "Media" | "Baixa";
  time: string;
};

export type Prediction = {
  item: string;
  current: string;
  forecast: string;
  confidence: string;
  action: string;
};

export type Machine = {
  name: string;
  farm: string;
  status: "Operando" | "Atencao" | "Parada";
  nextMaintenance: string;
  hours: string;
};

export type StockItem = {
  sku: string;
  part: string;
  quantity: number;
  min: number;
  demand: string;
};
