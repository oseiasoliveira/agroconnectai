"use client";

import {
  BarChart3,
  Bell,
  Building2,
  ChevronRight,
  Home,
  Leaf,
  LogOut,
  PackageSearch,
  Settings,
  Tractor,
  Wrench,
} from "lucide-react";
import type { UserRole } from "@/lib/types";

type SidebarProps = {
  activeRole: UserRole;
  onChangeRole: (role: UserRole) => void;
  onLogout: () => void;
};

const navItems = [
  { label: "Visao geral", icon: Home },
  { label: "Maquinas", icon: Tractor },
  { label: "Manutencao", icon: Wrench },
  { label: "Estoque", icon: PackageSearch },
  { label: "Analises", icon: BarChart3 },
  { label: "Alertas", icon: Bell },
  { label: "Configuracoes", icon: Settings },
];

export function Sidebar({ activeRole, onChangeRole, onLogout }: SidebarProps) {
  return (
    <aside className="border-b border-slate-200 bg-white lg:min-h-screen lg:border-b-0 lg:border-r">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4 lg:px-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-agro-700 text-white">
              <Leaf className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-950">AgroConnectAI</p>
              <p className="text-xs text-slate-500">SaaS operacional</p>
            </div>
          </div>
          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            type="button"
            onClick={onLogout}
            aria-label="Sair"
            title="Sair"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 lg:p-5">
          <div className="grid grid-cols-2 gap-2 rounded-lg bg-slate-100 p-1">
            <button
              className={`flex items-center justify-center gap-2 rounded-md px-2 py-2 text-sm font-semibold transition ${
                activeRole === "produtor"
                  ? "bg-white text-agro-700 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
              type="button"
              onClick={() => onChangeRole("produtor")}
            >
              <Leaf className="h-4 w-4" aria-hidden="true" />
              Produtor
            </button>
            <button
              className={`flex items-center justify-center gap-2 rounded-md px-2 py-2 text-sm font-semibold transition ${
                activeRole === "concessionaria"
                  ? "bg-white text-agro-700 shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
              type="button"
              onClick={() => onChangeRole("concessionaria")}
            >
              <Building2 className="h-4 w-4" aria-hidden="true" />
              Dealer
            </button>
          </div>
        </div>

        <nav className="flex-1 overflow-x-auto px-4 pb-4 lg:overflow-visible lg:px-5">
          <div className="flex gap-2 lg:block lg:space-y-1">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const active = index === 0;

              return (
                <button
                  className={`flex min-w-fit items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition lg:w-full ${
                    active
                      ? "bg-agro-50 text-agro-800"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                  }`}
                  key={item.label}
                  type="button"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {item.label}
                  </span>
                  {active ? (
                    <ChevronRight className="hidden h-4 w-4 lg:block" aria-hidden="true" />
                  ) : null}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="hidden p-5 lg:block">
          <div className="rounded-lg border border-agro-100 bg-agro-50 p-4">
            <p className="text-sm font-semibold text-agro-950">IA conectada</p>
            <p className="mt-2 text-xs leading-5 text-agro-800">
              Prototipo com dados mockados, pronto para evoluir para API e banco.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
