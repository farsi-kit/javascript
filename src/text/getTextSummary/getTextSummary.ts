import { analyzeText } from '../analyzeText/analyzeText.js';

/**
 * Summarize the text analysis in Persian sentences.
 *
 * @category Text
 * @param text - Non-empty text.
 * @returns Word and sentence counts, language, complexity, sentiment and reading time.
 * @throws Error if the input is empty or not a string.
 * @example
 * ```ts
 * getTextSummary('سلام دنیا. چطوری؟').startsWith('متن شامل 3 کلمه در 2 جمله است.') // true
 * ```
 */
export function getTextSummary(text: string): string {
  const analysis = analyzeText(text, { includeSuggestions: false });

  return (
    `متن شامل ${analysis.statistics.totalWords} کلمه در ${analysis.statistics.totalSentences} جمله است. ` +
    `زبان اصلی: ${getLanguageName(analysis.language.primaryLanguage)} ` +
    `(${Math.round(analysis.language.confidence)}% اطمینان). ` +
    `پیچیدگی: ${analysis.readability.complexity}. ` +
    `احساسات: ${analysis.sentiment.polarity}. ` +
    `زمان مطالعه تقریبی: ${analysis.readability.readingTime} دقیقه.`
  );
}

/** Translate a detected language to Persian. */
function getLanguageName(language: string): string {
  const names: Record<string, string> = {
    persian: 'فارسی',
    arabic: 'عربی',
    english: 'انگلیسی',
    mixed: 'مختلط',
    unknown: 'نامشخص',
  };

  return names[language] || 'نامشخص';
}
