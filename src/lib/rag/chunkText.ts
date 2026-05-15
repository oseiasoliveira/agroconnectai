export type TextChunk = {
  index: number;
  content: string;
  preview: string;
};

type ChunkOptions = {
  maxLength?: number;
  overlap?: number;
};

export function chunkText(text: string, options: ChunkOptions = {}): TextChunk[] {
  const maxLength = options.maxLength ?? 1200;
  const overlap = Math.min(options.overlap ?? 160, Math.floor(maxLength / 3));
  const normalized = text.replace(/\s+/g, " ").trim();

  if (!normalized) {
    return [];
  }

  const chunks: TextChunk[] = [];
  let start = 0;

  while (start < normalized.length) {
    const hardEnd = Math.min(start + maxLength, normalized.length);
    const sentenceEnd = normalized.lastIndexOf(".", hardEnd);
    const end = sentenceEnd > start + maxLength * 0.55 ? sentenceEnd + 1 : hardEnd;
    const content = normalized.slice(start, end).trim();

    if (content) {
      chunks.push({
        index: chunks.length,
        content,
        preview: content.slice(0, 280),
      });
    }

    if (end >= normalized.length) {
      break;
    }

    start = Math.max(end - overlap, start + 1);
  }

  return chunks;
}
