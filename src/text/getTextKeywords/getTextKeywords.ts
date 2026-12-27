import { analyzeText } from '../analyzeText/analyzeText.js';

/**
 * Get the most frequent words, excluding stop words.
 *
 * @category Text
 * @param text - Non-empty text.
 * @param limit - Maximum number of keywords.
 * @returns Keywords in descending order of frequency.
 * @throws Error if the input is empty or not a string.
 * @example
 * ```ts
 * getTextKeywords('کتاب خوب کتاب', 1) // ['کتاب']
 * ```
 */
export function getTextKeywords(text: string, limit = 5): string[] {
  const analysis = analyzeText(text, { includeSuggestions: false, keywordLimit: limit });
  return analysis.keywords.keywords;
}
