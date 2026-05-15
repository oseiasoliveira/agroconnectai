import type { LucideIcon } from "lucide-react";

export type AgroView = "producer" | "dealer";

export type AgroSection =
  | "dashboard"
  | "machines"
  | "parts"
  | "maintenance"
  | "machine-hours"
  | "alerts"
  | "predictions"
  | "quotes"
  | "crop-planning"
  | "costs"
  | "copilot"
  | "reports"
  | "documents"
  | "farm"
  | "users"
  | "integrations";

export type KpiMetric = {
  label: string;
  value: string;
  helper: string;
  tone: "green" | "orange" | "red";
  icon: LucideIcon;
  scope?: AgroView;
};

export type NavigationItem = {
  id: AgroSection;
  label: string;
  icon: LucideIcon;
};

export type PartDemand = {
  part: string;
  machine?: string;
  stock?: number;
  minimum?: number;
  demand: string;
  period?: string;
  risk: "high" | "medium" | "low";
  action?: string;
};
