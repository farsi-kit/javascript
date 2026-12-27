import type { TextRatios, TextStatistics } from './types.js';

/** Divide counts by the matching total, treating an empty total as one. */
export function calculateRatios(stats: TextStatistics): TextRatios {
  const total = stats.totalCharacters || 1;
  const totalWords = stats.totalWords || 1;

  const stopwordCount = countStopwords(stats);

  return {
    persianRatio: stats.persianCharacters / total,
    arabicRatio: stats.arabicCharacters / total,
    englishRatio: stats.englishCharacters / total,
    numberRatio: stats.numbers / total,
    punctuationRatio: stats.punctuation / total,
    vowelRatio: stats.vowels / (stats.vowels + stats.consonants || 1),
    consonantRatio: stats.consonants / (stats.vowels + stats.consonants || 1),
    stopwordRatio: stopwordCount / totalWords,
    uniqueWordRatio: stats.uniqueWords / totalWords,
  };
}

/** Estimate stop words as 30 percent of all words. */
function countStopwords(stats: TextStatistics): number {
  return Math.floor(stats.totalWords * 0.3);
}
