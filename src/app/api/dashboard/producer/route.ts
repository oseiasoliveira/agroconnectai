import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const producer = await prisma.producer.findFirst({
      orderBy: { createdAt: "asc" },
      include: {
        farms: {
          include: {
            machines: {
              include: {
                maintenanceOrders: {
                  include: { part: true },
                  orderBy: { createdAt: "desc" },
                  take: 3,
                },
                alerts: {
                  orderBy: { createdAt: "desc" },
                  take: 3,
                },
                predictions: {
                  include: { part: true },
                  orderBy: { createdAt: "desc" },
                  take: 5,
                },
              },
            },
          },
        },
      },
    });

    if (!producer) {
      return NextResponse.json({ ready: false });
    }

    const machines = producer.farms.flatMap((farm) =>
      farm.machines.map((machine) => ({
        id: machine.id,
        name: `${machine.brand} ${machine.model}`,
        type: machine.type,
        hours: `${Number(machine.currentHours).toLocaleString("pt-BR")} h`,
        status: machine.alerts.some((alert) => alert.riskLevel === "HIGH")
          ? "Atenção"
          : "Operacional",
        nextMaintenance:
          machine.maintenanceOrders[0]?.description ?? "Sem manutenção pendente",
      })),
    );

    const alerts = producer.farms
      .flatMap((farm) => farm.machines)
      .flatMap((machine) => machine.alerts)
      .map((alert) => ({
        title: alert.title,
        risk: riskLabel(alert.riskLevel),
        detail: alert.message,
      }));

    const partForecast = producer.farms
      .flatMap((farm) => farm.machines)
      .flatMap((machine) => machine.predictions)
      .map((prediction) => ({
        part: prediction.part.name,
        demand: `${prediction.predictedDemand} un.`,
        action:
          prediction.recommendedPurchase > 0
            ? `Comprar ${prediction.recommendedPurchase}`
            : "Monitorar",
        risk: riskLabel(prediction.riskLevel),
        partId: prediction.partId,
        machineId: prediction.machineId,
      }));

    const maintenanceCount = producer.farms
      .flatMap((farm) => farm.machines)
      .reduce((total, machine) => total + machine.maintenanceOrders.length, 0);

    return NextResponse.json({
      ready: true,
      metrics: {
        machines: machines.length,
        currentHours: machines[0]?.hours ?? "0 h",
        maintenance: maintenanceCount,
        alerts: alerts.length,
      },
      machines,
      alerts,
      partForecast,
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
