import { Bot, SendHorizonal, Sparkles } from "lucide-react";

const suggestions = [
  "Priorize a revisao do equipamento em atencao antes da proxima frente de colheita.",
  "Reposicione estoque de filtros para reduzir risco de parada nao planejada.",
  "A janela climatica favorece manutencao preventiva no periodo da tarde.",
];

export function CopilotPanel() {
  return (
    <section className="surface rounded-lg p-4">
      <div className="flex items-center gap-3">
        <span className="rounded-lg bg-agro-600 p-2 text-white">
          <Bot className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-base font-semibold text-slate-950">
            Copiloto AgroConnectAI
          </h2>
          <p className="text-sm text-slate-500">IA operacional em modo demonstracao</p>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {suggestions.map((suggestion) => (
          <div
            className="flex gap-3 rounded-lg border border-agro-100 bg-agro-50 p-3"
            key={suggestion}
          >
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-agro-700" />
            <p className="text-sm leading-6 text-agro-950">{suggestion}</p>
          </div>
        ))}
      </div>

      <form className="mt-4 flex gap-2">
        <input
          className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-950 outline-none ring-agro-500 transition focus:ring-2"
          placeholder="Pergunte sobre frota, pecas ou manutencao"
          type="text"
        />
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-agro-700 text-white transition hover:bg-agro-800"
          type="button"
          aria-label="Enviar pergunta"
          title="Enviar pergunta"
        >
          <SendHorizonal className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}
