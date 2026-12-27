/** Options for wordsToNumber. */
export interface WordsToNumberOptions {
  /** Digit style of the result. fa and ar return a string. */
  digits?: 'en' | 'fa' | 'ar';
  /** Group digits in threes and return a string. */
  addCommas?: boolean;
  /** Replace every word with the closest known number word. */
  fuzzy?: boolean;
  /** Convert Persian and Arabic-Indic digits before parsing. */
  autoConvertDigitsToEn?: boolean;
  /** Convert Arabic letters before parsing. */
  autoConvertArabicCharsToPersian?: boolean;
}
