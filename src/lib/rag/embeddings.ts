import { getOpenAIClient } from "@/lib/openai";

const embeddingModel = process.env.OPENAI_EMBEDDING_MODEL ?? "text-embedding-3-small";

export async function createEmbedding(input: string) {
  const openai = getOpenAIClient();

  if (!openai) {
    throw new Error("OPENAI_API_KEY nao configurada para gerar embeddings.");
  }

  const response = await openai.embeddings.create({
    model: embeddingModel,
    input,
  });

  const embedding = response.data[0]?.embedding;

  if (!embedding) {
    throw new Error("A OpenAI nao retornou embedding para o texto informado.");
  }

  return embedding;
}

export async function createEmbeddings(inputs: string[]) {
  const openai = getOpenAIClient();

  if (!openai) {
    throw new Error("OPENAI_API_KEY nao configurada para gerar embeddings.");
  }

  if (inputs.length === 0) {
    return [];
  }

  const response = await openai.embeddings.create({
    model: embeddingModel,
    input: inputs,
  });

  return response.data.map((item) => item.embedding);
}
