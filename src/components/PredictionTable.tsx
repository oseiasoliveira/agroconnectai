import { ArrowUpRight } from "lucide-react";
import type { Prediction } from "@/lib/types";

export function PredictionTable({ predictions }: { predictions: Prediction[] }) {
  return (
    <section className="surface overflow-hidden rounded-lg">
      <div className="border-b border-slate-200 p-4">
        <h2 className="text-base font-semibold text-slate-950">
          Previsoes de demanda
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Analise preditiva com base em uso, estoque e sazonalidade.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-normal text-slate-500">
            <tr>
              <th className="px-4 py-3">Item</th>
              <th className="px-4 py-3">Atual</th>
              <th className="px-4 py-3">Previsao</th>
              <th className="px-4 py-3">Confianca</th>
              <th className="px-4 py-3">Acao sugerida</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {predictions.map((prediction) => (
              <tr key={prediction.item}>
                <td className="px-4 py-4 font-medium text-slate-950">
                  {prediction.item}
                </td>
                <td className="px-4 py-4 text-slate-600">{prediction.current}</td>
                <td className="px-4 py-4 text-slate-600">
                  {prediction.forecast}
                </td>
                <td className="px-4 py-4">
                  <span className="rounded-full bg-agro-50 px-2.5 py-1 text-xs font-semibold text-agro-700 ring-1 ring-agro-100">
                    {prediction.confidence}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <span className="inline-flex items-center gap-1 font-medium text-agro-700">
                    {prediction.action}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
