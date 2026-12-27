import { analyzeText } from '../analyzeText/analyzeText.js';

/**
 * Get the complexity label of a text.
 *
 * @category Text
 * @param text - Non-empty text.
 * @returns ساده, متوسط or پیچیده.
 * @throws Error if the input is empty or not a string.
 * @example
 * ```ts
 * getTextComplexity('سلام') // 'ساده'
 * ```
 */
export function getTextComplexity(text: string): 'ساده' | 'متوسط' | 'پیچیده' {
  const analysis = analyzeText(text, { includeSuggestions: false });
  return analysis.readability.complexity;
}
