type PineconeMetadata = Record<string, string | number | boolean | null>;

type PineconeVector = {
  id: string;
  values: number[];
  metadata?: PineconeMetadata;
};

type PineconeMatch = {
  id: string;
  score?: number;
  metadata?: PineconeMetadata;
};

function getPineconeBaseUrl() {
  const index = process.env.PINECONE_INDEX?.trim();

  if (!process.env.PINECONE_API_KEY) {
    throw new Error("PINECONE_API_KEY nao configurada.");
  }

  if (!index) {
    throw new Error("PINECONE_INDEX nao configurado.");
  }

  if (index.startsWith("http://") || index.startsWith("https://")) {
    return index.replace(/\/$/, "");
  }

  if (index.includes(".pinecone.io") || index.includes(".svc.")) {
    return `https://${index.replace(/\/$/, "")}`;
  }

  throw new Error(
    "PINECONE_INDEX deve conter o host completo do indice Pinecone, sem barra final.",
  );
}

async function pineconeRequest<T>(path: string, body: unknown): Promise<T> {
  const response = await fetch(`${getPineconeBaseUrl()}${path}`, {
    method: "POST",
    headers: {
      "Api-Key": process.env.PINECONE_API_KEY ?? "",
      "Content-Type": "application/json",
      "X-Pinecone-API-Version": "2025-04",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`Pinecone respondeu ${response.status}: ${message}`);
  }

  return response.json() as Promise<T>;
}

export async function upsertVectors(vectors: PineconeVector[]) {
  if (vectors.length === 0) {
    return { upsertedCount: 0 };
  }

  return pineconeRequest<{ upsertedCount?: number }>("/vectors/upsert", {
    vectors,
  });
}

export async function queryVectors(vector: number[], topK = 5) {
  const result = await pineconeRequest<{ matches?: PineconeMatch[] }>("/query", {
    vector,
    topK,
    includeMetadata: true,
  });

  return result.matches ?? [];
}
