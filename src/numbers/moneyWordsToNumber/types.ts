/** Options for moneyWordsToNumber. */
export interface MoneyWordsToNumberOptions {
  /** Read the amount literally. By default, amounts below 1000 are multiplied by 1000. */
  formal?: boolean;
  /** Source currency. Detected from the text by default. */
  from?: 'toman' | 'rial';
  /** Target currency. Defaults to the source currency. */
  to?: 'toman' | 'rial';
  /** Correct misspelled number words. Defaults to false. */
  fuzzy?: boolean;
  /** Convert Persian and Arabic-Indic digits. Defaults to true. */
  autoConvertDigitsToEn?: boolean;
  /** Convert Arabic letters. Defaults to true. */
  autoConvertArabicCharsToPersian?: boolean;
}
