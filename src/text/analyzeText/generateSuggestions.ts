import type {
  LanguageDetection,
  SentimentAnalysis,
  StyleAnalysis,
  TextStatistics,
} from './types.js';

/** List writing suggestions in Persian. */
export function generateSuggestions(
  text: string,
  language: LanguageDetection,
  stats: TextStatistics,
  sentiment: SentimentAnalysis,
  style: StyleAnalysis,
): string[] {
  const suggestions: string[] = [];

  if (language.hasArabicChars && !language.isPurePersian) {
    suggestions.push('برای بهبود خوانایی، حروف عربی را به فارسی تبدیل کنید');
  }

  if (stats.diacritics > 0) {
    suggestions.push('اعراب‌گذاری در متن فارسی معمولاً ضروری نیست');
  }

  if (hasEnglishNumbers(text)) {
    suggestions.push('اعداد انگلیسی را به فارسی تبدیل کنید');
  }

  if (stats.totalSentences > 0 && stats.totalWords / stats.totalSentences > 25) {
    suggestions.push('جملات بسیار طولانی هستند، آن‌ها را کوتاه‌تر کنید');
  }

  if (language.primaryLanguage === 'mixed') {
    suggestions.push('متن حاوی زبان‌های مختلط است، یکسان‌سازی زبان را در نظر بگیرید');
  }

  if (stats.uniqueWords / stats.totalWords < 0.5) {
    suggestions.push('تنوع واژگان کم است، از کلمات متنوع‌تری استفاده کنید');
  }

  if (sentiment.polarity === 'منفی' && sentiment.score < -0.5) {
    suggestions.push(
      'لحن متن منفی است، در نظر داشته باشید که این ممکن است بر خواننده تأثیر بگذارد',
    );
  }

  if (style.writingStyle === 'غیررسمی' && style.formalityScore < 0.01) {
    suggestions.push('برای مخاطبان رسمی، استفاده از زبان رسمی‌تر توصیه می‌شود');
  }

  return suggestions;
}

/** Check for ASCII digits. */
function hasEnglishNumbers(text: string): boolean {
  return /[0-9]/.test(text);
}
