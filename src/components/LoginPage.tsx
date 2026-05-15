"use client";

import { Building2, Leaf, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import type { UserRole } from "@/lib/types";

type LoginPageProps = {
  onLogin: (role: UserRole) => void;
};

export function LoginPage({ onLogin }: LoginPageProps) {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-6 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-48px)] w-full max-w-6xl items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-medium text-agro-700 ring-1 ring-agro-100">
            <Leaf className="h-4 w-4" aria-hidden="true" />
            Inteligencia que conecta o Agro!
          </div>
          <h1 className="mt-6 text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
            AgroConnectAI
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            Plataforma SaaS para unir produtor, fazenda, maquina, pecas,
            manutencao, estoque, previsao de demanda e IA operacional.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              "Frota conectada",
              "Estoque preditivo",
              "Copiloto operacional",
            ].map((item) => (
              <div
                className="rounded-lg border border-white bg-white/75 p-4 shadow-sm"
                key={item}
              >
                <ShieldCheck className="h-5 w-5 text-agro-700" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-slate-800">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="surface rounded-lg p-5 sm:p-6">
          <div>
            <h2 className="text-xl font-semibold text-slate-950">Entrar</h2>
            <p className="mt-2 text-sm text-slate-500">
              Acesso demonstrativo com dados ficticios.
            </p>
          </div>

          <form className="mt-6 space-y-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Email</span>
              <span className="mt-2 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
                <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <input
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none"
                  defaultValue="demo@agroconnect.ai"
                  type="email"
                />
              </span>
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-700">Senha</span>
              <span className="mt-2 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5">
                <LockKeyhole className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <input
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none"
                  defaultValue="agroconnect"
                  type="password"
                />
              </span>
            </label>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                className="flex min-h-24 items-center gap-3 rounded-lg border border-agro-200 bg-agro-50 p-4 text-left transition hover:border-agro-400 hover:bg-agro-100"
                type="button"
                onClick={() => onLogin("produtor")}
              >
                <span className="rounded-lg bg-agro-700 p-2 text-white">
                  <Leaf className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <strong className="block text-sm text-slate-950">Produtor</strong>
                  <span className="mt-1 block text-xs leading-5 text-slate-600">
                    Fazenda, maquinas e operacao diaria.
                  </span>
                </span>
              </button>

              <button
                className="flex min-h-24 items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 text-left transition hover:border-agro-400 hover:bg-agro-50"
                type="button"
                onClick={() => onLogin("concessionaria")}
              >
                <span className="rounded-lg bg-slate-800 p-2 text-white">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <strong className="block text-sm text-slate-950">
                    Concessionaria
                  </strong>
                  <span className="mt-1 block text-xs leading-5 text-slate-600">
                    Clientes, chamados, pecas e estoque.
                  </span>
                </span>
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
