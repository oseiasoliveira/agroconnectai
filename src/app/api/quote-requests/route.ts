import { NextResponse } from "next/server";
import { QuoteRequestStatus, RiskLevel } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { createSystemEvent } from "@/lib/system-events";

type QuoteRequestBody = {
  producerId?: string;
  dealerId?: string;
  machineId?: string;
  partId?: string;
  partName?: string;
  message?: string;
};

export async function GET() {
  const quoteRequests = await prisma.quoteRequest.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      producer: true,
      dealer: true,
      machine: true,
      part: true,
    },
  });

  return NextResponse.json({
    quoteRequests: quoteRequests.map((quote) => ({
      id: quote.id,
      producer: quote.producer.name,
      dealer: quote.dealer.name,
      machine: `${quote.machine.brand} ${quote.machine.model}`,
      part: quote.part.name,
      status: quote.status,
      message: quote.message,
      createdAt: quote.createdAt,
    })),
  });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as QuoteRequestBody;

  const [producer, dealer, machine] = await Promise.all([
    body.producerId
      ? prisma.producer.findUnique({ where: { id: body.producerId } })
      : prisma.producer.findFirst({ orderBy: { createdAt: "asc" } }),
    body.dealerId
      ? prisma.dealer.findUnique({ where: { id: body.dealerId } })
      : prisma.dealer.findFirst({ orderBy: { createdAt: "asc" } }),
    body.machineId
      ? prisma.machine.findUnique({ where: { id: body.machineId } })
      : prisma.machine.findFirst({ orderBy: { createdAt: "asc" } }),
  ]);

  const part =
    (body.partId
      ? await prisma.part.findUnique({ where: { id: body.partId } })
      : null) ??
    (body.partName
      ? await prisma.part.findFirst({
          where: {
            name: {
              contains: body.partName,
            },
          },
        })
      : null) ??
    (
      await prisma.prediction.findFirst({
        where: { riskLevel: RiskLevel.HIGH },
        include: { part: true },
        orderBy: { createdAt: "desc" },
      })
    )?.part ??
    (await prisma.part.findFirst({ orderBy: { createdAt: "asc" } }));

  if (!producer || !dealer || !machine || !part) {
    return NextResponse.json(
      {
        message:
          "Ainda não há produtor, concessionária, máquina ou peça suficientes no banco para criar um orçamento.",
      },
      { status: 400 },
    );
  }

  const quoteRequest = await prisma.quoteRequest.create({
    data: {
      producerId: producer.id,
      dealerId: dealer.id,
      machineId: machine.id,
      partId: part.id,
      message:
        body.message ??
        `Solicitação de orçamento para ${part.name} com risco alto previsto.`,
      status: QuoteRequestStatus.PENDING,
    },
    include: {
      producer: { select: { name: true } },
      dealer: { select: { name: true } },
      machine: { select: { brand: true, model: true } },
      part: { select: { name: true } },
    },
  });

  await createSystemEvent("QUOTE_REQUEST_CREATED", {
    quoteRequestId: quoteRequest.id,
    producerId: producer.id,
    dealerId: dealer.id,
    machineId: machine.id,
    partId: part.id,
    status: quoteRequest.status,
  });

  return NextResponse.json({
    quoteRequest,
    message: "Orçamento solicitado com sucesso.",
  });
}
