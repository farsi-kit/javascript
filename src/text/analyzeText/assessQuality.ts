import type { LanguageDetection, ReadabilityMetrics, TextStatistics } from './types.js';

/** Start from 100, subtract penalties and list issues and strengths. */
export function assessQuality(
  stats: TextStatistics,
  readability: ReadabilityMetrics,
  language: LanguageDetection,
): { score: number; issues: string[]; strengths: string[] } {
  let score = 100;
  const issues: string[] = [];
  const strengths: string[] = [];

  if (language.isPurePersian) {
    strengths.push('متن از نظر زبانی یکدست است');
  } else {
    score -= 10;
    issues.push('عدم یکدستی زبان');
  }

  if (readability.complexity === 'ساده') {
    strengths.push('متن خوانایی مناسبی دارد');
  } else if (readability.complexity === 'پیچیده') {
    score -= 15;
    issues.push('پیچیدگی بالای متن');
  }

  if (stats.uniqueWords / stats.totalWords > 0.7) {
    strengths.push('تنوع واژگان مناسب');
  } else if (stats.uniqueWords / stats.totalWords < 0.4) {
    score -= 10;
    issues.push('تنوع واژگان کم');
  }

  const avgWordsPerSentence = readability.averageWordsPerSentence;
  if (avgWordsPerSentence >= 10 && avgWordsPerSentence <= 20) {
    strengths.push('طول جملات مناسب');
  } else {
    score -= 5;
    issues.push(avgWordsPerSentence > 20 ? 'جملات خیلی طولانی' : 'جملات خیلی کوتاه');
  }

  if (stats.diacritics > stats.totalCharacters * 0.1) {
    score -= 5;
    issues.push('استفاده زیاد از اعراب');
  }

  return {
    score: Math.max(0, score),
    issues,
    strengths,
  };
}
