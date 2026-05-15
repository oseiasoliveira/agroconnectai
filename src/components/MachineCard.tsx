import { CircleGauge, Wrench } from "lucide-react";
import type { Machine } from "@/lib/types";

const statusStyle: Record<Machine["status"], string> = {
  Operando: "bg-agro-50 text-agro-700 ring-agro-100",
  Atencao: "bg-amber-50 text-amber-700 ring-amber-100",
  Parada: "bg-red-50 text-red-700 ring-red-100",
};

export function MachineCard({ machine }: { machine: Machine }) {
  return (
    <article className="surface rounded-lg p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-slate-950">{machine.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{machine.farm}</p>
        </div>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusStyle[machine.status]}`}
        >
          {machine.status}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-slate-50 p-3">
          <div className="flex items-center gap-2 text-slate-500">
            <CircleGauge className="h-4 w-4" aria-hidden="true" />
            <span className="text-xs font-medium">Horas</span>
          </div>
          <p className="mt-2 text-sm font-semibold text-slate-950">{machine.hours}</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-3">
          <div className="flex items-center gap-2 text-slate-500">
            <Wrench className="h-4 w-4" aria-hidden="true" />
            <span className="text-xs font-medium">Proxima</span>
          </div>
          <p className="mt-2 text-sm font-semibold text-slate-950">
            {machine.nextMaintenance}
          </p>
        </div>
      </div>
    </article>
  );
}
