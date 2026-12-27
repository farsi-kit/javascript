/** Options for slugify. */
export interface SlugifyOptions {
  /** Text between words. Defaults to a hyphen. */
  separator?: string;
  /** Convert Latin letters to lower case. Defaults to true. */
  lowercase?: boolean;
  /** Collapse consecutive separators. Defaults to true. */
  removeRepeatedSeparators?: boolean;
  /** Maximum length. The cut moves back to a separator in the last fifth. */
  maxLength?: number;
  /** Write digits in Persian. When false, digits become ASCII. Defaults to true. */
  preserveNumbers?: boolean;
  /** Patterns and replacements, applied as regular expressions. */
  customReplacements?: Record<string, string>;
}
