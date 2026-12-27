import { isString } from '../../_internal/typeGuards.js';
import { toPersianChars } from '../toPersianChars/toPersianChars.js';
import { analyzeKeywords } from './analyzeKeywords.js';
import { analyzeSentiment } from './analyzeSentiment.js';
import { analyzeStyle } from './analyzeStyle.js';
import { assessQuality } from './assessQuality.js';
import { calculateRatios } from './calculateRatios.js';
import { calculateReadability } from './calculateReadability.js';
import { calculateStatistics } from './calculateStatistics.js';
import {
  getDefaultKeywords,
  getDefaultReadability,
  getDefaultSentiment,
  getDefaultStyle,
} from './defaults.js';
import { detectLanguage } from './detectLanguage.js';
import { generateSuggestions } from './generateSuggestions.js';
import type { TextAnalysisResult, TextAnalyzerOptions } from './types.js';

/**
 * Analyze statistics, readability, language, sentiment, keywords and style using word lists.
 *
 * @category Text
 * @param text - Non-empty text.
 * @param options - Sections to include, reading speed and keyword limit.
 * @returns All sections. Disabled sections contain default values.
 * @throws Error if the input is empty or not a string.
 * @example
 * ```ts
 * analyzeText('سلام دنیا').statistics.totalWords // 2
 * ```
 */
export function analyzeText(text: string, options: TextAnalyzerOptions = {}): TextAnalysisResult {
  if (!text || !isString(text)) {
    throw new Error('textAnalyzer: Input must be a non-empty string');
  }

  const {
    includeReadability = true,
    includeSentiment = true,
    includeKeywords = true,
    includeStyle = true,
    includeSuggestions = true,
    wordsPerMinute = 200,
    keywordLimit = 10,
  } = options;

  const originalText = text;
  const cleanedText = toPersianChars(text.trim());

  const statistics = calculateStatistics(cleanedText);
  const ratios = calculateRatios(statistics);
  const readability = includeReadability
    ? calculateReadability(cleanedText, statistics, wordsPerMinute)
    : getDefaultReadability();
  const language = detectLanguage(cleanedText, statistics);
  const sentiment = includeSentiment ? analyzeSentiment(cleanedText) : getDefaultSentiment();
  const keywords = includeKeywords
    ? analyzeKeywords(cleanedText, keywordLimit)
    : getDefaultKeywords();
  const style = includeStyle ? analyzeStyle(cleanedText, statistics) : getDefaultStyle();
  const suggestions = includeSuggestions
    ? generateSuggestions(cleanedText, language, statistics, sentiment, style)
    : [];
  const quality = assessQuality(statistics, readability, language);

  return {
    originalText,
    cleanedText,
    statistics,
    ratios,
    readability,
    language,
    sentiment,
    keywords,
    style,
    suggestions,
    quality,
  };
}
