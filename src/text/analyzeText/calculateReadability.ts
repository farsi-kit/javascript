import { PERSIAN_VOWELS } from './constants.js';
import type { ReadabilityMetrics, TextStatistics } from './types.js';

/** Label difficulty from average sentence and word length. */
export function calculateReadability(
  text: string,
  stats: TextStatistics,
  wordsPerMinute: number,
): ReadabilityMetrics {
  const averageWordsPerSentence = stats.totalWords / (stats.totalSentences || 1);
  const averageCharactersPerWord = (stats.totalCharacters - stats.spaces) / (stats.totalWords || 1);
  const averageSyllablesPerWord = estimateSyllables(text, stats.totalWords);
  const readingTime = Math.ceil(stats.totalWords / wordsPerMinute);

  let complexity: 'ساده' | 'متوسط' | 'پیچیده' = 'ساده';
  let difficulty: 'آسان' | 'متوسط' | 'سخت' = 'آسان';

  if (averageWordsPerSentence > 20 || averageCharactersPerWord > 8) {
    complexity = 'پیچیده';
    difficulty = 'سخت';
  } else if (averageWordsPerSentence > 15 || averageCharactersPerWord > 6) {
    complexity = 'متوسط';
    difficulty = 'متوسط';
  }

  const fleschScore = calculateFleschScore(averageWordsPerSentence, averageSyllablesPerWord);

  return {
    averageWordsPerSentence,
    averageCharactersPerWord,
    averageSyllablesPerWord,
    complexity,
    readingTime,
    difficulty,
    fleschScore,
  };
}

/** Estimate syllables per word from the number of vowels. */
function estimateSyllables(text: string, totalWords: number): number {
  const vowelCount = PERSIAN_VOWELS.reduce((count, vowel) => {
    return count + (text.match(new RegExp(vowel, 'g')) || []).length;
  }, 0);

  return totalWords > 0 ? vowelCount / totalWords : 0;
}

/** Apply the Flesch reading ease formula. */
function calculateFleschScore(avgWordsPerSentence: number, avgSyllablesPerWord: number): number {
  return 206.835 - 1.015 * avgWordsPerSentence - 84.6 * avgSyllablesPerWord;
}
