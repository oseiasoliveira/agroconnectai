import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { chunkText } from "@/lib/rag/chunkText";
import { createEmbeddings } from "@/lib/rag/embeddings";
import { upsertVectors } from "@/lib/rag/pinecone";

export async function GET() {
  try {
    const documents = await prisma.technicalDocument.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        _count: {
          select: {
            chunks: true,
          },
        },
      },
    });

    return NextResponse.json({
      documents: documents.map((document) => ({
        id: document.id,
        title: document.title,
        fileName: document.fileName,
        fileType: document.fileType,
        source: document.source,
        chunks: document._count.chunks,
        createdAt: document.createdAt,
      })),
    });
  } catch {
    return NextResponse.json({
      documents: [],
      message:
        "Documentos tecnicos ainda nao estao disponiveis. Verifique MySQL, Prisma e variaveis de ambiente.",
    });
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { message: "Envie um arquivo tecnico para processar." },
        { status: 400 },
      );
    }

    const rawText = await file.text();
    const chunks = chunkText(rawText);

  if (chunks.length === 0) {
    return NextResponse.json(
      {
        message:
          "Nao foi possivel extrair texto do documento. Nesta fase experimental, envie TXT, CSV ou conteudo textual.",
      },
      { status: 400 },
    );
  }

    const document = await prisma.technicalDocument.create({
      data: {
        title: String(formData.get("title") || file.name),
        fileName: file.name,
        fileType: file.type || "text/plain",
        source: String(formData.get("source") || "Upload manual"),
      },
    });

    const embeddings = await createEmbeddings(chunks.map((chunk) => chunk.content));
    const machineModel = optionalString(formData.get("machineModel"));
    const partCode = optionalString(formData.get("partCode"));

    const vectors = chunks.map((chunk, index) => ({
      id: `${document.id}-chunk-${chunk.index}`,
      values: embeddings[index],
      metadata: {
        documentId: document.id,
        title: document.title,
        contentPreview: chunk.preview,
        machineModel,
        partCode,
      },
    }));

    await upsertVectors(vectors);

    await prisma.documentChunkMetadata.createMany({
      data: chunks.map((chunk) => ({
        documentId: document.id,
        pineconeVectorId: `${document.id}-chunk-${chunk.index}`,
        contentPreview: chunk.preview,
        machineModel,
        partCode,
      })),
    });

    return NextResponse.json({
      message: "Documento tecnico enviado e indexado com sucesso.",
      documentId: document.id,
      chunks: chunks.length,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Nao foi possivel processar o documento tecnico.";

    return NextResponse.json({ message }, { status: 500 });
  }
}

function optionalString(value: FormDataEntryValue | null) {
  const text = typeof value === "string" ? value.trim() : "";
  return text || null;
}
