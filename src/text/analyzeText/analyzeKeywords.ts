import { PERSIAN_STOP_WORDS, TECHNICAL_INDICATORS } from './constants.js';
import type { KeywordAnalysis } from './types.js';

/** Rank words longer than two characters, excluding stop words. */
export function analyzeKeywords(text: string, limit: number): KeywordAnalysis {
  const words = text
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 2);
  const wordFreq: Record<string, number> = {};

  for (const word of words) {
    if (!PERSIAN_STOP_WORDS.has(word)) {
      wordFreq[word] = (wordFreq[word] || 0) + 1;
    }
  }

  const mostFrequentWords = Object.entries(wordFreq)
    .sort(([, a], [, b]) => b - a)
    .slice(0, limit)
    .map(([word, frequency]) => ({ word, frequency }));

  const keywords = mostFrequentWords.map((item) => item.word);

  const technicalTerms = words.filter((word) => TECHNICAL_INDICATORS.has(word));

  const entities = text
    .split(/\s+/)
    .filter((word) => /^[آ-ی]/.test(word) && word[0] === word[0].toUpperCase())
    .filter((word, index, arr) => arr.indexOf(word) === index);

  const topics = extractTopics(mostFrequentWords);

  return {
    mostFrequentWords,
    keywords,
    technicalTerms,
    entities,
    topics,
  };
}

/** Select up to five words that occur more than twice. */
function extractTopics(mostFrequentWords: Array<{ word: string; frequency: number }>): string[] {
  return mostFrequentWords
    .filter((item) => item.frequency > 2)
    .slice(0, 5)
    .map((item) => item.word);
}
