import type {
  KeywordAnalysis,
  ReadabilityMetrics,
  SentimentAnalysis,
  StyleAnalysis,
} from './types.js';

/** Readability result when the section is disabled. */
export function getDefaultReadability(): ReadabilityMetrics {
  return {
    averageWordsPerSentence: 0,
    averageCharactersPerWord: 0,
    averageSyllablesPerWord: 0,
    complexity: 'ساده',
    readingTime: 0,
    difficulty: 'آسان',
    fleschScore: 0,
  };
}

/** Sentiment result when the section is disabled. */
export function getDefaultSentiment(): SentimentAnalysis {
  return {
    polarity: 'خنثی',
    score: 0,
    emotions: {
      joy: 0,
      sadness: 0,
      anger: 0,
      fear: 0,
      surprise: 0,
      disgust: 0,
    },
    dominant_emotion: 'joy',
  };
}

/** Keyword result when the section is disabled. */
export function getDefaultKeywords(): KeywordAnalysis {
  return {
    mostFrequentWords: [],
    keywords: [],
    technicalTerms: [],
    entities: [],
    topics: [],
  };
}

/** Style result when the section is disabled. */
export function getDefaultStyle(): StyleAnalysis {
  return {
    formalityScore: 0,
    technicalScore: 0,
    informalityScore: 0,
    writingStyle: 'غیررسمی',
    toneOfVoice: 'دوستانه',
  };
}
