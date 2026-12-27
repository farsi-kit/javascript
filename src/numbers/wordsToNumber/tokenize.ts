import { JOINERS } from './constants.js';
import { replaceArray } from './replaceArray.js';

/** Correct known spellings, split on spaces and drop conjunctions. */
export function tokenize(words: string): string[] {
  const replaced: string = replaceArray(words);

  const splitWords: string[] = replaced.split(' ');
  const result: string[] = [];

  for (const word of splitWords) {
    if (word === JOINERS[0]) {
      continue;
    }
    result.push(word);
  }
  return result;
}
