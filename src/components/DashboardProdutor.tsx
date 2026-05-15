import { AlertList } from "@/components/AlertList";
import { CopilotPanel } from "@/components/CopilotPanel";
import { KpiCard } from "@/components/KpiCard";
import { MachineCard } from "@/components/MachineCard";
import { PredictionTable } from "@/components/PredictionTable";
import {
  machines,
  operationalSignals,
  produtorAlerts,
  produtorKpis,
  produtorPredictions,
} from "@/lib/mock-data";

export function DashboardProdutor() {
  return (
    <div className="mx-auto max-w-7xl">
      <header className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-normal text-agro-700">
            Dashboard do produtor
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-normal text-slate-950 sm:text-3xl">
            Fazenda Santa Clara
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Controle integrado de frota, manutencao, custo operacional e previsao
            de demanda para a safra atual.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {operationalSignals.map((signal) => {
            const Icon = signal.icon;

            return (
              <div
                className="rounded-lg border border-slate-200 bg-white px-3 py-2"
                key={signal.label}
              >
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Icon className="h-4 w-4 text-agro-700" aria-hidden="true" />
                  {signal.label}
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-950">
                  {signal.value}
                </p>
              </div>
            );
          })}
        </div>
      </header>

      <section className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {produtorKpis.map((kpi) => (
          <KpiCard kpi={kpi} key={kpi.label} />
        ))}
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-[1fr_380px]">
        <div className="space-y-5">
          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-slate-950">
                Maquinas conectadas
              </h2>
              <span className="text-sm text-slate-500">{machines.length} principais</span>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {machines.map((machine) => (
                <MachineCard machine={machine} key={machine.name} />
              ))}
            </div>
          </div>
          <PredictionTable predictions={produtorPredictions} />
        </div>

        <div className="space-y-5">
          <AlertList alerts={produtorAlerts} />
          <CopilotPanel />
        </div>
      </section>
    </div>
  );
}
