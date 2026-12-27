import { describe, expect, it } from 'vitest';
import { analyzeText } from './analyzeText.js';

describe('textAnalyzer', () => {
  describe('Basic analysis', () => {
    it('should analyze simple Persian text', () => {
      const result = analyzeText('سلام دنیا');

      expect(result.originalText).toBe('سلام دنیا');
      expect(result.cleanedText).toBe('سلام دنیا');
      expect(result.statistics.totalWords).toBe(2);
      expect(result.statistics.totalCharacters).toBe(9);
      expect(result.language.primaryLanguage).toBe('persian');
    });

    it('should throw error for invalid input', () => {
      expect(() => analyzeText('')).toThrow('textAnalyzer: Input must be a non-empty string');
      expect(() => analyzeText(null as unknown as string)).toThrow(
        'textAnalyzer: Input must be a non-empty string',
      );
    });

    it('should handle mixed content', () => {
      const result = analyzeText('سلام Hello دنیا');
      expect(result.language.primaryLanguage).toBe('mixed');
      expect(result.language.hasEnglishChars).toBe(true);
    });
  });

  describe('Statistics calculation', () => {
    it('should count characters correctly', () => {
      const result = analyzeText('سلام');
      expect(result.statistics.totalCharacters).toBe(4);
      expect(result.statistics.persianCharacters).toBe(4);
      expect(result.statistics.spaces).toBe(0);
    });

    it('should count words correctly', () => {
      const result = analyzeText('این یک متن فارسی است');
      expect(result.statistics.totalWords).toBe(5);
    });

    it('should count sentences correctly', () => {
      const result = analyzeText('سلام. چطوری؟ خوبم!');
      expect(result.statistics.totalSentences).toBe(3);
    });

    it('should count paragraphs correctly', () => {
      const result = analyzeText('پاراگراف اول\n\nپاراگراف دوم');
      expect(result.statistics.totalParagraphs).toBe(2);
    });

    it('should count numbers correctly', () => {
      const result = analyzeText('سال ۱۴۰۰ و 2023');
      expect(result.statistics.numbers).toBe(8);
    });

    it('counts ASCII punctuation, while Persian marks count as Persian letters', () => {
      const result = analyzeText('سلام، چطوری؟');
      expect(result.statistics.punctuation).toBe(0);
    });

    it('should count diacritics correctly', () => {
      const result = analyzeText('سَلامٌ');
      expect(result.statistics.diacritics).toBe(2);
    });

    it('should distinguish vowels and consonants', () => {
      const result = analyzeText('سلام');
      expect(result.statistics.vowels).toBeGreaterThan(0);
      expect(result.statistics.consonants).toBeGreaterThan(0);
    });
  });

  describe('Language detection', () => {
    it('should detect pure Persian text', () => {
      const result = analyzeText('این یک متن فارسی است');
      expect(result.language.primaryLanguage).toBe('persian');
      expect(result.language.isPurePersian).toBe(true);
      expect(result.language.confidence).toBeGreaterThan(90);
    });

    it('classifies letters shared with Persian as Persian', () => {
      const result = analyzeText('ذکریا قاضی');
      expect(result.language.hasArabicChars).toBe(false);
    });

    it('should detect English characters', () => {
      const result = analyzeText('سلام Hello');
      expect(result.language.hasEnglishChars).toBe(true);
      expect(result.language.primaryLanguage).toBe('mixed');
    });

    it('should handle pure English text', () => {
      const result = analyzeText('Hello World');
      expect(result.language.primaryLanguage).toBe('english');
    });

    it('should handle numbers and symbols', () => {
      const result = analyzeText('123 !@# $$');
      expect(result.language.primaryLanguage).toBe('unknown');
      expect(result.language.confidence).toBe(0);
    });
  });

  describe('Readability analysis', () => {
    it('should calculate reading statistics', () => {
      const result = analyzeText('این یک متن ساده است. خوب است.');

      expect(result.readability.averageWordsPerSentence).toBeGreaterThan(0);
      expect(result.readability.averageCharactersPerWord).toBeGreaterThan(0);
      expect(result.readability.readingTime).toBeGreaterThan(0);
    });

    it('should determine text complexity', () => {
      const simpleText = 'سلام. خوبی؟';
      const complexText =
        'این یک متن بسیار پیچیده و طولانی است که شامل جملات بسیار پیچیده و کلمات دشوار می‌باشد.';

      const simple = analyzeText(simpleText);
      const complex = analyzeText(complexText);

      expect(simple.readability.complexity).toBe('ساده');
      expect(complex.readability.complexity).toBe('متوسط');
    });

    it('should calculate reading time', () => {
      const result = analyzeText('سلام دنیا', { wordsPerMinute: 100 });
      expect(result.readability.readingTime).toBe(1);
    });
  });

  describe('Ratio calculations', () => {
    it('should calculate character ratios', () => {
      const result = analyzeText('سلام Hello');

      expect(result.ratios.persianRatio).toBeGreaterThan(0);
      expect(result.ratios.englishRatio).toBeGreaterThan(0);
      expect(result.ratios.persianRatio + result.ratios.englishRatio).toBeLessThanOrEqual(1);
    });

    it('should calculate vowel/consonant ratios', () => {
      const result = analyzeText('سلام');

      expect(result.ratios.vowelRatio).toBeGreaterThan(0);
      expect(result.ratios.consonantRatio).toBeGreaterThan(0);
      expect(result.ratios.vowelRatio + result.ratios.consonantRatio).toBeCloseTo(1, 1);
    });
  });

  describe('Suggestions', () => {
    it('does not suggest a conversion because letters are converted first', () => {
      expect(analyzeText('علي احمد').suggestions).toEqual([]);
    });

    it('should suggest removing diacritics', () => {
      const result = analyzeText('سَلامٌ');
      expect(result.suggestions).toContain('اعراب‌گذاری در متن فارسی معمولاً ضروری نیست');
    });

    it('should suggest English to Persian number conversion', () => {
      const result = analyzeText('سال 2023');
      expect(result.suggestions).toContain('اعداد انگلیسی را به فارسی تبدیل کنید');
    });

    it('should suggest shortening long sentences', () => {
      const longSentence = `این جمله بسیار طولانی است ${'و کلمات زیادی دارد '.repeat(10)}`;
      const result = analyzeText(longSentence);
      expect(result.suggestions).toContain('جملات بسیار طولانی هستند، آن‌ها را کوتاه‌تر کنید');
    });

    it('should suggest language unification for mixed text', () => {
      const result = analyzeText('سلام Hello مرحبا');
      expect(result.suggestions).toContain(
        'متن حاوی زبان‌های مختلط است، یکسان‌سازی زبان را در نظر بگیرید',
      );
    });

    it('should not include suggestions when disabled', () => {
      const result = analyzeText('سَلامٌ', { includeSuggestions: false });
      expect(result.suggestions).toEqual([]);
    });
  });

  describe('Options', () => {
    it('should respect includeReadability option', () => {
      const result = analyzeText('سلام', { includeReadability: false });
      expect(result.readability.averageWordsPerSentence).toBe(0);
      expect(result.readability.complexity).toBe('ساده');
    });

    it('should respect custom wordsPerMinute', () => {
      const result = analyzeText('سلام دنیا', { wordsPerMinute: 50 });
      expect(result.readability.readingTime).toBeGreaterThan(0);
    });
  });

  describe('Edge cases', () => {
    it('should handle text with only spaces', () => {
      const result = analyzeText('   ');
      expect(result.statistics.totalWords).toBe(0);
      expect(result.statistics.spaces).toBe(0);
    });

    it('should handle text with only punctuation', () => {
      const result = analyzeText('!@#$%');
      expect(result.language.primaryLanguage).toBe('unknown');
    });

    it('should handle very long text', () => {
      const longText = 'سلام '.repeat(1000);
      const result = analyzeText(longText);
      expect(result.statistics.totalWords).toBe(1000);
    });

    it('should handle empty sentences', () => {
      const result = analyzeText('....');
      expect(result.statistics.totalSentences).toBe(0);
    });

    it('should handle mixed scripts', () => {
      const result = analyzeText('سلام مرحبا Hello 您好');
      expect(result.language.primaryLanguage).toBe('mixed');
    });
  });

  describe('Real-world examples', () => {
    it('should analyze news article', () => {
      const text = 'امروز رئیس‌جمهور در نشستی مهم شرکت کرد. وی درباره مسائل اقتصادی صحبت نمود.';
      const result = analyzeText(text);

      expect(result.language.isPurePersian).toBe(false);
      expect(result.statistics.totalSentences).toBe(2);
      expect(result.readability.complexity).toBe('ساده');
    });

    it('should analyze social media post', () => {
      const post = 'سلام دوستان! امروز روز خوبی بود 😊';
      const result = analyzeText(post);

      expect(result.statistics.totalWords).toBeGreaterThan(4);
      expect(result.language.primaryLanguage).toBe('persian');
    });

    it('should analyze technical text', () => {
      const tech = 'این سیستم با استفاده از JavaScript و TypeScript پیاده‌سازی شده است.';
      const result = analyzeText(tech);

      expect(result.language.hasEnglishChars).toBe(true);
      expect(result.language.primaryLanguage).toBe('mixed');
    });

    it('should analyze poetry', () => {
      const poetry = 'سعدیا غم عشق تو دارم\nگر مرگ آید هم نگذارم';
      const result = analyzeText(poetry);

      expect(result.language.isPurePersian).toBe(true);
      expect(result.statistics.totalParagraphs).toBe(1);
    });
  });
});

it('counts ASCII punctuation separately', () => {
  expect(analyzeText('a, b!').statistics.punctuation).toBe(2);
});

it('returns default sections when they are disabled', () => {
  const result = analyzeText('سیستم عالی', {
    includeReadability: false,
    includeSentiment: false,
    includeKeywords: false,
    includeStyle: false,
    includeSuggestions: false,
  });
  expect(result.readability.fleschScore).toBe(0);
  expect(result.sentiment).toMatchObject({ polarity: 'خنثی', score: 0, dominant_emotion: 'joy' });
  expect(result.keywords.keywords).toEqual([]);
  expect(result.style).toMatchObject({ writingStyle: 'غیررسمی', toneOfVoice: 'دوستانه' });
  expect(result.suggestions).toEqual([]);
});

it('labels sentiment, emotion, style and formality from word lists', () => {
  const happy = analyzeText('این محصول عالی و مفید است و من خوشحال هستم');
  expect(happy.sentiment).toMatchObject({ polarity: 'مثبت', score: 1, dominant_emotion: 'joy' });
  const sad = analyzeText('بد ضعیف غمگین');
  expect(sad.sentiment).toMatchObject({ polarity: 'منفی', score: -1, dominant_emotion: 'sadness' });
  expect(analyzeText('الگوریتم پردازش').style.writingStyle).toBe('تکنیکال');
  expect(analyzeText('تحلیل و بررسی').language.formalityLevel).toBe('رسمی');
  expect(analyzeText('سلام مرسی').language.formalityLevel).toBe('غیررسمی');
});

it('ranks keywords and extracts repeated topics', () => {
  const { keywords } = analyzeText('کتاب کتاب کتاب قلم قلم برای', { keywordLimit: 2 });
  expect(keywords.mostFrequentWords).toEqual([
    { word: 'کتاب', frequency: 3 },
    { word: 'قلم', frequency: 2 },
  ]);
  expect(keywords.topics).toEqual(['کتاب']);
});
