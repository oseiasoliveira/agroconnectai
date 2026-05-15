import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getOpenAIClient, openAIModel } from "@/lib/openai";
import { createSystemEvent } from "@/lib/system-events";

type ChatRequest = {
  question?: string;
  userType?: "producer" | "dealer";
  userId?: string;
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as ChatRequest;
  const question = body.question?.trim();
  const userType = body.userType ?? "producer";

  if (!question) {
    return NextResponse.json(
      { answer: "Informe uma pergunta para o Copilot responder." },
      { status: 400 },
    );
  }

  const context = await loadOperationalContext();
  const hasEnoughData =
    context.machines.length > 0 ||
    context.parts.length > 0 ||
    context.stock.length > 0 ||
    context.alerts.length > 0 ||
    context.predictions.length > 0 ||
    context.maintenanceOrders.length > 0;

  let answer: string;

  if (!hasEnoughData) {
    answer =
      "Ainda não há dados suficientes no banco para uma análise confiável. Cadastre ou importe máquinas, peças, estoque, alertas, previsões e manutenções para eu conseguir orientar melhor.";
  } else {
    const openai = getOpenAIClient();

    if (!openai) {
      answer =
        "Os dados operacionais já estão preparados, mas a chave OPENAI_API_KEY ainda não foi configurada. Assim que ela for adicionada ao .env, eu poderei responder com IA usando o contexto do banco.";
    } else {
      const completion = await openai.chat.completions.create({
        model: openAIModel,
        temperature: 0.2,
        messages: [
          {
            role: "system",
            content:
              "Você é o IA Copilot do AgroConnectAI. Responda em português simples, com foco em manutenção preventiva, previsão de peças, risco operacional, estoque e recomendação prática para produtor rural ou concessionária. Não mencione tabelas internas, logs invisíveis nem models técnicos.",
          },
          {
            role: "user",
            content: JSON.stringify({
              perfil: userType === "dealer" ? "concessionária" : "produtor",
              pergunta: question,
              contextoOperacional: context,
            }),
          },
        ],
      });

      answer =
        completion.choices[0]?.message.content?.trim() ??
        "Não consegui gerar uma resposta agora. Tente novamente em instantes.";
    }
  }

  await saveInteractionLog({
    userId: body.userId,
    question,
    answer,
    context,
  });
  await createSystemEvent("AI_QUESTION_ASKED", {
    userId: body.userId ?? null,
    userType,
    question,
    answered: Boolean(answer),
  });

  return NextResponse.json({ answer });
}

async function loadOperationalContext() {
  const [
    machines,
    parts,
    stock,
    alerts,
    predictions,
    maintenanceOrders,
  ] = await Promise.all([
    prisma.machine.findMany({
      take: 8,
      select: {
        id: true,
        brand: true,
        model: true,
        type: true,
        currentHours: true,
      },
    }),
    prisma.part.findMany({
      take: 10,
      select: {
        id: true,
        name: true,
        code: true,
        category: true,
        compatibleMachine: true,
        usefulLifeHours: true,
      },
    }),
    prisma.stock.findMany({
      take: 10,
      include: {
        part: {
          select: {
            name: true,
            code: true,
          },
        },
      },
    }),
    prisma.alert.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      select: {
        title: true,
        message: true,
        riskLevel: true,
        status: true,
      },
    }),
    prisma.prediction.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      include: {
        part: {
          select: {
            name: true,
            code: true,
          },
        },
        machine: {
          select: {
            brand: true,
            model: true,
          },
        },
      },
    }),
    prisma.maintenanceOrder.findMany({
      take: 10,
      orderBy: { createdAt: "desc" },
      include: {
        machine: {
          select: {
            brand: true,
            model: true,
          },
        },
        part: {
          select: {
            name: true,
          },
        },
      },
    }),
  ]);

  return {
    machines: machines.map((machine) => ({
      id: machine.id,
      nome: `${machine.brand} ${machine.model}`,
      tipo: machine.type,
      horasAtuais: Number(machine.currentHours),
    })),
    parts,
    stock: stock.map((item) => ({
      peca: item.part.name,
      codigo: item.part.code,
      quantidade: item.quantity,
      minimo: item.minQuantity,
      preco: Number(item.price),
    })),
    alerts,
    predictions: predictions.map((prediction) => ({
      peca: prediction.part.name,
      maquina: prediction.machine
        ? `${prediction.machine.brand} ${prediction.machine.model}`
        : "Não vinculada",
      demandaPrevista: prediction.predictedDemand,
      risco: prediction.riskLevel,
      compraRecomendada: prediction.recommendedPurchase,
      explicacao: prediction.explanation,
    })),
    maintenanceOrders: maintenanceOrders.map((order) => ({
      maquina: `${order.machine.brand} ${order.machine.model}`,
      peca: order.part?.name ?? "Sem peça vinculada",
      descricao: order.description,
      horasMaquina: Number(order.hoursMachine),
      tipo: order.maintenanceType,
    })),
  };
}

async function saveInteractionLog({
  userId,
  question,
  answer,
  context,
}: {
  userId?: string;
  question: string;
  answer: string;
  context: Prisma.InputJsonValue;
}) {
  const userExists = userId
    ? await prisma.user.findUnique({
        where: { id: userId },
        select: { id: true },
      })
    : null;

  await prisma.aIInteractionLog.create({
    data: {
      userId: userExists?.id,
      question,
      answer,
      contextUsed: context,
    },
  });
}
