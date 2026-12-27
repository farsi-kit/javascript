import {
  ARABIC_PUNCTUATION,
  ARABIC_SPECIFIC_CHARS,
  DIACRITICS,
  ENGLISH_PUNCTUATION,
  PERSIAN_CONSONANTS,
  PERSIAN_PUNCTUATION,
  PERSIAN_VOWELS,
} from './constants.js';
import type { TextStatistics } from './types.js';

/** Count characters by class, then words, sentences and paragraphs. */
export function calculateStatistics(text: string): TextStatistics {
  const characters = text.split('');

  let persianChars = 0;
  let arabicChars = 0;
  let englishChars = 0;
  let numbers = 0;
  let punctuation = 0;
  let spaces = 0;
  let diacritics = 0;
  let vowels = 0;
  let consonants = 0;

  for (const char of characters) {
    if (/\s/.test(char)) {
      spaces++;
    } else if (/[0-9۰-۹]/.test(char)) {
      numbers++;
    } else if (DIACRITICS.has(char)) {
      diacritics++;
    } else if (PERSIAN_VOWELS.includes(char)) {
      vowels++;
      persianChars++;
    } else if (PERSIAN_CONSONANTS.has(char)) {
      consonants++;
      persianChars++;
    } else if (/[\u0600-\u06FF]/.test(char)) {
      if (ARABIC_SPECIFIC_CHARS.has(char)) {
        arabicChars++;
      } else {
        persianChars++;
      }
    } else if (/[a-zA-Z]/.test(char)) {
      englishChars++;
    } else if (isPunctuationChar(char)) {
      punctuation++;
    }
  }

  const words = text.split(/\s+/).filter((word) => word.length > 0);
  const sentences = text.split(/[.!?؟]/).filter((sentence) => sentence.trim().length > 0);
  const paragraphs = text.split(/\n\s*\n/).filter((paragraph) => paragraph.trim().length > 0);

  const uniqueWords = new Set(words.map((word) => word.toLowerCase())).size;
  const wordLengths = words.map((word) => word.length);
  const averageWordLength =
    wordLengths.length > 0 ? wordLengths.reduce((a, b) => a + b, 0) / wordLengths.length : 0;
  const longestWord = words.reduce(
    (longest, current) => (current.length > longest.length ? current : longest),
    '',
  );
  const shortestWord = words.reduce(
    (shortest, current) => (current.length < shortest.length ? current : shortest),
    words[0] || '',
  );

  return {
    totalCharacters: text.length,
    totalWords: words.length,
    totalSentences: sentences.length,
    totalParagraphs: Math.max(paragraphs.length, 1),
    persianCharacters: persianChars,
    arabicCharacters: arabicChars,
    englishCharacters: englishChars,
    numbers,
    punctuation,
    spaces,
    diacritics,
    vowels,
    consonants,
    uniqueWords,
    averageWordLength,
    longestWord,
    shortestWord,
  };
}

/** Check the Persian, Arabic and ASCII punctuation lists. */
function isPunctuationChar(char: string): boolean {
  return [...PERSIAN_PUNCTUATION, ...ARABIC_PUNCTUATION, ...ENGLISH_PUNCTUATION].includes(char);
}
