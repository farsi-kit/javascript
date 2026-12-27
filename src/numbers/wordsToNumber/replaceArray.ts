import { TYPO_LIST, TYPO_PATTERN } from './constants.js';

/** Replace alternative spellings with their standard forms. */
export function replaceArray(input: string): string {
  return input.replace(TYPO_PATTERN, (matched) => {
    const lowerMatched = matched.toLowerCase();
    const replacement = TYPO_LIST.get(lowerMatched);

    return replacement != null ? replacement : matched;
  });
}
