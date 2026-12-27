/**
 * Keep the first of any results with the same number and original text.
 *
 * @category Banking
 * @param cards - Extraction results.
 * @returns A new array. The same number in another format is kept.
 * @example
 * ```ts
 * removeDuplicateCardNumbers([{ pure: '1', base: '1' }, { pure: '1', base: '1' }]).length // 1
 * ```
 */
export function removeDuplicateCardNumbers<T extends { pure: string; base: string }>(
  cards: T[],
): T[] {
  const seen = new Set<string>();
  return cards.filter((card) => {
    const key = `${card.pure}|${card.base}`;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}
