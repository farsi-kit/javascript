/** Character, word, sentence and paragraph counts. */
export interface TextStatistics {
  totalCharacters: number;
  totalWords: number;
  totalSentences: number;
  totalParagraphs: number;
  persianCharacters: number;
  arabicCharacters: number;
  englishCharacters: number;
  numbers: number;
  punctuation: number;
  spaces: number;
  diacritics: number;
  vowels: number;
  consonants: number;
  uniqueWords: number;
  averageWordLength: number;
  longestWord: string;
  shortestWord: string;
}

/** Counts relative to the total number of characters or words. */
export interface TextRatios {
  persianRatio: number;
  arabicRatio: number;
  englishRatio: number;
  numberRatio: number;
  punctuationRatio: number;
  vowelRatio: number;
  consonantRatio: number;
  stopwordRatio: number;
  uniqueWordRatio: number;
}

/** Averages, reading time in minutes and difficulty labels. */
export interface ReadabilityMetrics {
  averageWordsPerSentence: number;
  averageCharactersPerWord: number;
  averageSyllablesPerWord: number;
  complexity: 'ساده' | 'متوسط' | 'پیچیده';
  readingTime: number;
  difficulty: 'آسان' | 'متوسط' | 'سخت';
  fleschScore: number;
}

/** Dominant language with confidence from 0 to 100. */
export interface LanguageDetection {
  primaryLanguage: 'persian' | 'arabic' | 'english' | 'mixed' | 'unknown';
  confidence: number;
  isPurePersian: boolean;
  hasArabicChars: boolean;
  hasEnglishChars: boolean;
  dialectScore: number;
  formalityLevel: 'رسمی' | 'غیررسمی' | 'متوسط';
}

/** Polarity, a score from -1 to 1, and emotion counts. */
export interface SentimentAnalysis {
  polarity: 'مثبت' | 'منفی' | 'خنثی';
  score: number;
  emotions: {
    joy: number;
    sadness: number;
    anger: number;
    fear: number;
    surprise: number;
    disgust: number;
  };
  dominant_emotion: string;
}

/** Frequent words, technical terms, entities and topics. */
export interface KeywordAnalysis {
  mostFrequentWords: Array<{ word: string; frequency: number }>;
  keywords: string[];
  technicalTerms: string[];
  entities: string[];
  topics: string[];
}

/** Register scores with writing style and tone labels. */
export interface StyleAnalysis {
  formalityScore: number;
  technicalScore: number;
  informalityScore: number;
  writingStyle: 'علمی' | 'ادبی' | 'روزنامه‌نگاری' | 'غیررسمی' | 'تکنیکال';
  toneOfVoice: 'رسمی' | 'دوستانه' | 'حرفه‌ای' | 'عاطفی' | 'خشک';
}

/** Complete result of analyzeText. */
export interface TextAnalysisResult {
  originalText: string;
  cleanedText: string;
  statistics: TextStatistics;
  ratios: TextRatios;
  readability: ReadabilityMetrics;
  language: LanguageDetection;
  sentiment: SentimentAnalysis;
  keywords: KeywordAnalysis;
  style: StyleAnalysis;
  suggestions: string[];
  quality: {
    score: number;
    issues: string[];
    strengths: string[];
  };
}

/** Sections to include, reading speed and keyword limit. */
export interface TextAnalyzerOptions {
  includeReadability?: boolean;
  includeSentiment?: boolean;
  includeKeywords?: boolean;
  includeStyle?: boolean;
  includeSuggestions?: boolean;
  wordsPerMinute?: number;
  keywordLimit?: number;
}
