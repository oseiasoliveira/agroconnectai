import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgroConnectAI — Inteligência que conecta o Agro!",
  description: "Previsão de demanda, manutenção preventiva e IA operacional para o agro.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
