/**
 * Sort results by their position in the text. The input array is modified.
 *
 * @category Banking
 * @param cards - Extraction results.
 * @returns The same array in ascending order.
 * @example
 * ```ts
 * sortCardNumbersByPosition([{ startIndex: 9 }, { startIndex: 2 }])[0].startIndex // 2
 * ```
 */
export function sortCardNumbersByPosition<T extends { startIndex: number }>(cards: T[]): T[] {
  return cards.sort((a, b) => a.startIndex - b.startIndex);
}
