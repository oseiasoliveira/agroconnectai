import { AlertList } from "@/components/AlertList";
import { CopilotPanel } from "@/components/CopilotPanel";
import { KpiCard } from "@/components/KpiCard";
import { PredictionTable } from "@/components/PredictionTable";
import { StockTable } from "@/components/StockTable";
import {
  concessionariaAlerts,
  concessionariaKpis,
  concessionariaPredictions,
  machines,
  stockItems,
} from "@/lib/mock-data";

export function DashboardConcessionaria() {
  return (
    <div className="mx-auto max-w-7xl">
      <header className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-normal text-agro-700">
            Dashboard da concessionaria
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-normal text-slate-950 sm:text-3xl">
            Operacao regional pos-venda
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Visao comercial e tecnica para antecipar demanda, proteger estoque e
            priorizar atendimento aos produtores.
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
          <p className="text-xs font-medium text-slate-500">Clientes ativos</p>
          <p className="mt-1 text-2xl font-semibold text-slate-950">284</p>
        </div>
      </header>

      <section className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {concessionariaKpis.map((kpi) => (
          <KpiCard kpi={kpi} key={kpi.label} />
        ))}
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-[1fr_380px]">
        <div className="space-y-5">
          <StockTable items={stockItems} />
          <PredictionTable predictions={concessionariaPredictions} />
        </div>

        <div className="space-y-5">
          <section className="surface rounded-lg p-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-slate-950">
                Frotas em atendimento
              </h2>
              <span className="text-sm text-slate-500">{machines.length} criticas</span>
            </div>
            <div className="mt-4 space-y-3">
              {machines.map((machine) => (
                <div
                  className="rounded-lg border border-slate-200 bg-slate-50 p-3"
                  key={machine.name}
                >
                  <p className="text-sm font-semibold text-slate-950">{machine.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{machine.farm}</p>
                  <p className="mt-3 text-xs font-medium text-agro-700">
                    Status: {machine.status} | Revisao: {machine.nextMaintenance}
                  </p>
                </div>
              ))}
            </div>
          </section>
          <AlertList alerts={concessionariaAlerts} />
          <CopilotPanel />
        </div>
      </section>
    </div>
  );
}
