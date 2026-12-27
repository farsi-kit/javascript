import type { TextChunkConfig } from '../extractCardNumber/types.js';

/**
 * Split text into overlapping chunks.
 *
 * @category Banking
 * @param text - Source text.
 * @param config - Chunk settings. The size must be greater than the overlap.
 * @returns Chunks in their original order.
 * @example
 * ```ts
 * splitTextIntoChunks('abcdef', { chunkSize: 4, overlap: 1, maxChunks: 5 }) // ['abcd', 'def']
 * ```
 */
export function splitTextIntoChunks(text: string, config: TextChunkConfig): string[] {
  const chunks: string[] = [];
  const { chunkSize, overlap, maxChunks } = config;

  for (let i = 0; i < text.length && chunks.length < maxChunks; i += chunkSize - overlap) {
    const end = Math.min(i + chunkSize, text.length);
    chunks.push(text.slice(i, end));

    if (end >= text.length) break;
  }

  return chunks;
}
