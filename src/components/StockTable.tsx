import type { StockItem } from "@/lib/types";

export function StockTable({ items }: { items: StockItem[] }) {
  return (
    <section className="surface overflow-hidden rounded-lg">
      <div className="border-b border-slate-200 p-4">
        <h2 className="text-base font-semibold text-slate-950">Estoque de pecas</h2>
        <p className="mt-1 text-sm text-slate-500">
          Itens priorizados por demanda prevista e saldo minimo.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-normal text-slate-500">
            <tr>
              <th className="px-4 py-3">SKU</th>
              <th className="px-4 py-3">Peca</th>
              <th className="px-4 py-3">Saldo</th>
              <th className="px-4 py-3">Minimo</th>
              <th className="px-4 py-3">Demanda</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {items.map((item) => {
              const critical = item.quantity < item.min;

              return (
                <tr key={item.sku}>
                  <td className="px-4 py-4 font-semibold text-slate-950">
                    {item.sku}
                  </td>
                  <td className="px-4 py-4 text-slate-600">{item.part}</td>
                  <td className="px-4 py-4">
                    <span
                      className={
                        critical
                          ? "font-semibold text-red-700"
                          : "font-semibold text-agro-700"
                      }
                    >
                      {item.quantity}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-600">{item.min}</td>
                  <td className="px-4 py-4">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                      {item.demand}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
