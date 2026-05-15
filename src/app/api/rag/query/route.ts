import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getOpenAIClient, openAIModel } from "@/lib/openai";
import { createEmbedding } from "@/lib/rag/embeddings";
import { queryVectors } from "@/lib/rag/pinecone";

type RagQueryBody = {
  question?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as RagQueryBody;
    const question = body.question?.trim();

    if (!question) {
      return NextResponse.json(
        { answer: "Informe uma pergunta tecnica para consultar.", sources: [] },
        { status: 400 },
      );
    }

    const questionEmbedding = await createEmbedding(question);
    const matches = await queryVectors(questionEmbedding, 5);
    const vectorIds = matches.map((match) => match.id);

    if (vectorIds.length === 0) {
      return NextResponse.json({
        answer:
          "Ainda nao encontrei fontes tecnicas relacionadas a essa pergunta. Envie manuais, catalogos ou procedimentos antes de consultar.",
        sources: [],
      });
    }

    const chunks = await prisma.documentChunkMetadata.findMany({
      where: {
        pineconeVectorId: {
          in: vectorIds,
        },
      },
      include: {
        document: true,
      },
    });

    const orderedChunks = vectorIds
      .map((id) => chunks.find((chunk) => chunk.pineconeVectorId === id))
      .filter((chunk): chunk is NonNullable<typeof chunk> => Boolean(chunk));

    if (orderedChunks.length === 0) {
      return NextResponse.json({
        answer:
          "Encontrei vetores no Pinecone, mas os metadados ainda nao estao sincronizados no MySQL.",
        sources: [],
      });
    }

    const openai = getOpenAIClient();

    if (!openai) {
      return NextResponse.json({
        answer:
          "As fontes tecnicas foram encontradas, mas a OPENAI_API_KEY ainda nao esta configurada para gerar a resposta.",
        sources: toSources(orderedChunks),
      });
    }

    const completion = await openai.chat.completions.create({
      model: openAIModel,
      temperature: 0.15,
      messages: [
        {
          role: "system",
          content:
            "Voce e o modulo RAG Tecnico do AgroConnectAI. Responda em portugues simples, com cautela tecnica, usando apenas as fontes fornecidas. Se faltar informacao, diga claramente.",
        },
        {
          role: "user",
          content: JSON.stringify({
            pergunta: question,
            fontes: orderedChunks.map((chunk) => ({
              documento: chunk.document.title,
              arquivo: chunk.document.fileName,
              trecho: chunk.contentPreview,
              maquina: chunk.machineModel,
              codigoPeca: chunk.partCode,
            })),
          }),
        },
      ],
    });

    return NextResponse.json({
      answer:
        completion.choices[0]?.message.content?.trim() ??
        "Nao consegui gerar uma resposta tecnica agora.",
      sources: toSources(orderedChunks),
    });
  } catch (error) {
    const answer =
      error instanceof Error
        ? error.message
        : "Nao foi possivel consultar a IA tecnica agora.";

    return NextResponse.json({ answer, sources: [] }, { status: 500 });
  }
}

function toSources(
  chunks: Array<{
    id: string;
    contentPreview: string;
    pageNumber: number | null;
    machineModel: string | null;
    partCode: string | null;
    document: {
      title: string;
      fileName: string;
      source: string;
    };
  }>,
) {
  return chunks.map((chunk) => ({
    id: chunk.id,
    title: chunk.document.title,
    fileName: chunk.document.fileName,
    source: chunk.document.source,
    pageNumber: chunk.pageNumber,
    machineModel: chunk.machineModel,
    partCode: chunk.partCode,
    preview: chunk.contentPreview,
  }));
}
