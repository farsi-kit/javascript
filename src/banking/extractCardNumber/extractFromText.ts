import { cardNumberRegex, fuzzyCardNumberRegex } from './constants.js';
import { processCardNumberMatch } from './processCardNumberMatch.js';
import type { ExtractCardNumber, ExtractCardNumberOptions } from './types.js';

/** Search text of regular length. */
export function extractFromText(
  str: string,
  options: ExtractCardNumberOptions,
): ExtractCardNumber[] {
  const regex = options.enableFuzzyMatching ? fuzzyCardNumberRegex : cardNumberRegex;

  regex.lastIndex = 0;

  const results: ExtractCardNumber[] = [];
  let match: RegExpExecArray | null;
  let index = 0;

  while (
    // biome-ignore lint/suspicious/noAssignInExpressions: Read matches until exec returns null.
    (match = regex.exec(str)) !== null &&
    (!options.maxResults || results.length < options.maxResults)
  ) {
    const matchedCardNumber = match[0];
    const startIndex = match.index;
    const endIndex = match.index + matchedCardNumber.length;

    const processedResult = processCardNumberMatch(
      matchedCardNumber,
      ++index,
      startIndex,
      endIndex,
      str,
      options,
    );

    if (processedResult) {
      if (options.filterValidCardNumbers && options.checkValidation) {
        if ('isValid' in processedResult && processedResult.isValid) {
          results.push(processedResult);
        }
      } else {
        results.push(processedResult);
      }
    }

    // Avoid an infinite loop on an empty match.
    if (regex.lastIndex === match.index) {
      regex.lastIndex++;
    }
  }

  return results;
}
