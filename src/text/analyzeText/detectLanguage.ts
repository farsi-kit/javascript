import { isPersian } from '../../numbers/addCommas/isPersian.js';
import { FORMAL_INDICATORS, INFORMAL_INDICATORS } from './constants.js';
import type { LanguageDetection, TextStatistics } from './types.js';

/** Select a language that covers more than 70 percent of the letters, or mixed. */
export function detectLanguage(text: string, stats: TextStatistics): LanguageDetection {
  const total = stats.persianCharacters + stats.arabicCharacters + stats.englishCharacters;

  if (total === 0) {
    return {
      primaryLanguage: 'unknown',
      confidence: 0,
      isPurePersian: false,
      hasArabicChars: false,
      hasEnglishChars: false,
      dialectScore: 0,
      formalityLevel: 'متوسط',
    };
  }

  const persianRatio = stats.persianCharacters / total;
  const arabicRatio = stats.arabicCharacters / total;
  const englishRatio = stats.englishCharacters / total;

  let primaryLanguage: 'persian' | 'arabic' | 'english' | 'mixed' | 'unknown';
  let confidence: number;

  if (persianRatio > 0.7) {
    primaryLanguage = 'persian';
    confidence = persianRatio * 100;
  } else if (arabicRatio > 0.7) {
    primaryLanguage = 'arabic';
    confidence = arabicRatio * 100;
  } else if (englishRatio > 0.7) {
    primaryLanguage = 'english';
    confidence = englishRatio * 100;
  } else {
    primaryLanguage = 'mixed';
    confidence = Math.max(persianRatio, arabicRatio, englishRatio) * 100;
  }

  const dialectScore = calculateDialectScore(text);
  const formalityLevel = calculateFormalityLevel(text);

  return {
    primaryLanguage,
    confidence,
    isPurePersian: isPersian(text),
    hasArabicChars: stats.arabicCharacters > 0,
    hasEnglishChars: stats.englishCharacters > 0,
    dialectScore,
    formalityLevel,
  };
}

/** Return the share of colloquial pronouns and prepositions. */
function calculateDialectScore(text: string): number {
  const dialectWords = ['واسه', 'اینا', 'اونا', 'اینو', 'اونو'];
  const words = text.toLowerCase().split(/\s+/);
  const dialectCount = words.filter((word) => dialectWords.includes(word)).length;
  return dialectCount / words.length;
}

/** Compare the number of formal and informal words. */
function calculateFormalityLevel(text: string): 'رسمی' | 'غیررسمی' | 'متوسط' {
  const words = text.toLowerCase().split(/\s+/);
  let formalCount = 0;
  let informalCount = 0;

  for (const word of words) {
    if (FORMAL_INDICATORS.has(word)) formalCount++;
    if (INFORMAL_INDICATORS.has(word)) informalCount++;
  }

  if (formalCount > informalCount) return 'رسمی';
  if (informalCount > formalCount) return 'غیررسمی';
  return 'متوسط';
}
