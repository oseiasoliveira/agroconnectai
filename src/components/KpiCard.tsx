import type { Kpi } from "@/lib/types";

const toneStyles: Record<Kpi["tone"], string> = {
  green: "border-agro-200 bg-agro-50 text-agro-800",
  amber: "border-amber-200 bg-amber-50 text-amber-800",
  slate: "border-slate-200 bg-slate-50 text-slate-800",
  red: "border-red-200 bg-red-50 text-red-800",
};

export function KpiCard({ kpi }: { kpi: Kpi }) {
  const Icon = kpi.icon;

  return (
    <article className="surface rounded-lg p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{kpi.label}</p>
          <strong className="mt-3 block text-2xl font-semibold tracking-normal text-slate-950">
            {kpi.value}
          </strong>
        </div>
        <span className={`rounded-lg border p-2 ${toneStyles[kpi.tone]}`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      <p className="mt-4 text-sm text-slate-600">{kpi.trend}</p>
    </article>
  );
}
