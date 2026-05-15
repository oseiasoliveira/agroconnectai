import { NextResponse } from "next/server";
import { RiskLevel } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { calcularPrevisaoPeca } from "@/lib/prediction";
import { createSystemEvent } from "@/lib/system-events";

type RecalculateBody = {
  seasonFactor?: number;
  historicalDemandByPartCode?: Record<string, number>;
};

const riskMap: Record<ReturnType<typeof calcularPrevisaoPeca>["riskLevel"], RiskLevel> = {
  LOW: RiskLevel.LOW,
  MEDIUM: RiskLevel.MEDIUM,
  HIGH: RiskLevel.HIGH,
};

export async function POST(request: Request) {
  const body = (await readJson(request)) as RecalculateBody;
  const seasonFactor = body.seasonFactor ?? 1.2;

  const [machines, parts] = await Promise.all([
    prisma.machine.findMany({
      orderBy: { createdAt: "asc" },
    }),
    prisma.part.findMany({
      include: {
        stockItems: true,
      },
      orderBy: { createdAt: "asc" },
    }),
  ]);

  if (machines.length === 0 || parts.length === 0) {
    return NextResponse.json({
      recalculated: 0,
      message: "Não há máquinas ou peças cadastradas para recalcular previsões.",
    });
  }

  const recalculated = [];

  for (const part of parts) {
    const machine =
      machines.find((item) => {
        const machineName = `${item.brand} ${item.model}`.toLowerCase();
        return part.compatibleMachine?.toLowerCase().includes(machineName);
      }) ?? machines[0];

    const stockQuantity = part.stockItems.reduce(
      (total, item) => total + item.quantity,
      0,
    );
    const minQuantity = part.stockItems.reduce(
      (highest, item) => Math.max(highest, item.minQuantity),
      0,
    );

    const prediction = calcularPrevisaoPeca({
      currentHours: Number(machine.currentHours),
      usefulLifeHours: part.usefulLifeHours ?? 500,
      stockQuantity,
      minQuantity,
      seasonFactor,
      historicalDemand: body.historicalDemandByPartCode?.[part.code],
    });

    const saved = await prisma.prediction.upsert({
      where: { id: `prediction-${machine.id}-${part.id}` },
      update: {
        machineId: machine.id,
        partId: part.id,
        predictedDemand: prediction.predictedDemand,
        riskLevel: riskMap[prediction.riskLevel],
        recommendedPurchase: prediction.recommendedPurchase,
        periodDays: 30,
        explanation: prediction.explanation,
      },
      create: {
        id: `prediction-${machine.id}-${part.id}`,
        machineId: machine.id,
        partId: part.id,
        predictedDemand: prediction.predictedDemand,
        riskLevel: riskMap[prediction.riskLevel],
        recommendedPurchase: prediction.recommendedPurchase,
        periodDays: 30,
        explanation: prediction.explanation,
      },
    });

    recalculated.push({
      id: saved.id,
      part: part.name,
      machine: `${machine.brand} ${machine.model}`,
      ...prediction,
    });

    await createSystemEvent("PREDICTION_GENERATED", {
      predictionId: saved.id,
      machineId: machine.id,
      partId: part.id,
      riskLevel: prediction.riskLevel,
      predictedDemand: prediction.predictedDemand,
      recommendedPurchase: prediction.recommendedPurchase,
    });
  }

  return NextResponse.json({
    recalculated: recalculated.length,
    predictions: recalculated,
  });
}

async function readJson(request: Request) {
  try {
    return await request.json();
  } catch {
    return {};
  }
}
