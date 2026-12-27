import { faComplexText, faText } from '../farsiChars.js';

/**
 * Check whether text contains at least one Persian character.
 *
 * @category Text
 * @param str - Text to inspect.
 * @param isComplex - Also accept Arabic characters that are common in Persian text.
 * @returns True if a matching character is found.
 * @example
 * ```ts
 * hasPersian('This text includes فارسی') // true
 * ```
 */
export const hasPersian = (str: string, isComplex: boolean = false): boolean => {
  const faRegex = isComplex ? faComplexText : faText;

  return new RegExp(`[${faRegex}]`).test(str);
};
