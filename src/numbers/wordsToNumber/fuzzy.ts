import { closest } from 'fastest-levenshtein';
import { isString } from '../../_internal/typeGuards.js';
import { ALL_WORDS, JOINERS } from './constants.js';

/** Replace each word with its closest match. A single character becomes the conjunction و. */
export const fuzzy = (words: string, dataset?: Array<string>): string | undefined => {
  if (!words || !isString(words)) return;

  const base = (dataset?.length ?? 0) > 0 ? dataset : ALL_WORDS;

  const clearedWords: string[] = words.split(' ').map((word) => {
    if (word === 'و') return word;

    if (word.length === 1) return JOINERS[0];

    // biome-ignore lint/style/noNonNullAssertion: The value is checked before this lookup.
    return closest(word, base!);
  });

  return clearedWords.join(' ');
};
