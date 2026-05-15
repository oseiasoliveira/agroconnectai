import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import type { Alert } from "@/lib/types";

const priorityStyle: Record<Alert["priority"], string> = {
  Alta: "bg-red-50 text-red-700 ring-red-100",
  Media: "bg-amber-50 text-amber-700 ring-amber-100",
  Baixa: "bg-agro-50 text-agro-700 ring-agro-100",
};

const priorityIcon = {
  Alta: AlertTriangle,
  Media: Info,
  Baixa: CheckCircle2,
};

export function AlertList({ alerts }: { alerts: Alert[] }) {
  return (
    <section className="surface rounded-lg p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-base font-semibold text-slate-950">Alertas operacionais</h2>
        <span className="text-sm text-slate-500">{alerts.length} ativos</span>
      </div>

      <div className="mt-4 space-y-3">
        {alerts.map((alert) => {
          const Icon = priorityIcon[alert.priority];

          return (
            <article
              className="rounded-lg border border-slate-200 bg-slate-50 p-3"
              key={alert.title}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 rounded-md p-1.5 ring-1 ${priorityStyle[alert.priority]}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-slate-950">
                      {alert.title}
                    </h3>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ${priorityStyle[alert.priority]}`}
                    >
                      {alert.priority}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {alert.description}
                  </p>
                </div>
                <span className="whitespace-nowrap text-xs font-medium text-slate-400">
                  {alert.time}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
