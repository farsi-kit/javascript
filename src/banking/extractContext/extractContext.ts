/**
 * Get the text around a match.
 *
 * @category Banking
 * @param text - Source text.
 * @param startIndex - Start of the match.
 * @param endIndex - End of the match, exclusive.
 * @param contextLength - Maximum number of characters on each side.
 * @returns Text before, after and including the match.
 * @example
 * ```ts
 * extractContext('abcdef', 2, 4, 1) // { before: 'b', after: 'e', full: 'bcde' }
 * ```
 */
export function extractContext(
  text: string,
  startIndex: number,
  endIndex: number,
  contextLength: number = 20,
): {
  before: string;
  after: string;
  full: string;
} {
  const beforeStart = Math.max(0, startIndex - contextLength);
  const afterEnd = Math.min(text.length, endIndex + contextLength);

  const before = text.slice(beforeStart, startIndex);
  const after = text.slice(endIndex, afterEnd);
  const full = text.slice(beforeStart, afterEnd);

  return { before, after, full };
}
