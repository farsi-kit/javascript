import { autoConvertDigitsToEN } from '../../digits/autoConvertDigitsToEN/autoConvertDigitsToEN.js';
import { removeOrdinalSuffix } from '../removeOrdinalSuffix/removeOrdinalSuffix.js';
import { MAGNITUDE, PREFIXES, TEN, UNITS } from './constants.js';

/** Accumulate units in a group and add the group to the sum at each magnitude word. */
export function compute(tokens: string[]): number {
  let sum = 0;
  let group = 0;
  let isNegative = false;

  for (const originalToken of tokens) {
    let token = removeOrdinalSuffix(autoConvertDigitsToEN(originalToken) ?? '');

    token = token.replace(/[٬،,]/g, '');

    if (token === PREFIXES[0]) {
      isNegative = true;
      continue;
    }

    if (UNITS.has(token)) {
      // biome-ignore lint/style/noNonNullAssertion: The value is checked before this lookup.
      group += UNITS.get(token)!;
      continue;
    }

    if (TEN.has(token)) {
      // biome-ignore lint/style/noNonNullAssertion: The value is checked before this lookup.
      group += TEN.get(token)!;
      continue;
    }

    if (!Number.isNaN(Number(token))) {
      group += parseInt(token, 10);
      continue;
    }

    const magnitudeValue: number | undefined = MAGNITUDE.get(token);
    if (magnitudeValue !== undefined) {
      group = (group === 0 ? 1 : group) * magnitudeValue;

      sum += group;
      group = 0;
    }
  }

  sum += group;

  // Avoid returning negative zero.
  if (sum === 0) {
    isNegative = false;
  }

  return isNegative ? -sum : sum;
}
