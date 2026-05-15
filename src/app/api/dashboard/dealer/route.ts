import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const dealer = await prisma.dealer.findFirst({
      orderBy: { createdAt: "asc" },
      include: {
        stockItems: {
          include: {
            part: {
              include: {
                predictions: {
                  orderBy: { createdAt: "desc" },
                  take: 1,
                },
              },
            },
          },
        },
        quoteRequests: {
          orderBy: { createdAt: "desc" },
          take: 6,
          include: {
            producer: true,
            machine: true,
            part: true,
          },
        },
      },
    });

    if (!dealer) {
      return NextResponse.json({ ready: false });
    }

    const stock = dealer.stockItems.map((item) => {
      const prediction = item.part.predictions[0];
      const risk = prediction?.riskLevel ?? (item.quantity < item.minQuantity ? "HIGH" : "LOW");

      return {
        part: item.part.name,
        stock: String(item.quantity),
        min: String(item.minQuantity),
        demand: `${prediction?.predictedDemand ?? 0} un.`,
        risk: riskLabel(risk),
        recommendation:
          prediction && prediction.recommendedPurchase > 0
            ? `Comprar ${prediction.recommendedPurchase}`
            : "Monitorar",
      };
    });

    return NextResponse.json({
      ready: true,
      metrics: {
        stockItems: dealer.stockItems.reduce((total, item) => total + item.quantity, 0),
        criticalParts: stock.filter((item) => item.risk === "Alto").length,
        demand: dealer.stockItems.reduce(
          (total, item) => total + (item.part.predictions[0]?.predictedDemand ?? 0),
          0,
        ),
        opportunities: dealer.quoteRequests.length,
      },
      stock,
      opportunities: dealer.quoteRequests.map((quote) => ({
        source: quote.producer.name,
        part: quote.part.name,
        status: quoteStatusLabel(quote.status),
        machine: `${quote.machine.brand} ${quote.machine.model}`,
      })),
    });
  } catch (error) {
    return NextResponse.json(
      {
        ready: false,
        message: error instanceof Error ? error.message : "Erro ao carregar dashboard.",
      },
      { status: 503 },
    );
  }
}

function riskLabel(risk: string) {
  if (risk === "HIGH") return "Alto";
  if (risk === "MEDIUM") return "Médio";
  return "Baixo";
}

function quoteStatusLabel(status: string) {
  if (status === "IN_PROGRESS") return "Em análise";
  if (status === "DONE") return "Concluído";
  return "Pendente";
}
