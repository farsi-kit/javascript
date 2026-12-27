import { analyzeText } from '../analyzeText/analyzeText.js';

/**
 * Get the sentiment label of a text.
 *
 * @category Text
 * @param text - Non-empty text.
 * @returns مثبت, منفی or خنثی.
 * @throws Error if the input is empty or not a string.
 * @example
 * ```ts
 * getTextSentiment('این محصول عالی است') // 'مثبت'
 * ```
 */
export function getTextSentiment(text: string): 'مثبت' | 'منفی' | 'خنثی' {
  const analysis = analyzeText(text, { includeSuggestions: false });
  return analysis.sentiment.polarity;
}
