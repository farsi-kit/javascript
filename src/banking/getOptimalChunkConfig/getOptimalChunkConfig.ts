import type { TextChunkConfig } from '../extractCardNumber/types.js';

/**
 * Choose chunk settings for a text length.
 *
 * @category Banking
 * @param textLength - Number of characters.
 * @returns Chunk size, overlap and maximum number of chunks.
 * @example
 * ```ts
 * getOptimalChunkConfig(500) // { chunkSize: 500, overlap: 0, maxChunks: 1 }
 * ```
 */
export function getOptimalChunkConfig(textLength: number): TextChunkConfig {
  if (textLength < 1000) {
    return { chunkSize: textLength, overlap: 0, maxChunks: 1 };
  } else if (textLength < 10000) {
    const chunkSize = 2000;
    const overlap = 50;
    const neededChunks = Math.ceil(textLength / (chunkSize - overlap)) + 1;
    return { chunkSize, overlap, maxChunks: neededChunks };
  } else if (textLength < 100000) {
    const chunkSize = 5000;
    const overlap = 100;
    const neededChunks = Math.ceil(textLength / (chunkSize - overlap)) + 1;
    return { chunkSize, overlap, maxChunks: neededChunks };
  } else {
    const chunkSize = 10000;
    const overlap = 200;
    const neededChunks = Math.ceil(textLength / (chunkSize - overlap)) + 1;
    return { chunkSize, overlap, maxChunks: neededChunks };
  }
}
