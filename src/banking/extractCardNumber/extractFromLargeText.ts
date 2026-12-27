import { getOptimalChunkConfig } from '../getOptimalChunkConfig/getOptimalChunkConfig.js';
import { splitTextIntoChunks } from '../splitTextIntoChunks/splitTextIntoChunks.js';
import { extractFromText } from './extractFromText.js';
import type { ExtractCardNumber, ExtractCardNumberOptions } from './types.js';

/** Search overlapping chunks and shift each result to its position in the full text. */
export function extractFromLargeText(
  str: string,
  options: ExtractCardNumberOptions,
): ExtractCardNumber[] {
  const chunkConfig = getOptimalChunkConfig(str.length);
  const chunks = splitTextIntoChunks(str, chunkConfig);

  const results: ExtractCardNumber[] = [];
  let globalIndex = 0;
  let processedLength = 0;

  for (const chunk of chunks) {
    if (options.maxResults && results.length >= options.maxResults) {
      break;
    }

    const chunkResults = extractFromText(chunk, {
      ...options,
      maxResults: options.maxResults ? options.maxResults - results.length : undefined,
    });

    chunkResults.forEach((result) => {
      result.index = ++globalIndex;
      result.startIndex += processedLength;
      result.endIndex += processedLength;

      results.push(result);
    });

    processedLength += chunk.length - chunkConfig.overlap;
  }

  return results;
}
